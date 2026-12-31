const UNIT_MULTIPLIER = {
  ml: 1,
  mls: 1,
  millilitre: 1,
  milliliter: 1,
  millilitres: 1,
  milliliters: 1,
  l: 1000,
  lt: 1000,
  ltr: 1000,
  ltrs: 1000,
  litre: 1000,
  liter: 1000,
  litres: 1000,
  liters: 1000,
};

const PACK_WORDS = new Set(["pc", "pcs", "piece", "pieces", "nos"]);
const STOP_WORDS = new Set(["of", "the", "and", "with", "rs", "x", "flavour", "flavor"]);

const ALIASES = {
  bs: "butterscotch",
  vanila: "vanilla",
  vennila: "vanilla",
  pistachio: "pista",
  pistha: "pista",
  choc: "chocolate",
  chikoo: "chikku",
  chiku: "chikku",
  sapota: "chikku",
  kulfee: "kulfi",
  icecream: "ice cream",
  bogo: "bogo",
  litchi: "lychee",
  lichi: "lychee",
  blueberry: "blue berry",
  sitafal: "sitaphal",
  custardapple: "sitaphal",
};

const collapseRepeats = (word) => word.replace(/(.)\1+/g, "$1");

const singular = (word) =>
  word.length > 3 && word.endsWith("s") && !word.endsWith("ss") ? word.slice(0, -1) : word;

const normalizeWord = (word) => collapseRepeats(singular(word));

const tokenize = (text) =>
  text
    .toLowerCase()
    .replace(/₹/g, " ")
    .replace(/\bb\s*1\s*g\s*1\b|\bbuy\s*1\s*get\s*1\b/g, " bogo ")
    .replace(/(\d)([a-z])/g, "$1 $2")
    .replace(/([a-z])(\d)/g, "$1 $2")
    .replace(/[^a-z0-9.\s]/g, " ")
    .split(/\s+/)
    .map((t) => t.replace(/^\.+|\.+$/g, ""))
    .filter(Boolean);

const parseSizesMl = (size) => {
  const lower = size.toLowerCase();
  const multiplier = /\bl(tr|itre|iter)?s?\b/.test(lower) ? 1000 : 1;
  return (lower.match(/\d+(\.\d+)?/g) || []).map((n) => Math.round(Number(n) * multiplier));
};

// Optimal string alignment distance (Levenshtein + adjacent transpositions)
const editDistance = (a, b) => {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const rows = a.length + 1;
  const cols = b.length + 1;
  const d = Array.from({ length: rows }, (_, i) => {
    const row = new Array(cols).fill(0);
    row[0] = i;
    return row;
  });
  for (let j = 0; j < cols; j++) d[0][j] = j;
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
};

const allowedTypos = (length) => {
  if (length <= 3) return 0;
  if (length <= 5) return 1;
  if (length <= 8) return 2;
  return 3;
};

const wordScore = (query, word) => {
  if (query === word) return 1;
  if (word.startsWith(query)) return query.length === 1 ? 0.6 : 0.9;
  if (query.length >= 3 && word.includes(query)) return 0.75;

  const maxTypos = allowedTypos(query.length);
  if (maxTypos > 0 && Math.abs(query.length - word.length) <= maxTypos) {
    const distance = editDistance(query, word);
    if (distance <= maxTypos) return Math.max(0.6, 0.85 - distance * 0.1);
  }
  // Partially typed word with a typo, e.g. "strwb" -> "strawberry"
  // Requires 5+ letters so short words like "cone" don't match "hone(y)"
  if (query.length >= 5 && word.length > query.length) {
    if (editDistance(query, word.slice(0, query.length)) <= 1) return 0.65;
  }
  return 0;
};

const MIN_WORD_SCORE = 0.6;

const buildIndex = (catalog) =>
  catalog.map((item) => {
    const nameTokens = tokenize(item.name).filter((t) => !/^\d/.test(t) && !UNIT_MULTIPLIER[t]);
    const categoryTokens = tokenize(item.category).filter(
      (t) => !/^\d/.test(t) && !UNIT_MULTIPLIER[t]
    );
    const nameWords = nameTokens.map(normalizeWord);
    const compactPairs = nameTokens
      .slice(0, -1)
      .map((t, i) => normalizeWord(t + nameTokens[i + 1]));
    const compactName = normalizeWord(nameTokens.join(""));
    return {
      item,
      nameWords,
      nameCandidates: [...new Set([...nameWords, ...compactPairs, compactName])],
      categoryWords: [...new Set(categoryTokens.map(normalizeWord))],
      sizesMl: parseSizesMl(item.size),
      normalizedName: nameWords.join(" "),
      compactName,
    };
  });

const parseQuery = (query) => {
  const tokens = tokenize(query);
  const words = [];
  const sizes = [];
  const packs = [];
  const numbers = [];

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (/^\d+(\.\d+)?$/.test(token)) {
      const value = Number(token);
      const next = tokens[i + 1];
      if (next && UNIT_MULTIPLIER[next]) {
        sizes.push(Math.round(value * UNIT_MULTIPLIER[next]));
        i++;
      } else if (next && PACK_WORDS.has(next)) {
        packs.push(value);
        i++;
      } else {
        numbers.push(value);
      }
      continue;
    }
    if (UNIT_MULTIPLIER[token] || STOP_WORDS.has(token)) continue;

    const alias = ALIASES[token] ?? ALIASES[collapseRepeats(token)];
    const expanded = alias ? tokenize(alias) : [token];
    expanded.forEach((w) => words.push(normalizeWord(w)));
  }

  return { words, sizes, packs, numbers };
};

const bestMatch = (queryWord, candidates) =>
  candidates.reduce((best, candidate) => Math.max(best, wordScore(queryWord, candidate)), 0);

const scoreEntry = (entry, parsed, rawText) => {
  const { item, nameCandidates, categoryWords, sizesMl, nameWords } = entry;
  let score = 0;
  let matched = 0;
  let missed = 0;
  let wordsMatched = 0;
  const matchedNameWords = new Set();

  for (const word of parsed.words) {
    const nameScore = bestMatch(word, nameCandidates);
    const categoryScore = bestMatch(word, categoryWords) * 0.8;
    const best = Math.max(nameScore, categoryScore);
    if (best >= MIN_WORD_SCORE) {
      score += best * 2;
      matched++;
      wordsMatched++;
      if (nameScore >= MIN_WORD_SCORE) {
        nameWords.forEach((w) => {
          if (wordScore(word, w) >= MIN_WORD_SCORE) matchedNameWords.add(w);
        });
      }
    } else {
      missed++;
    }
  }

  for (const size of parsed.sizes) {
    if (sizesMl.includes(size)) {
      score += 2.5;
      matched++;
    } else {
      missed++;
    }
  }

  for (const pack of parsed.packs) {
    if (item.unitsPerBox === pack) {
      score += 1;
      matched++;
    } else {
      missed++;
    }
  }

  for (const n of parsed.numbers) {
    if (sizesMl.includes(n) || (n < 10 && sizesMl.includes(Math.round(n * 1000)))) {
      score += 2;
      matched++;
    } else if (item.price === n) {
      score += 1;
      matched++;
    } else {
      missed++;
    }
  }

  if (nameWords.length > 0) {
    score += (matchedNameWords.size / nameWords.length) * 0.75;
  }
  if (rawText && entry.normalizedName === rawText) score += 1;
  const compactQuery = collapseRepeats(rawText.replace(/\s+/g, ""));
  if (parsed.words.length > 1 && entry.compactName.includes(compactQuery)) score += 1;

  return { score, matched, missed, wordsMatched };
};

const sizeDistance = (entry, sizes) => {
  let best = Infinity;
  for (const wanted of sizes) {
    for (const have of entry.sizesMl) {
      if (have > 0 && wanted > 0) best = Math.min(best, Math.abs(Math.log(have / wanted)));
    }
  }
  return best;
};

const formatSize = (ml) => (ml >= 1000 ? `${ml / 1000} L` : `${ml} ml`);

/**
 * Ranked, typo-tolerant catalog search.
 * Returns { results, mode, category, nearestSize? } where mode is:
 * "all" (empty query), "hint" (only units/filler words typed), "exact" (every term matched),
 * "closest" (best partial matches), "nearestSize" (no item in the requested size) or "none".
 */
export const createCatalogSearch = (catalog) => {
  const index = buildIndex(catalog);

  return (query, category = "All") => {
    const inCategory = (entry) => category === "All" || entry.item.category === category;
    const parsed = parseQuery(query);
    const termCount =
      parsed.words.length + parsed.sizes.length + parsed.packs.length + parsed.numbers.length;

    if (termCount === 0) {
      const mode = query.trim() ? "hint" : "all";
      return { results: index.filter(inCategory).map((e) => e.item), mode, category };
    }

    const rawText = parsed.words.join(" ");
    const scored = index.map((entry) => ({ entry, ...scoreEntry(entry, parsed, rawText) }));
    const byScore = (a, b) => b.score - a.score;

    const strict = (list) => list.filter((s) => s.missed === 0).sort(byScore);
    const strictInCategory = strict(scored.filter((s) => inCategory(s.entry)));
    if (strictInCategory.length > 0) {
      return { results: strictInCategory.map((s) => s.entry.item), mode: "exact", category };
    }

    if (category !== "All") {
      const strictAll = strict(scored);
      if (strictAll.length > 0) {
        return { results: strictAll.map((s) => s.entry.item), mode: "exact", category: "All" };
      }
    }

    // Name words outrank stray numbers, so "cone 1" shows cones before 1 L items
    const closest = scored
      .filter((s) => s.matched > 0)
      .sort(
        (a, b) => b.wordsMatched - a.wordsMatched || b.matched - a.matched || byScore(a, b)
      )
      .slice(0, 20)
      .map((s) => s.entry.item);
    if (closest.length) return { results: closest, mode: "closest", category: "All" };

    if (parsed.sizes.length) {
      const withDistance = index
        .map((entry) => ({ entry, distance: sizeDistance(entry, parsed.sizes) }))
        .filter((d) => Number.isFinite(d.distance));
      const minDistance = Math.min(...withDistance.map((d) => d.distance));
      if (Number.isFinite(minDistance)) {
        const nearest = withDistance
          .filter((d) => d.distance - minDistance < 1e-9)
          .map((d) => d.entry.item);
        return {
          results: nearest,
          mode: "nearestSize",
          category: "All",
          requestedSize: formatSize(parsed.sizes[0]),
          nearestSize: nearest[0]?.size,
        };
      }
    }

    return { results: [], mode: "none", category: "All" };
  };
};
