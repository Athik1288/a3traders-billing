import { useState, useMemo, useEffect } from "react";
import {
  Search,
  Plus,
  Minus,
  Trash2,
  Printer,
  Download,
  FileText,
  ShoppingCart,
  Store,
  ChevronRight,
  RotateCcw,
  Check,
  IceCream,
  Package,
  X,
} from "lucide-react";
import { createCatalogSearch } from "./lib/search.js";

// =============================================================================
// BUSINESS DETAILS (From GST REG-06: 37AKNPM1146J2ZV)
// =============================================================================
const BUSINESS = {
  tradeName: "A3 TRADERS",
  legalName: "ZAKIR HUSSAIN MOHAMMAD",
  gstin: "37AKNPM1146J2ZV",
  address:
    "1-120/2, Plot No-34, Opp Church, FCI Colony, 9th Road, Ambapuram, Vijayawada, NTR, Andhra Pradesh - 520012",
  phone: "99854 48009",
  state: "Andhra Pradesh (37)",
  hsnDefault: "21050000",
};

// =============================================================================
// COMPLETE CRAVEMAN MENU CATALOG (With Pc Price, Units/Box & Box Rate)
// =============================================================================
const MENU_CATALOG = [
  // CUPS - 30 ML
  { id: "c30-van", category: "Cups 30ml", name: "Vanilla", size: "30 ML", price: 6, unitsPerBox: null, boxRate: null },
  { id: "c30-str", category: "Cups 30ml", name: "Strawberry", size: "30 ML", price: 6, unitsPerBox: null, boxRate: null },
  { id: "c30-bs", category: "Cups 30ml", name: "Butter Scotch", size: "30 ML", price: 6, unitsPerBox: null, boxRate: null },
  { id: "c30-cho", category: "Cups 30ml", name: "Chocolate", size: "30 ML", price: 6, unitsPerBox: null, boxRate: null },

  // CUPS - 70 ML (24 Pcs / Box)
  { id: "c70-van", category: "Cups 70ml", name: "Vanilla", size: "70 ML", price: 10, unitsPerBox: 24, boxRate: 160.4 },
  { id: "c70-str", category: "Cups 70ml", name: "Strawberry", size: "70 ML", price: 10, unitsPerBox: 24, boxRate: 160.4 },
  { id: "c70-bs", category: "Cups 70ml", name: "Butter Scotch", size: "70 ML", price: 10, unitsPerBox: 24, boxRate: 160.4 },
  { id: "c70-cho", category: "Cups 70ml", name: "Chocolate", size: "70 ML", price: 10, unitsPerBox: 24, boxRate: 160.4 },
  { id: "c70-pis", category: "Cups 70ml", name: "Pista", size: "70 ML", price: 10, unitsPerBox: 24, boxRate: 160.4 },
  { id: "c70-man", category: "Cups 70ml", name: "Mango", size: "70 ML", price: 10, unitsPerBox: 24, boxRate: 160.4 },

  // CUPS - 100 ML (12 Pcs / Box)
  { id: "c100-van", category: "Cups 100ml", name: "Vanilla", size: "100 ML", price: 15, unitsPerBox: 12, boxRate: 120.3 },
  { id: "c100-str", category: "Cups 100ml", name: "Strawberry", size: "100 ML", price: 15, unitsPerBox: 12, boxRate: 120.3 },
  { id: "c100-bs", category: "Cups 100ml", name: "Butter Scotch", size: "100 ML", price: 15, unitsPerBox: 12, boxRate: 120.3 },
  { id: "c100-cho", category: "Cups 100ml", name: "Chocolate", size: "100 ML", price: 15, unitsPerBox: 12, boxRate: 120.3 },
  { id: "c100-pis", category: "Cups 100ml", name: "Pista", size: "100 ML", price: 15, unitsPerBox: 12, boxRate: 120.3 },
  { id: "c100-man", category: "Cups 100ml", name: "Mango", size: "100 ML", price: 15, unitsPerBox: 12, boxRate: 120.3 },

  // ICE CANDY - 35 ML (₹6 each, 30 Pcs / Box)
  { id: "ic35-org", category: "Ice Candy 35ml", name: "Orange Ice Candy", size: "35 ML", price: 6, unitsPerBox: 30, boxRate: 120.3 },
  { id: "ic35-man", category: "Ice Candy 35ml", name: "Mango Ice Candy", size: "35 ML", price: 6, unitsPerBox: 30, boxRate: 120.3 },
  { id: "ic35-grp", category: "Ice Candy 35ml", name: "Grape Ice Candy", size: "35 ML", price: 6, unitsPerBox: 30, boxRate: 120.3 },
  { id: "ic35-pin", category: "Ice Candy 35ml", name: "Pineapple Ice Candy", size: "35 ML", price: 6, unitsPerBox: 30, boxRate: 120.3 },

  // ICE CANDY - 60 ML (24 Pcs / Box)
  { id: "ic60-man", category: "Ice Candy 60ml", name: "Mango Ice Candy", size: "60 ML", price: 10, unitsPerBox: 24, boxRate: 160.4 },
  { id: "ic60-org", category: "Ice Candy 60ml", name: "Orange Ice Candy", size: "60 ML", price: 10, unitsPerBox: 24, boxRate: 160.4 },
  { id: "ic60-str", category: "Ice Candy 60ml", name: "Strawberry Ice Candy", size: "60 ML", price: 10, unitsPerBox: 24, boxRate: 160.4 },
  { id: "ic60-grp", category: "Ice Candy 60ml", name: "Grape Ice Candy", size: "60 ML", price: 10, unitsPerBox: 24, boxRate: 160.4 },
  { id: "ic60-pin", category: "Ice Candy 60ml", name: "Pineapple Ice Candy", size: "60 ML", price: 10, unitsPerBox: 24, boxRate: 160.4 },
  { id: "ic60-jal", category: "Ice Candy 60ml", name: "Jaljeera Ice Candy", size: "60 ML", price: 10, unitsPerBox: 24, boxRate: 160.4 },
  { id: "ic60-lyc", category: "Ice Candy 60ml", name: "Lychee Ice Candy", size: "60 ML", price: 10, unitsPerBox: 24, boxRate: 160.4 },
  { id: "ic60-gap", category: "Ice Candy 60ml", name: "Green Apple Ice Candy", size: "60 ML", price: 10, unitsPerBox: 24, boxRate: 160.4 },
  { id: "ic60-cpg", category: "Ice Candy 60ml", name: "Chilli Pink Guava Ice Candy", size: "60 ML", price: 10, unitsPerBox: 24, boxRate: 160.4 },
  { id: "ic60-blu", category: "Ice Candy 60ml", name: "Blue Berry Ice Candy", size: "60 ML", price: 10, unitsPerBox: 24, boxRate: 160.4 },

  // BARS & DUET CANDY
  { id: "bar-jr", category: "Bars & Duet", name: "Junior Chocobar", size: "40 ML", price: 10, unitsPerBox: 24, boxRate: 160.4 },
  { id: "bar-org", category: "Bars & Duet", name: "Orange Bar", size: "40 ML", price: 15, unitsPerBox: 24, boxRate: 240.6 },
  { id: "bar-big", category: "Bars & Duet", name: "Big / Premium Chocobar", size: "65/70 ML", price: 20, unitsPerBox: 16, boxRate: 213.87 },
  { id: "bar-bash", category: "Bars & Duet", name: "Chocobash", size: "65 ML", price: 30, unitsPerBox: 16, boxRate: 320.8 },
  { id: "duet-str", category: "Bars & Duet", name: "Strawberry Duet", size: "60 ML", price: 20, unitsPerBox: null, boxRate: null },
  { id: "duet-man", category: "Bars & Duet", name: "Mango Duet", size: "60 ML", price: 20, unitsPerBox: null, boxRate: null },

  // CONES - MINI (40 ML, 30 Pcs/Box)
  { id: "cn40-van", category: "Cones", name: "Mini Cone Vanilla", size: "40 ML", price: 10, unitsPerBox: 30, boxRate: 200.5 },
  { id: "cn40-bs", category: "Cones", name: "Mini Cone Butter Scotch", size: "40 ML", price: 10, unitsPerBox: 30, boxRate: 200.5 },

  // CONES - MEDIUM (60 ML, 16 Pcs/Box)
  { id: "cn60-van", category: "Cones", name: "Vanilla Cone", size: "60 ML", price: 20, unitsPerBox: 16, boxRate: 213.87 },
  { id: "cn60-str", category: "Cones", name: "Strawberry Cone", size: "60 ML", price: 20, unitsPerBox: 16, boxRate: 213.87 },
  { id: "cn60-pis", category: "Cones", name: "Pista Cone", size: "60 ML", price: 20, unitsPerBox: 16, boxRate: 213.87 },
  { id: "cn60-cho", category: "Cones", name: "Chocolate Cone", size: "60 ML", price: 25, unitsPerBox: 16, boxRate: 267.34 },
  { id: "cn60-bs", category: "Cones", name: "Butter Scotch Cone", size: "60 ML", price: 25, unitsPerBox: 16, boxRate: 267.34 },
  { id: "cn60-bc", category: "Cones", name: "Black Currant Cone", size: "60 ML", price: 25, unitsPerBox: 16, boxRate: 267.34 },

  // CONES - BIG (110 ML, 12 Pcs/Box)
  { id: "cn110-van", category: "Cones", name: "Vanilla Cone", size: "110 ML", price: 30, unitsPerBox: 12, boxRate: 240.6 },
  { id: "cn110-str", category: "Cones", name: "Strawberry Cone", size: "110 ML", price: 30, unitsPerBox: 12, boxRate: 240.6 },
  { id: "cn110-pis", category: "Cones", name: "Pista Cone", size: "110 ML", price: 40, unitsPerBox: 12, boxRate: 320.8 },
  { id: "cn110-cho", category: "Cones", name: "Chocolate Cone", size: "110 ML", price: 40, unitsPerBox: 12, boxRate: 320.8 },
  { id: "cn110-bs", category: "Cones", name: "Butter Scotch Cone", size: "110 ML", price: 40, unitsPerBox: 12, boxRate: 320.8 },
  { id: "cn110-bc", category: "Cones", name: "Black Currant Cone", size: "110 ML", price: 40, unitsPerBox: 12, boxRate: 320.8 },

  // KULFI & MATKA KULFI
  { id: "kl-gul", category: "Kulfi", name: "Gulkand Kulfi", size: "55/60 ML", price: 30, unitsPerBox: 10, boxRate: 200.5 },
  { id: "kl-mal", category: "Kulfi", name: "Malai Masti", size: "55/60 ML", price: 30, unitsPerBox: 10, boxRate: 200.5 },
  { id: "kl-pis", category: "Kulfi", name: "Pista Kesar Kulfi", size: "55/60 ML", price: 30, unitsPerBox: 10, boxRate: 200.5 },
  { id: "kl-cal", category: "Kulfi", name: "Choco Almond Kulfi", size: "60 ML", price: 30, unitsPerBox: 10, boxRate: 200.5 },
  { id: "kl-mcr", category: "Kulfi", name: "Mawa Crunch Kulfi", size: "60 ML", price: 30, unitsPerBox: 10, boxRate: 200.5 },
  { id: "kl-maw", category: "Kulfi", name: "Mawa Kulfi", size: "60 ML", price: 30, unitsPerBox: 10, boxRate: 200.5 },
  { id: "kl-mat", category: "Kulfi", name: "Premium Matka Kulfi", size: "100 ML", price: 50, unitsPerBox: 12, boxRate: 401.0 },

  // SUNDAE, CASSATA, GUDBUD
  { id: "sd-swi", category: "Sundae & Specials", name: "Swinger Sundae", size: "100 ML", price: 25, unitsPerBox: 8, boxRate: 133.67 },
  { id: "sd-man", category: "Sundae & Specials", name: "Mango Sundae", size: "100 ML", price: 30, unitsPerBox: 12, boxRate: 240.6 },
  { id: "sd-str", category: "Sundae & Specials", name: "Strawberry Sundae", size: "100 ML", price: 30, unitsPerBox: 12, boxRate: 240.6 },
  { id: "sd-cho", category: "Sundae & Specials", name: "Chocolate Sundae", size: "100 ML", price: 30, unitsPerBox: 12, boxRate: 240.6 },
  { id: "sd-ame", category: "Sundae & Specials", name: "American Sundae", size: "100 ML", price: 30, unitsPerBox: 12, boxRate: 240.6 },
  { id: "sp-cas", category: "Sundae & Specials", name: "Cassata", size: "120 ML", price: 50, unitsPerBox: 10, boxRate: 334.17 },
  { id: "sp-gud", category: "Sundae & Specials", name: "Gudbud", size: "180 ML", price: 50, unitsPerBox: 6, boxRate: 200.5 },

  // NOVELTIES
  { id: "nv-sm", category: "Novelties", name: "Sip Up Mango", size: "30 ML", price: 5, unitsPerBox: 30, boxRate: 100.25 },
  { id: "nv-ss", category: "Novelties", name: "Sip Up Strawberry", size: "30 ML", price: 5, unitsPerBox: 30, boxRate: 100.25 },
  { id: "nv-vb", category: "Novelties", name: "Vanilla Ball", size: "100 ML", price: 15, unitsPerBox: 22, boxRate: 220.55 },
  { id: "nv-bb", category: "Novelties", name: "Butter Scotch Ball", size: "100 ML", price: 15, unitsPerBox: 22, boxRate: 220.55 },
  { id: "nv-mm", category: "Novelties", name: "Mango Magic", size: "100 ML", price: 15, unitsPerBox: 20, boxRate: 200.5 },

  // 700 ML TAKE HOME (Buy 1 Get 1)
  { id: "t7-str", category: "700ml Pack", name: "Strawberry (B1G1)", size: "700 ML", price: 210, unitsPerBox: 1, boxRate: 140.35 },
  { id: "t7-van", category: "700ml Pack", name: "Vanilla (B1G1)", size: "700 ML", price: 210, unitsPerBox: 1, boxRate: 140.35 },
  { id: "t7-cho", category: "700ml Pack", name: "Chocolate (B1G1)", size: "700 ML", price: 260, unitsPerBox: 1, boxRate: 173.77 },
  { id: "t7-pis", category: "700ml Pack", name: "Plain Pista (B1G1)", size: "700 ML", price: 260, unitsPerBox: 1, boxRate: 173.77 },
  { id: "t7-pin", category: "700ml Pack", name: "Plain Pineapple (B1G1)", size: "700 ML", price: 260, unitsPerBox: 1, boxRate: 173.77 },
  { id: "t7-bs", category: "700ml Pack", name: "Butter Scotch (B1G1)", size: "700 ML", price: 260, unitsPerBox: 1, boxRate: 173.77 },
  { id: "t7-raj", category: "700ml Pack", name: "Rajbhog", size: "700 ML", price: 340, unitsPerBox: null, boxRate: null },

  // 1.25 LTR BULK PACK
  { id: "b125-str", category: "1.25 Ltr Bulk", name: "Strawberry", size: "1.25 LTR", price: 200, unitsPerBox: 1, boxRate: 133.67 },
  { id: "b125-van", category: "1.25 Ltr Bulk", name: "Vanilla", size: "1.25 LTR", price: 200, unitsPerBox: 1, boxRate: 133.67 },
  { id: "b125-cho", category: "1.25 Ltr Bulk", name: "Chocolate", size: "1.25 LTR", price: 240, unitsPerBox: 1, boxRate: 160.4 },
  { id: "b125-pis", category: "1.25 Ltr Bulk", name: "Plain Pista", size: "1.25 LTR", price: 240, unitsPerBox: 1, boxRate: 160.4 },
  { id: "b125-pin", category: "1.25 Ltr Bulk", name: "Plain Pineapple", size: "1.25 LTR", price: 240, unitsPerBox: 1, boxRate: 160.4 },

  // IML TUBS (125 ML, 500 ML, 1000 ML)
  { id: "iml125-bav", category: "IML Tubs", name: "Bavarian Chocolate", size: "125 ML", price: 50, unitsPerBox: 8, boxRate: 267.34 },
  { id: "iml125-chk", category: "IML Tubs", name: "Chikku", size: "125 ML", price: 50, unitsPerBox: 8, boxRate: 267.34 },
  { id: "iml125-car", category: "IML Tubs", name: "Carnival Almond", size: "125 ML", price: 60, unitsPerBox: 8, boxRate: 320.8 },
  { id: "iml125-kes", category: "IML Tubs", name: "Kesar Sangam", size: "125 ML", price: 60, unitsPerBox: 8, boxRate: 320.8 },
  { id: "iml125-fig", category: "IML Tubs", name: "Funny Fig", size: "125 ML", price: 60, unitsPerBox: 8, boxRate: 320.8 },
  { id: "iml500-bav", category: "IML Tubs", name: "Bavarian Chocolate", size: "500 ML", price: 180, unitsPerBox: 1, boxRate: 120.3 },
  { id: "iml500-chk", category: "IML Tubs", name: "Chikku", size: "500 ML", price: 180, unitsPerBox: 1, boxRate: 120.3 },
  { id: "iml500-car", category: "IML Tubs", name: "Carnival Almond", size: "500 ML", price: 185, unitsPerBox: 1, boxRate: 123.64 },
  { id: "iml500-fig", category: "IML Tubs", name: "Funny Fig", size: "500 ML", price: 185, unitsPerBox: 1, boxRate: 123.64 },
  { id: "iml500-kes", category: "IML Tubs", name: "Kesar Sangam", size: "500 ML", price: 210, unitsPerBox: 1, boxRate: 140.35 },
  { id: "iml1k-bav", category: "IML Tubs", name: "Bavarian Chocolate", size: "1000 ML", price: 375, unitsPerBox: null, boxRate: null },
  { id: "iml1k-chk", category: "IML Tubs", name: "Chikku", size: "1000 ML", price: 375, unitsPerBox: null, boxRate: null },
  { id: "iml1k-fig", category: "IML Tubs", name: "Funny Fig", size: "1000 ML", price: 375, unitsPerBox: null, boxRate: null },
  { id: "iml1k-car", category: "IML Tubs", name: "Carnival Almond", size: "1000 ML", price: 400, unitsPerBox: null, boxRate: null },
  { id: "iml1k-kes", category: "IML Tubs", name: "Kesar Sangam", size: "1000 ML", price: 400, unitsPerBox: null, boxRate: null },

  // 4 LTR PARTY PACKS
  { id: "p4-van", category: "4 Ltr Party Pack", name: "Vanilla", size: "4 LTR", price: 550, unitsPerBox: 1, boxRate: 367.59 },
  { id: "p4-str", category: "4 Ltr Party Pack", name: "Strawberry", size: "4 LTR", price: 550, unitsPerBox: 1, boxRate: 367.59 },
  { id: "p4-mvan", category: "4 Ltr Party Pack", name: "Madagascar Vanilla", size: "4 LTR", price: 700, unitsPerBox: 1, boxRate: null },
  { id: "p4-dil", category: "4 Ltr Party Pack", name: "Dil Khush", size: "4 LTR", price: 720, unitsPerBox: 1, boxRate: null },
  { id: "p4-bs", category: "4 Ltr Party Pack", name: "Butter Scotch", size: "4 LTR", price: 750, unitsPerBox: 1, boxRate: 501.25 },
  { id: "p4-cho", category: "4 Ltr Party Pack", name: "Chocolate", size: "4 LTR", price: 750, unitsPerBox: 1, boxRate: 501.25 },
  { id: "p4-man", category: "4 Ltr Party Pack", name: "Mango", size: "4 LTR", price: 750, unitsPerBox: 1, boxRate: null },
  { id: "p4-pin", category: "4 Ltr Party Pack", name: "Plain Pineapple", size: "4 LTR", price: 750, unitsPerBox: 1, boxRate: null },
  { id: "p4-pis", category: "4 Ltr Party Pack", name: "Plain Pista", size: "4 LTR", price: 750, unitsPerBox: 1, boxRate: null },
  { id: "p4-mel", category: "4 Ltr Party Pack", name: "Melody", size: "4 LTR", price: 780, unitsPerBox: 1, boxRate: null },
  { id: "p4-chk", category: "4 Ltr Party Pack", name: "Chikku", size: "4 LTR", price: 800, unitsPerBox: 1, boxRate: null },
  { id: "p4-bc", category: "4 Ltr Party Pack", name: "Black Currant", size: "4 LTR", price: 820, unitsPerBox: 1, boxRate: null },
  { id: "p4-cof", category: "4 Ltr Party Pack", name: "Coffee Ice Cream", size: "4 LTR", price: 820, unitsPerBox: 1, boxRate: null },
  { id: "p4-haw", category: "4 Ltr Party Pack", name: "Hawaiian Fantasy", size: "4 LTR", price: 820, unitsPerBox: 1, boxRate: null },
  { id: "p4-hg", category: "4 Ltr Party Pack", name: "Honey Gulkand", size: "4 LTR", price: 820, unitsPerBox: 1, boxRate: null },
  { id: "p4-kk", category: "4 Ltr Party Pack", name: "Kaju Kishmish", size: "4 LTR", price: 820, unitsPerBox: 1, boxRate: 548.04 },
  { id: "p4-pan", category: "4 Ltr Party Pack", name: "Pan Banaras", size: "4 LTR", price: 820, unitsPerBox: 1, boxRate: null },
  { id: "p4-ore", category: "4 Ltr Party Pack", name: "Vanilla Oreo", size: "4 LTR", price: 820, unitsPerBox: 1, boxRate: null },
  { id: "p4-ra", category: "4 Ltr Party Pack", name: "Roasted Almond", size: "4 LTR", price: 850, unitsPerBox: 1, boxRate: null },
  { id: "p4-ccb", category: "4 Ltr Party Pack", name: "Classic Chappan Bhog", size: "4 LTR", price: 900, unitsPerBox: 1, boxRate: null },
  { id: "p4-fp", category: "4 Ltr Party Pack", name: "Fruit Punch", size: "4 LTR", price: 900, unitsPerBox: 1, boxRate: null },
  { id: "p4-ma", category: "4 Ltr Party Pack", name: "Mocha Almond", size: "4 LTR", price: 900, unitsPerBox: 1, boxRate: 601.5 },
  { id: "p4-sd", category: "4 Ltr Party Pack", name: "Spanish Delight", size: "4 LTR", price: 980, unitsPerBox: 1, boxRate: null },
  { id: "p4-fh", category: "4 Ltr Party Pack", name: "Fig O Honey", size: "4 LTR", price: 980, unitsPerBox: 1, boxRate: null },
  { id: "p4-sit", category: "4 Ltr Party Pack", name: "Sitaphal", size: "4 LTR", price: 1000, unitsPerBox: 1, boxRate: null },
  { id: "p4-anj", category: "4 Ltr Party Pack", name: "Anjeer", size: "4 LTR", price: 1000, unitsPerBox: 1, boxRate: null },
  { id: "p4-rcg", category: "4 Ltr Party Pack", name: "Red Chilli Guava", size: "4 LTR", price: 1080, unitsPerBox: 1, boxRate: null },
  { id: "p4-rv", category: "4 Ltr Party Pack", name: "Red Velvet", size: "4 LTR", price: 1080, unitsPerBox: 1, boxRate: 721.8 },
  { id: "p4-adf", category: "4 Ltr Party Pack", name: "American Dry Fruit", size: "4 LTR", price: 1080, unitsPerBox: 1, boxRate: 721.8 },
  { id: "p4-bav", category: "4 Ltr Party Pack", name: "Bavarian Chocolate", size: "4 LTR", price: 1080, unitsPerBox: 1, boxRate: null },
  { id: "p4-nrdf", category: "4 Ltr Party Pack", name: "Natural Rich Dry Fruit", size: "4 LTR", price: 1100, unitsPerBox: 1, boxRate: 735.17 },
  { id: "p4-ad", category: "4 Ltr Party Pack", name: "Arabian Delight", size: "4 LTR", price: 1100, unitsPerBox: 1, boxRate: null },
  { id: "p4-nc", category: "4 Ltr Party Pack", name: "Nutty Caramel", size: "4 LTR", price: 1100, unitsPerBox: 1, boxRate: null },
  { id: "p4-bis", category: "4 Ltr Party Pack", name: "Biscoff Cream", size: "4 LTR", price: 1100, unitsPerBox: 1, boxRate: null },
  { id: "p4-raj", category: "4 Ltr Party Pack", name: "Rajbhog", size: "4 LTR", price: 1200, unitsPerBox: 1, boxRate: 802.01 },
  { id: "p4-st", category: "4 Ltr Party Pack", name: "Shahi Tukda", size: "4 LTR", price: 1200, unitsPerBox: 1, boxRate: null },
  { id: "p4-ks", category: "4 Ltr Party Pack", name: "Kesar Sangam", size: "4 LTR", price: 1250, unitsPerBox: 1, boxRate: 835.42 },
];

const CATEGORIES = ["All", ...Array.from(new Set(MENU_CATALOG.map((m) => m.category)))];
const searchCatalog = createCatalogSearch(MENU_CATALOG);

const formatINR = (num) => {
  const val = Number.isFinite(num) ? num : 0;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(val);
};

const getDefaultInvoiceNo = () => {
  const d = new Date();
  const yr = String(d.getFullYear()).slice(-2);
  const mo = String(d.getMonth() + 1).padStart(2, "0");
  const dy = String(d.getDate()).padStart(2, "0");
  return `A3-${yr}${mo}${dy}-01`;
};

const getTodayISO = () => new Date().toISOString().split("T")[0];

const DRAFT_KEY = "a3_traders_billing_draft_v2";
const DEFAULT_NOTES = "Thank you for your business! Goods once sold will not be taken back.";
const PAYMENT_MODES = ["Credit", "Cash", "UPI"];
const GST_RATES = [0, 5, 12, 18];
const MAX_TEXT_LENGTH = 500;
const MAX_QTY = 9999;
const MENU_BY_ID = new Map(MENU_CATALOG.map((m) => [m.id, m]));

const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const escapeMultiline = (value) => escapeHtml(value).replace(/\r?\n/g, "<br/>");

const makeCartLine = (item, unitType, qty = 1) => {
  const isBox = unitType === "box" && item.unitsPerBox > 1;
  return {
    key: `${item.id}-${isBox ? "box" : "pc"}`,
    id: item.id,
    name: item.name,
    size: item.size,
    unitType: isBox ? "box" : "pc",
    unitLabel: isBox
      ? `Box (${item.unitsPerBox} Pcs)`
      : item.unitsPerBox === 1
      ? "Pack (1 Pc)"
      : "Pc",
    rate: isBox ? item.price * item.unitsPerBox : item.price,
    qty,
  };
};

const cleanText = (value) => (typeof value === "string" ? value.slice(0, MAX_TEXT_LENGTH) : "");

// Rebuilds cart lines from the current menu so old prices or tampered values are never reused
const cleanCart = (savedCart) => {
  if (!Array.isArray(savedCart)) return [];
  const lines = new Map();
  for (const saved of savedCart) {
    const item = MENU_BY_ID.get(saved?.id);
    const qty = Math.floor(Number(saved?.qty));
    if (!item || !Number.isFinite(qty) || qty < 1) continue;
    const line = makeCartLine(item, saved.unitType === "box" ? "box" : "pc");
    const existing = lines.get(line.key);
    line.qty = Math.min(MAX_QTY, (existing?.qty ?? 0) + qty);
    lines.set(line.key, line);
  }
  return [...lines.values()];
};

const loadDraft = () => {
  const draft = {
    vendorName: "",
    vendorAddress: "",
    vendorGstin: "",
    vendorPhone: "",
    cart: [],
    gstRate: 5,
    taxMode: "inclusive",
    paymentMode: "Credit",
    discountType: "percent",
    discountValue: 20,
    notes: DEFAULT_NOTES,
  };
  try {
    const parsed = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
    if (!parsed || typeof parsed !== "object") return draft;
    draft.vendorName = cleanText(parsed.vendorName);
    draft.vendorAddress = cleanText(parsed.vendorAddress);
    draft.vendorGstin = cleanText(parsed.vendorGstin);
    draft.vendorPhone = cleanText(parsed.vendorPhone);
    draft.cart = cleanCart(parsed.cart);
    if (GST_RATES.includes(parsed.gstRate)) draft.gstRate = parsed.gstRate;
    if (parsed.taxMode === "inclusive" || parsed.taxMode === "exclusive") {
      draft.taxMode = parsed.taxMode;
    }
    if (PAYMENT_MODES.includes(parsed.paymentMode)) draft.paymentMode = parsed.paymentMode;
    if (parsed.discountType === "percent" || parsed.discountType === "flat") {
      draft.discountType = parsed.discountType;
    }
    const discount = Number(parsed.discountValue);
    if (parsed.discountValue !== "" && Number.isFinite(discount) && discount >= 0) {
      draft.discountValue =
        draft.discountType === "percent" ? Math.min(100, discount) : discount;
    }
    if (typeof parsed.notes === "string") draft.notes = cleanText(parsed.notes);
  } catch {
    // Ignore unreadable drafts and start fresh
  }
  return draft;
};

export default function App() {
  // Read the saved draft during initial render so the auto-save can never overwrite it first
  const [draft] = useState(loadDraft);
  const [vendorName, setVendorName] = useState(draft.vendorName);
  const [vendorAddress, setVendorAddress] = useState(draft.vendorAddress);
  const [vendorGstin, setVendorGstin] = useState(draft.vendorGstin);
  const [vendorPhone, setVendorPhone] = useState(draft.vendorPhone);
  const [invoiceNo, setInvoiceNo] = useState(getDefaultInvoiceNo);
  const [invoiceDate, setInvoiceDate] = useState(getTodayISO);
  const [gstRate, setGstRate] = useState(draft.gstRate);
  const [taxMode, setTaxMode] = useState(draft.taxMode); // "inclusive" (Distribly style) | "exclusive"
  const [paymentMode, setPaymentMode] = useState(draft.paymentMode);
  const [discountType, setDiscountType] = useState(draft.discountType);
  const [discountValue, setDiscountValue] = useState(draft.discountValue);
  const [notes, setNotes] = useState(draft.notes);

  const [cart, setCart] = useState(draft.cart);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [mobileTab, setMobileTab] = useState("menu"); // "menu" | "bill"
  const [toast, setToast] = useState("");

  // Show brief toast notification
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  };

  // Persist draft automatically
  useEffect(() => {
    try {
      localStorage.setItem(
        DRAFT_KEY,
        JSON.stringify({
          vendorName,
          vendorAddress,
          vendorGstin,
          vendorPhone,
          cart,
          gstRate,
          taxMode,
          paymentMode,
          discountType,
          discountValue,
          notes,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [
    vendorName,
    vendorAddress,
    vendorGstin,
    vendorPhone,
    cart,
    gstRate,
    taxMode,
    paymentMode,
    discountType,
    discountValue,
    notes,
  ]);

  // Cart helpers
  const getCartQty = (key) => {
    const found = cart.find((c) => c.key === key);
    return found ? found.qty : 0;
  };

  const addToCart = (item, unitType = "pc") => {
    const line = makeCartLine(item, unitType);
    const isBox = line.unitType === "box";

    setCart((prev) => {
      const idx = prev.findIndex((c) => c.key === line.key);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: Math.min(MAX_QTY, next[idx].qty + 1) };
        return next;
      }
      return [...prev, line];
    });
    showToast(`Added ${item.name} (${isBox ? "Box" : "Pc"})`);
  };

  const updateQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((c) => (c.key === key ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const removeItem = (key) => {
    setCart((prev) => prev.filter((c) => c.key !== key));
  };

  const handleClearBill = () => {
    setCart([]);
    setVendorName("");
    setVendorAddress("");
    setVendorGstin("");
    setVendorPhone("");
    setInvoiceNo(getDefaultInvoiceNo());
    setInvoiceDate(getTodayISO());
    setDiscountType("percent");
    setDiscountValue(20);
    setTaxMode("inclusive");
    setGstRate(5);
    setPaymentMode("Credit");
    setNotes(DEFAULT_NOTES);
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // Ignore storage errors
    }
    showToast("Bill cleared");
  };

  // Typo-tolerant, ranked search across name, category, size, price and pack size
  const searchResult = useMemo(
    () => searchCatalog(searchQuery, selectedCategory),
    [searchQuery, selectedCategory]
  );
  const filteredMenu = searchResult.results;
  const trimmedQuery = searchQuery.trim();
  const switchedToAll = selectedCategory !== "All" && searchResult.category === "All";
  const searchNotice = (() => {
    switch (searchResult.mode) {
      case "hint":
        return "Type an item name or size, e.g. \"vanilla 100 ml\".";
      case "closest":
        return `No exact match for "${trimmedQuery}". Showing closest items${
          switchedToAll ? ` from all categories, not just ${selectedCategory}` : ""
        }.`;
      case "nearestSize":
        return `No ${searchResult.requestedSize} items. Showing the nearest size (${searchResult.nearestSize}).`;
      case "none":
        return `No items match "${trimmedQuery}".`;
      case "exact":
        return switchedToAll
          ? `No match in ${selectedCategory}. Showing results from all categories.`
          : "";
      default:
        return "";
    }
  })();
  const isWarningNotice = searchNotice !== "" && searchResult.mode !== "hint";

  // Totals calculation (Supports Distribly-style GST-Inclusive & Exclusive)
  const totals = useMemo(() => {
    const discPct =
      discountType === "percent"
        ? Math.max(0, Math.min(100, Number(discountValue) || 0))
        : 0;
    const rawSubtotal = cart.reduce((sum, item) => sum + item.rate * item.qty, 0);
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const gRate = Number(gstRate) || 0;
    const divisor = 1 + gRate / 100;

    // Distribute flat discount proportionally if needed
    const flatDiscTotal =
      discountType === "flat"
        ? Math.min(rawSubtotal, Math.max(0, Number(discountValue) || 0))
        : 0;

    const lineItems = cart.map((item) => {
      const lineGross = item.rate * item.qty;
      const lineDisc =
        discountType === "percent"
          ? (lineGross * discPct) / 100
          : rawSubtotal > 0
          ? (lineGross / rawSubtotal) * flatDiscTotal
          : 0;
      const afterDisc = Math.max(0, lineGross - lineDisc);

      if (taxMode === "inclusive") {
        // Distribly style: Tax is included inside the discounted MRP
        const taxable = afterDisc / divisor;
        const unitTaxableRate = item.qty > 0 ? taxable / item.qty : 0;
        const gstAmt = afterDisc - taxable;
        const cgst = gstAmt / 2;
        const sgst = gstAmt / 2;
        return {
          ...item,
          lineGross,
          lineDisc,
          unitTaxableRate,
          taxable,
          cgst,
          sgst,
          gstAmt,
          lineTotal: afterDisc,
        };
      } else {
        // GST-Exclusive: Tax added on top
        const taxable = afterDisc;
        const unitTaxableRate = item.qty > 0 ? taxable / item.qty : 0;
        const gstAmt = (taxable * gRate) / 100;
        const cgst = gstAmt / 2;
        const sgst = gstAmt / 2;
        return {
          ...item,
          lineGross,
          lineDisc,
          unitTaxableRate,
          taxable,
          cgst,
          sgst,
          gstAmt,
          lineTotal: taxable + gstAmt,
        };
      }
    });

    const discountAmount = lineItems.reduce((s, l) => s + l.lineDisc, 0);
    const taxableValue = lineItems.reduce((s, l) => s + l.taxable, 0);
    const cgst = lineItems.reduce((s, l) => s + l.cgst, 0);
    const sgst = lineItems.reduce((s, l) => s + l.sgst, 0);
    const gstAmount = cgst + sgst;
    const rawGrand = lineItems.reduce((s, l) => s + l.lineTotal, 0);
    const grandTotal = Math.round(rawGrand);
    const roundOff = grandTotal - rawGrand;

    return {
      lineItems,
      totalItems: totalQty,
      subtotal: rawSubtotal,
      discountAmount,
      taxableValue,
      gstAmount,
      cgst,
      sgst,
      roundOff,
      grandTotal,
    };
  }, [cart, discountType, discountValue, gstRate, taxMode]);

  // Build standalone pure-HTML A4 Invoice (Distribly-style Tax Invoice)
  const buildPrintableHTML = () => {
    const halfGst = (Number(gstRate) / 2).toFixed(2);
    const rowsHtml = totals.lineItems
      .map(
        (item, idx) => `
        <tr>
          <td style="border:1px solid #cbd5e1;padding:5px;text-align:center;">${idx + 1}</td>
          <td style="border:1px solid #cbd5e1;padding:5px;"><strong>${escapeHtml(item.name)}</strong> ${escapeHtml(item.size)} - ₹${item.rate.toFixed(0)}/-<br/><span style="font-size:10px;color:#475569;">${escapeHtml(item.unitLabel)}</span></td>
          <td style="border:1px solid #cbd5e1;padding:5px;text-align:center;">${BUSINESS.hsnDefault}</td>
          <td style="border:1px solid #cbd5e1;padding:5px;text-align:center;font-weight:bold;">${item.qty}</td>
          <td style="border:1px solid #cbd5e1;padding:5px;text-align:center;">${item.unitType === "box" ? "Box" : "Pc"}</td>
          <td style="border:1px solid #cbd5e1;padding:5px;text-align:right;">₹${item.unitTaxableRate.toFixed(2)}</td>
          <td style="border:1px solid #cbd5e1;padding:5px;text-align:right;">${item.lineDisc > 0 ? `₹${item.lineDisc.toFixed(2)}` : "-"}</td>
          <td style="border:1px solid #cbd5e1;padding:5px;text-align:right;">${item.taxable.toFixed(2)}</td>
          <td style="border:1px solid #cbd5e1;padding:5px;text-align:center;">${halfGst}%</td>
          <td style="border:1px solid #cbd5e1;padding:5px;text-align:right;">₹${item.cgst.toFixed(2)}</td>
          <td style="border:1px solid #cbd5e1;padding:5px;text-align:center;">${halfGst}%</td>
          <td style="border:1px solid #cbd5e1;padding:5px;text-align:right;">₹${item.sgst.toFixed(2)}</td>
          <td style="border:1px solid #cbd5e1;padding:5px;text-align:right;font-weight:bold;">₹${item.lineTotal.toFixed(2)}</td>
        </tr>`
      )
      .join("");

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Invoice ${escapeHtml(invoiceNo)} - ${BUSINESS.tradeName}</title>
  <style>
    body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; margin: 0; padding: 14px; background: #fff; }
    .box { max-width: 900px; margin: 0 auto; border: 1.5px solid #0f172a; padding: 16px; }
    .header { display: flex; justify-content: space-between; border-bottom: 2px solid #0f172a; padding-bottom: 10px; margin-bottom: 10px; }
    table { width: 100%; border-collapse: collapse; font-size: 10.5px; margin-top: 8px; }
    th { background: #f1f5f9; border: 1px solid #cbd5e1; padding: 5px; text-align: center; font-size: 10px; }
    .totals { width: 290px; margin-left: auto; margin-top: 12px; font-size: 12px; }
    .totals-row { display: flex; justify-content: space-between; padding: 3px 0; }
    .grand { border-top: 2px solid #0f172a; border-bottom: 2px solid #0f172a; padding: 6px 0; font-size: 15px; font-weight: bold; margin-top: 5px; }
    @media print { body { padding: 0; } .box { border: none; } }
  </style>
</head>
<body>
  <div class="box">
    <div class="header">
      <div>
        <div style="font-size:20px;font-weight:900;letter-spacing:0.5px;">${BUSINESS.tradeName}</div>
        <div style="font-size:11px;color:#334155;margin-top:2px;">Proprietor: ${BUSINESS.legalName}</div>
        <div style="font-size:11px;color:#334155;max-width:380px;">${BUSINESS.address}</div>
        <div style="font-size:11px;margin-top:3px;"><strong>GSTIN/UIN:</strong> ${BUSINESS.gstin} &nbsp;|&nbsp; <strong>State:</strong> ${BUSINESS.state}</div>
        <div style="font-size:11px;"><strong>Ph:</strong> ${BUSINESS.phone}</div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:15px;font-weight:800;color:#0f172a;">TAX INVOICE</div>
        <div style="font-size:10px;color:#475569;">Original for Recipient</div>
        <div style="font-size:12px;margin-top:5px;"><strong>INVOICE NO:</strong> ${escapeHtml(invoiceNo)}</div>
        <div style="font-size:12px;"><strong>DATED:</strong> ${escapeHtml(invoiceDate)}</div>
        <div style="font-size:11px;"><strong>MODE:</strong> ${escapeHtml(paymentMode)} &nbsp;|&nbsp; <strong>SUPPLY:</strong> ${BUSINESS.state}</div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:8px;">
      <div style="background:#f8fafc;border:1px solid #cbd5e1;padding:8px;border-radius:4px;font-size:11.5px;">
        <div style="font-size:10px;font-weight:bold;color:#475569;text-transform:uppercase;">Billed To</div>
        <div style="font-size:13px;font-weight:bold;margin-top:2px;">${escapeHtml(vendorName) || "Walk-in Vendor / Customer"}</div>
        ${vendorAddress ? `<div style="margin-top:2px;">${escapeMultiline(vendorAddress)}</div>` : ""}
        <div style="margin-top:2px;">
          <strong>GSTIN/UIN:</strong> ${escapeHtml(vendorGstin) || "Unregistered"}<br/>
          ${vendorPhone ? `<strong>Ph:</strong> ${escapeHtml(vendorPhone)}` : ""}
        </div>
      </div>
      <div style="background:#f8fafc;border:1px solid #cbd5e1;padding:8px;border-radius:4px;font-size:11.5px;">
        <div style="font-size:10px;font-weight:bold;color:#475569;text-transform:uppercase;">Shipped To</div>
        <div style="font-size:13px;font-weight:bold;margin-top:2px;">${escapeHtml(vendorName) || "Walk-in Vendor / Customer"}</div>
        ${vendorAddress ? `<div style="margin-top:2px;">${escapeMultiline(vendorAddress)}</div>` : ""}
        <div style="margin-top:2px;"><strong>State:</strong> ${BUSINESS.state}</div>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th style="width:28px;">SR</th>
          <th style="text-align:left;">DESCRIPTION OF GOODS</th>
          <th style="width:60px;">HSN/SAC</th>
          <th style="width:36px;">QTY</th>
          <th style="width:36px;">UNIT</th>
          <th style="width:60px;">RATE</th>
          <th style="width:52px;">DISC</th>
          <th style="width:60px;">TAXABLE</th>
          <th style="width:42px;">CGST %</th>
          <th style="width:52px;">CGST AMT</th>
          <th style="width:42px;">SGST %</th>
          <th style="width:52px;">SGST AMT</th>
          <th style="width:66px;">AMOUNT</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml || '<tr><td colspan="13" style="border:1px solid #cbd5e1;padding:14px;text-align:center;">No items added</td></tr>'}
        <tr style="background:#f1f5f9;font-weight:bold;">
          <td colspan="3" style="border:1px solid #cbd5e1;padding:6px;text-align:right;">Total</td>
          <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;">${totals.totalItems}</td>
          <td colspan="2" style="border:1px solid #cbd5e1;padding:6px;"></td>
          <td style="border:1px solid #cbd5e1;padding:6px;text-align:right;">₹${totals.discountAmount.toFixed(2)}</td>
          <td style="border:1px solid #cbd5e1;padding:6px;text-align:right;">${totals.taxableValue.toFixed(2)}</td>
          <td style="border:1px solid #cbd5e1;padding:6px;"></td>
          <td style="border:1px solid #cbd5e1;padding:6px;text-align:right;">₹${totals.cgst.toFixed(2)}</td>
          <td style="border:1px solid #cbd5e1;padding:6px;"></td>
          <td style="border:1px solid #cbd5e1;padding:6px;text-align:right;">₹${totals.sgst.toFixed(2)}</td>
          <td style="border:1px solid #cbd5e1;padding:6px;text-align:right;">₹${(totals.taxableValue + totals.gstAmount).toFixed(2)}</td>
        </tr>
      </tbody>
    </table>

    <div class="totals">
      <div class="totals-row"><span>Taxable Amount:</span><span>${formatINR(totals.taxableValue)}</span></div>
      <div class="totals-row"><span>CGST (${halfGst}%):</span><span>${formatINR(totals.cgst)}</span></div>
      <div class="totals-row"><span>SGST (${halfGst}%):</span><span>${formatINR(totals.sgst)}</span></div>
      <div class="totals-row"><span>Round Off:</span><span>${totals.roundOff >= 0 ? "+" : ""}${totals.roundOff.toFixed(2)}</span></div>
      <div class="totals-row grand"><span>Grand Total:</span><span>${formatINR(totals.grandTotal)}</span></div>
    </div>

    ${notes ? `<div style="margin-top:12px;font-size:11px;border-top:1px dashed #94a3b8;padding-top:6px;"><strong>Notes:</strong> ${escapeMultiline(notes)}</div>` : ""}
    <div style="display:flex;justify-content:space-between;margin-top:28px;font-size:11px;">
      <div>Receiver's Signature</div>
      <div style="text-align:right;"><strong>For ${BUSINESS.tradeName}</strong><br/><br/>Authorised Signatory</div>
    </div>
  </div>
</body>
</html>`;
  };

  // Print using standalone popup window (reliable on desktop, mobile & Vercel)
  const handlePrint = () => {
    const html = buildPrintableHTML();
    const win = window.open("", "_blank", "width=850,height=900");
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
      win.focus();
      setTimeout(() => win.print(), 300);
    } else {
      handleDownloadHTML();
      showToast("Popup blocked — downloaded printable bill instead");
    }
  };

  // Download printable HTML bill directly
  const handleDownloadHTML = () => {
    const html = buildPrintableHTML();
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Invoice_${invoiceNo.replace(/[^a-zA-Z0-9-_]/g, "_")}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Bill downloaded");
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans pb-28 lg:pb-8">
      {/* Top App Bar */}
      <header className="sticky top-0 z-30 bg-slate-900 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
              <IceCream className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg font-black tracking-tight leading-tight truncate">
                {BUSINESS.tradeName}
              </h1>
              <p className="text-[11px] text-slate-300 truncate">
                Craveman Quick Billing • GST: {BUSINESS.gstin}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleClearBill}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold inline-flex items-center gap-1.5"
              title="Clear Bill"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">Clear</span>
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-black inline-flex items-center gap-1.5 shadow"
            >
              <Printer className="w-4 h-4" />
              Print / PDF
            </button>
          </div>
        </div>

        {/* Simple Mobile Tab Switcher */}
        <div className="lg:hidden grid grid-cols-2 border-t border-slate-700 bg-slate-800">
          <button
            onClick={() => setMobileTab("menu")}
            className={`py-3 text-sm font-bold flex items-center justify-center gap-2 border-b-4 transition ${
              mobileTab === "menu"
                ? "border-amber-400 text-amber-400 bg-slate-900/60"
                : "border-transparent text-slate-300"
            }`}
          >
            <Package className="w-4 h-4" />
            1. Add Items
          </button>
          <button
            onClick={() => setMobileTab("bill")}
            className={`py-3 text-sm font-bold flex items-center justify-center gap-2 border-b-4 transition ${
              mobileTab === "bill"
                ? "border-amber-400 text-amber-400 bg-slate-900/60"
                : "border-transparent text-slate-300"
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            2. Bill ({totals.totalItems})
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-3 sm:px-4 py-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: EASY MENU PICKER */}
        <section
          className={`lg:col-span-6 space-y-3 ${
            mobileTab === "menu" ? "block" : "hidden lg:block"
          }`}
        >
          {/* Search & Category Pills */}
          <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-slate-200 space-y-3">
            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setSearchQuery("");
                }}
                placeholder="Search item (e.g. Vanila 30 ml, 4l mango, cone)..."
                aria-label="Search menu items"
                autoComplete="off"
                spellCheck={false}
                className="w-full pl-11 pr-11 py-3 rounded-xl border-2 border-slate-200 focus:border-amber-500 focus:outline-none text-base font-medium [&::-webkit-search-cancel-button]:hidden"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {trimmedQuery && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-center justify-between gap-2 text-xs font-semibold ${
                  isWarningNotice
                    ? "rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-amber-900"
                    : "text-slate-500"
                }`}
              >
                <span>
                  {searchNotice ||
                    `${filteredMenu.length} ${filteredMenu.length === 1 ? "item" : "items"} found`}
                </span>
                {switchedToAll && searchResult.mode !== "none" && (
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("All")}
                    className="shrink-0 rounded-lg bg-amber-200 px-2 py-1 font-bold text-amber-950 hover:bg-amber-300"
                  >
                    Switch to All
                  </button>
                )}
              </div>
            )}

            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    selectedCategory === cat
                      ? "bg-slate-900 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items with Large Inline - / + Controls */}
          <div className="space-y-2.5 lg:max-h-[calc(100vh-230px)] lg:overflow-y-auto lg:pr-1">
            {filteredMenu.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center text-slate-500 font-medium border border-slate-200">
                No matching items found.
              </div>
            ) : (
              filteredMenu.map((item) => {
                const pcKey = `${item.id}-pc`;
                const boxKey = `${item.id}-box`;
                const pcQty = getCartQty(pcKey);
                const boxQty = getCartQty(boxKey);
                const hasBox = Boolean(item.unitsPerBox && item.unitsPerBox > 1);
                const effectiveBoxRate =
                  item.unitsPerBox ? item.price * item.unitsPerBox : item.price;
                const isAdded = pcQty > 0 || boxQty > 0;

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl p-3.5 border-2 transition ${
                      isAdded
                        ? "border-amber-500 bg-amber-50/70 shadow-sm"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2.5">
                      <div>
                        <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                          {item.name}
                        </h3>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-xs font-bold text-slate-700">
                            {item.size}
                          </span>
                          {item.unitsPerBox && (
                            <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-xs font-bold text-indigo-700">
                              {item.unitsPerBox} {item.unitsPerBox === 1 ? "Pc" : "Pcs"} / Box
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {/* Piece Row */}
                      <div className="flex items-center justify-between gap-2 bg-white rounded-xl px-3 py-2 border border-slate-200">
                        <div>
                          <span className="text-sm font-black text-slate-900">Pc</span>
                          <span className="ml-2 text-sm font-bold text-slate-600">
                            ₹{item.price}
                          </span>
                        </div>
                        {pcQty === 0 ? (
                          <button
                            onClick={() => addToCart(item, "pc")}
                            className="h-10 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-95 text-white text-sm font-bold inline-flex items-center gap-1.5"
                          >
                            <Plus className="w-4 h-4" />
                            Add
                          </button>
                        ) : (
                          <div className="inline-flex items-center rounded-xl border-2 border-slate-900 bg-white overflow-hidden">
                            <button
                              onClick={() => updateQty(pcKey, -1)}
                              className="w-11 h-10 flex items-center justify-center bg-slate-100 active:bg-slate-300 text-slate-900"
                              aria-label="Decrease piece"
                            >
                              <Minus className="w-5 h-5" />
                            </button>
                            <span className="w-11 text-center text-base font-black text-slate-900">
                              {pcQty}
                            </span>
                            <button
                              onClick={() => updateQty(pcKey, 1)}
                              className="w-11 h-10 flex items-center justify-center bg-slate-900 active:bg-slate-700 text-white"
                              aria-label="Increase piece"
                            >
                              <Plus className="w-5 h-5" />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Box Row */}
                      {hasBox && (
                        <div className="flex items-center justify-between gap-2 bg-indigo-50/70 rounded-xl px-3 py-2 border border-indigo-200">
                          <div>
                            <span className="text-sm font-black text-indigo-900">Box</span>
                            <span className="ml-2 text-sm font-bold text-indigo-700">
                              ₹{Number(effectiveBoxRate).toFixed(2)}
                            </span>
                          </div>
                          {boxQty === 0 ? (
                            <button
                              onClick={() => addToCart(item, "box")}
                              className="h-10 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white text-sm font-bold inline-flex items-center gap-1.5"
                            >
                              <Plus className="w-4 h-4" />
                              Add Box
                            </button>
                          ) : (
                            <div className="inline-flex items-center rounded-xl border-2 border-indigo-600 bg-white overflow-hidden">
                              <button
                                onClick={() => updateQty(boxKey, -1)}
                                className="w-11 h-10 flex items-center justify-center bg-indigo-50 active:bg-indigo-200 text-indigo-900"
                                aria-label="Decrease box"
                              >
                                <Minus className="w-5 h-5" />
                              </button>
                              <span className="w-11 text-center text-base font-black text-indigo-900">
                                {boxQty}
                              </span>
                              <button
                                onClick={() => updateQty(boxKey, 1)}
                                className="w-11 h-10 flex items-center justify-center bg-indigo-600 active:bg-indigo-700 text-white"
                                aria-label="Increase box"
                              >
                                <Plus className="w-5 h-5" />
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* RIGHT COLUMN: VENDOR DETAILS, BILL ITEMS & TOTALS */}
        <section
          className={`lg:col-span-6 space-y-4 ${
            mobileTab === "bill" ? "block" : "hidden lg:block"
          }`}
        >
          {/* Vendor & Invoice Details Card */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-black text-base">
              <Store className="w-5 h-5 text-amber-500" />
              Vendor & Invoice Details
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Vendor / Shop Name *
                </label>
                <input
                  type="text"
                  value={vendorName}
                  onChange={(e) => setVendorName(e.target.value)}
                  placeholder="Enter vendor or shop name"
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-amber-500 focus:outline-none text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Invoice Number
                </label>
                <input
                  type="text"
                  value={invoiceNo}
                  onChange={(e) => setInvoiceNo(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-amber-500 focus:outline-none text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Invoice Date
                </label>
                <input
                  type="date"
                  value={invoiceDate}
                  onChange={(e) => setInvoiceDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-amber-500 focus:outline-none text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Vendor Phone
                </label>
                <input
                  type="text"
                  value={vendorPhone}
                  onChange={(e) => setVendorPhone(e.target.value)}
                  placeholder="Mobile number"
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-amber-500 focus:outline-none text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Vendor GSTIN (Optional)
                </label>
                <input
                  type="text"
                  value={vendorGstin}
                  onChange={(e) => setVendorGstin(e.target.value.toUpperCase())}
                  placeholder="37XXXXXXXXXX1Z5"
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-amber-500 focus:outline-none text-sm font-semibold"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Vendor Address
                </label>
                <textarea
                  rows={2}
                  value={vendorAddress}
                  onChange={(e) => setVendorAddress(e.target.value)}
                  placeholder="Shop address, landmark, city"
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-slate-200 focus:border-amber-500 focus:outline-none text-sm font-medium"
                />
              </div>
            </div>
          </div>

          {/* Selected Bill Items */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-black text-base text-slate-900">
                <FileText className="w-5 h-5 text-amber-500" />
                Bill Summary ({totals.totalItems})
              </div>
              <span className="text-sm font-black text-slate-700">
                {formatINR(totals.grandTotal)}
              </span>
            </div>

            {cart.length === 0 ? (
              <div className="py-8 text-center text-sm text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                No items added yet. Tap <strong>Add</strong> on any item from the menu!
              </div>
            ) : (
              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        {item.name} ({item.size})
                      </p>
                      <p className="text-xs font-medium text-slate-600">
                        {item.unitLabel} • ₹{item.rate.toFixed(2)} each
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => updateQty(item.key, -1)}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-300 flex items-center justify-center"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-7 text-center text-sm font-black">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.key, 1)}
                        className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => removeItem(item.key)}
                        className="w-8 h-8 rounded-lg text-red-600 hover:bg-red-50 flex items-center justify-center ml-1"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* GST, Discount & Notes */}
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  GST Calculation Mode
                </label>
                <select
                  value={taxMode}
                  onChange={(e) => setTaxMode(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold"
                >
                  <option value="inclusive">GST-Inclusive (Distribly)</option>
                  <option value="exclusive">GST-Exclusive (Add on top)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Payment Mode
                </label>
                <select
                  value={paymentMode}
                  onChange={(e) => setPaymentMode(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold"
                >
                  <option value="Credit">Credit</option>
                  <option value="Cash">Cash</option>
                  <option value="UPI">UPI</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  GST (%)
                </label>
                <select
                  value={gstRate}
                  onChange={(e) => setGstRate(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold"
                >
                  <option value={0}>0% (No GST)</option>
                  <option value={5}>5% (2.5% + 2.5%)</option>
                  <option value={12}>12% (6% + 6%)</option>
                  <option value={18}>18% (9% + 9%)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Discount ({discountType === "percent" ? "%" : "₹"})
                </label>
                <div className="flex gap-1">
                  <input
                    type="number"
                    min="0"
                    value={discountValue}
                    onChange={(e) => setDiscountValue(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border-2 border-slate-200 text-sm font-bold"
                  />
                  <button
                    onClick={() =>
                      setDiscountType((t) => (t === "percent" ? "flat" : "percent"))
                    }
                    className="px-3 rounded-xl bg-slate-200 text-xs font-black"
                    title="Switch % or ₹"
                  >
                    {discountType === "percent" ? "%" : "₹"}
                  </button>
                </div>
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Notes on Invoice
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border-2 border-slate-200 text-xs font-medium"
                />
              </div>
            </div>

            {/* Totals Breakdown */}
            <div className="bg-slate-900 text-white rounded-2xl p-4 space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-300">
                <span>Subtotal</span>
                <span>{formatINR(totals.subtotal)}</span>
              </div>
              {totals.discountAmount > 0 && (
                <div className="flex justify-between text-amber-300">
                  <span>Discount</span>
                  <span>- {formatINR(totals.discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-300">
                <span>CGST + SGST ({gstRate}%)</span>
                <span>{formatINR(totals.gstAmount)}</span>
              </div>
              <div className="flex justify-between text-lg font-black pt-2 border-t border-slate-700 text-amber-400">
                <span>GRAND TOTAL</span>
                <span>{formatINR(totals.grandTotal)}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                onClick={handlePrint}
                className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-base font-black inline-flex items-center justify-center gap-2 shadow"
              >
                <Printer className="w-5 h-5" />
                Print / Save PDF
              </button>
              <button
                onClick={handleDownloadHTML}
                className="w-full py-3.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-900 text-sm font-bold inline-flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Bill
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Sticky Bottom Quick Bar for Mobile */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-slate-900 text-white border-t border-slate-700 px-4 py-3 shadow-2xl">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-300 font-semibold">
              {totals.totalItems} {totals.totalItems === 1 ? "item" : "items"} in bill
            </p>
            <p className="text-xl font-black text-amber-400 leading-tight">
              {formatINR(totals.grandTotal)}
            </p>
          </div>
          {mobileTab === "menu" ? (
            <button
              onClick={() => setMobileTab("bill")}
              className="px-5 py-3 rounded-xl bg-amber-400 text-slate-950 text-sm font-black inline-flex items-center gap-1.5 shadow"
            >
              View Bill
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handlePrint}
              className="px-5 py-3 rounded-xl bg-amber-400 text-slate-950 text-sm font-black inline-flex items-center gap-1.5 shadow"
            >
              <Printer className="w-4 h-4" />
              Print / PDF
            </button>
          )}
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-24 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-bold shadow-lg flex items-center gap-2">
          <Check className="w-4 h-4 text-amber-400" />
          {toast}
        </div>
      )}
    </div>
  );
}
