export interface PackVariant {
  id: string;
  label: string;
  netWeight: string;
  price: number;
  priceNote: string;
}

export interface NutritionRow {
  nutrient: string;
  per100g: string;
  rdaPerServe: string;
  fssaiRda: string;
  highlight?: boolean;
}

export interface LabSnapshotRow {
  parameter: string;
  limit: string;
  result: string;
  source: string;
}

export interface BatchReport {
  batchCode: string;
  printedCode?: string;
  date: string;
  dop: string;
  type: "In-House COA" | "NABL Lab Report";
  labName: string;
  referenceNo?: string;
  pdfUrl: string;
  highlights: string;
}

export interface ProductBenefit {
  title: string;
  description: string;
  icon: "leaf" | "heart" | "sparkles" | "shield" | "droplets" | "flask" | "check" | "sun";
}

export interface ProductHighlight {
  value: string;
  label: string;
  sublabel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProductData {
  slug: "omega-3-oil" | "omega-3-powder";
  route: string;
  name: string;
  shortName: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  tagline?: string;
  imageKey: "oil" | "powder";
  imageAlt: string;
  packs: PackVariant[];
  trustBadges: string[];
  highlights: ProductHighlight[];
  benefits: ProductBenefit[];
  processTitle: string;
  processPillars?: { title: string; description: string }[];
  processDescription: string;
  processStats: { label: string; value: string }[];
  nutrition: NutritionRow[];
  nutritionFootnote?: string;
  ingredients: string;
  labSnapshotTitle: string;
  labSnapshotSubtitle: string;
  labSnapshot: LabSnapshotRow[];
  labRemark: string;
  labRemarkRef: string;
  heavyMetalsPanel?: { parameter: string; result: string }[];
  microbiologyPanel?: { parameter: string; method: string; result: string }[];
  batchReports: BatchReport[];
  dosage: string;
  servingIdeas: string;
  warning: string;
  storage: string;
  shelfLife: string;
  faqs: FaqItem[];
  seoTitle: string;
  seoDescription: string;
}

export const COMPANY_INFO = {
  brandName: "Aamruth Virgin Omega 3",
  manufacturer: "SSS Industries",
  address: "#5, 1st Main, 16 Cross Road, AECS Layout, Sanjay Nagar, Bangalore – 560 094, Karnataka",
  phoneDisplay: "+91-9448142399",
  whatsappDigits: "919448142399",
  email: "rsridhar220962@gmail.com",
  website: "www.aamruthomega3.in",
  fssai: "11225331000301",
  gst: "29CIFPS8395M1Z2",
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const WHITEPAPER_OUTLINE = [
  "The Indian plant Omega-3 gap and the role of Linum usitatissimum (ALA)",
  "Physical refining vs. solvent extraction (ND hexane, zero bitterness)",
  "Micro-encapsulation and oxidative stability (low peroxide values: 0.9–1.1 meq/kg)",
  "Full analytical and regulatory compliance (Mettex Lab NABL + semi-annual In-House COAs)",
  "Usage, thermal sensitivity, storage guidelines, and manufacturer details",
];

export const PRODUCTS: Record<"oil" | "powder", ProductData> = {
  oil: {
    slug: "omega-3-oil",
    route: "/products/omega-3-oil",
    name: "Aamruth Virgin Omega 3 Oil",
    shortName: "Omega-3 Oil",
    eyebrow: "100% Plant-Based • Physically Refined • Zero Bitterness",
    headline: "Pure Flaxseed Omega-3 ALA, Without the Bitter Aftertaste.",
    subheadline:
      "High-potency Alpha-Linolenic Acid (ALA) oil derived from Linum usitatissimum through our unique 3-NO physical refining process: No Chemicals, No Solvents, and No High Temperatures. Cold-use ready for daily nutrition.",
    tagline: "Health served with taste.",
    imageKey: "oil",
    imageAlt: "Aamruth Virgin Omega 3 Oil — physically refined flaxseed oil",
    packs: [
      {
        id: "oil-200ml",
        label: "200 ML Jar",
        netWeight: "185 GM",
        price: 350,
        priceNote: "Incl. of all taxes",
      },
      {
        id: "oil-500ml",
        label: "500 ML Jar",
        netWeight: "460 GM",
        price: 750,
        priceNote: "Incl. of all taxes",
      },
    ],
    trustBadges: [
      "~55% Omega-3 (ALA)",
      "0 g Trans Fat",
      "Solvent-Free (Hexane: ND)",
      "100% Vegetarian",
      `FSSAI Lic. ${COMPANY_INFO.fssai}`,
    ],
    highlights: [
      { value: "~55%", label: "Omega-3 (ALA)", sublabel: "Per 100 g oil" },
      { value: "0 g", label: "Trans Fat", sublabel: "0 mg sodium & 0 g sugar" },
      { value: "ND", label: "Hexane Residue", sublabel: "DL: 1.0 mg/kg (NABL)" },
      { value: "12 mo", label: "Shelf Life", sublabel: "Best before from DOP" },
    ],
    benefits: [
      {
        title: "Concentrated Plant Omega-3 (ALA)",
        description:
          "Delivers ~55 g of Omega-3 (ALA) per 100 g from a sustainable plant source—supporting daily essential fatty acid intake for vegetarian and vegan diets.",
        icon: "leaf",
      },
      {
        title: "Supports Heart & Cholesterol Wellness",
        description:
          "Dietary ALA contributes to the maintenance of normal blood cholesterol levels (EFSA reference intake: 2 g/day); polyunsaturated fats make up ~73% of the oil.",
        icon: "heart",
      },
      {
        title: "Pure Taste, Zero Bitterness",
        description:
          "Physical refining removes bitter compounds without harsh chemical solvents, preserving a natural nutty aroma and agreeable taste.",
        icon: "sparkles",
      },
      {
        title: "Clean Lipid Profile",
        description:
          "Contains 0 g trans fat, 0 g sugar, and 0 mg sodium, paired with a natural preservative (E392, rosemary extract) to maintain freshness.",
        icon: "shield",
      },
    ],
    processTitle: "The Process: Unique 3-NO Physical Refining",
    processPillars: [
      {
        title: "NO Chemicals",
        description: "Zero alkali refining or harsh chemical processing aids.",
      },
      {
        title: "NO Solvents",
        description: "Completely solvent-free extraction; hexane not detected.",
      },
      {
        title: "NO High Temperatures",
        description: "Gentle handling helps preserve delicate ALA fatty acids.",
      },
    ],
    processDescription:
      "Most commercial seed oils rely on hexane extraction or heavy alkali refining. Aamruth uses a solvent-free, chemical-free physical refining process that preserves golden-yellow clarity and natural nutty aroma while removing oxidation-prone impurities. Independent testing by Chennai Mettex Lab confirmed Hexane: Not Detected (DL: 1.0 mg/kg), well below the FSSAI maximum limit of 5 mg/kg.",
    processStats: [
      { label: "Color & Clarity", value: "Golden Yellow" },
      { label: "Odour Profile", value: "Typical Nutty" },
      { label: "Peroxide Value (Jun 2026)", value: "1.0 meq/kg" },
      { label: "Acid Value (Jun 2026)", value: "1.52" },
    ],
    nutrition: [
      { nutrient: "Energy", per100g: "~900 kcal", rdaPerServe: "6.20%", fssaiRda: "2000 kcal" },
      { nutrient: "Protein", per100g: "0 g", rdaPerServe: "0.00%", fssaiRda: "1 g/kg body weight" },
      { nutrient: "Carbohydrate", per100g: "0 g", rdaPerServe: "0.00%", fssaiRda: "300 g" },
      { nutrient: "Sugar", per100g: "0 g", rdaPerServe: "—", fssaiRda: "50 g" },
      { nutrient: "Total Fats", per100g: "~100 g", rdaPerServe: "22.40%", fssaiRda: "67 g" },
      { nutrient: "Saturated Fat", per100g: "~8 g", rdaPerServe: "5.45%", fssaiRda: "22 g" },
      { nutrient: "Trans Fat", per100g: "0 g", rdaPerServe: "0.00%", fssaiRda: "2 g" },
      { nutrient: "Poly-Unsaturated Fat (PUFA)", per100g: "~73 g", rdaPerServe: "—", fssaiRda: "—" },
      { nutrient: "Mono-Unsaturated Fat (MUFA)", per100g: "~19 g", rdaPerServe: "—", fssaiRda: "—" },
      { nutrient: "Omega-3 (ALA)", per100g: "~55 g", rdaPerServe: "—", fssaiRda: "—", highlight: true },
      { nutrient: "Sodium", per100g: "0 mg", rdaPerServe: "0.00%", fssaiRda: "2 g" },
    ],
    nutritionFootnote: "*RDA stands for Recommended Daily Allowance as per FSSAI labeling standards.",
    ingredients: "100% Refined Flaxseed Oil (Linum usitatissimum) & Natural Preservative: E392. Free from Argemone oil.",
    labSnapshotTitle: "Latest Verification Snapshot",
    labSnapshotSubtitle: "June 2026 In-House COA (Batch 14J226A) & Aug 2025 Mettex NABL Panel (Batch 27J125A)",
    labSnapshot: [
      { parameter: "Refractive Index @ 40°C", limit: "1.4720 – 1.4750", result: "1.4728", source: "Jun 2026 COA" },
      { parameter: "Iodine Value", limit: "NLT 170", result: "178", source: "Jun 2026 COA" },
      { parameter: "Saponification Value", limit: "188 – 195 mg KOH/g", result: "193", source: "Jun 2026 COA" },
      { parameter: "Acid Value", limit: "NMT 4.0", result: "1.52", source: "Jun 2026 COA" },
      { parameter: "Peroxide Value", limit: "NMT 4.0 meq/kg", result: "1.0 meq/kg", source: "Jun 2026 COA" },
      { parameter: "Unsaponifiable Matter", limit: "NMT 1.5%", result: "0.6%", source: "Jun 2026 COA" },
      { parameter: "Hexane", limit: "NMT 5 mg/kg", result: "Not Detected (DL: 1.0 mg/kg)", source: "Mettex Lab (NABL)" },
      {
        parameter: "Mineral Oil, Argemone Oil & Added Color",
        limit: "Shall Be Negative",
        result: "Negative",
        source: "All Tested Batches",
      },
    ],
    labRemark:
      "Conforms with prescribed standards under Regulation 2.2.1 (4 & 16) of the FSS (Food Product Standards and Food Additives) Regulations, 2011.",
    labRemarkRef: "Chennai Mettex Lab • T.C No: CML/25-26/T046029 • ULR-TC558925000055024F",
    batchReports: [
      {
        batchCode: "14J226A",
        printedCode: "14 J2 26A",
        date: "June 2026",
        dop: "14 June 2026",
        type: "In-House COA",
        labName: "SSS Industries",
        pdfUrl: "/reports/oil-coa-jun-2026-14j226a.pdf",
        highlights: "Peroxide Value 1.0 meq/kg • Acid Value 1.52 • Iodine Value 178 • Adulterants Negative",
      },
      {
        batchCode: "27J326A",
        date: "January 2026",
        dop: "27 January 2026",
        type: "In-House COA",
        labName: "SSS Industries",
        pdfUrl: "/reports/oil-coa-jan-2026-27j326a.pdf",
        highlights: "Peroxide Value 1.2 meq/kg • Acid Value 1.78 • Iodine Value 175 • Adulterants Negative",
      },
      {
        batchCode: "27J125A",
        printedCode: "27 J1 25A",
        date: "August 2025",
        dop: "27 June 2025",
        type: "NABL Lab Report",
        labName: "Chennai Mettex Lab Pvt. Ltd.",
        referenceNo: "CML/25-26/T046029 • ULR-TC558925000055024F",
        pdfUrl: "/reports/mettex-nabl-aug-2025.pdf",
        highlights: "Hexane ND (DL: 1.0 mg/kg) • Conforms to FSS Regulation 2.2.1 (4 & 16) • Adulterants Negative",
      },
    ],
    dosage: "Daily dosage not to exceed 15.0 ML.",
    servingIdeas:
      "Drizzle over salads, curd or raita, smoothies, and dals (after taking off the flame), or consume directly by spoon.",
    warning: "Do not heat or cook/fry with this oil—high temperatures degrade delicate ALA fatty acids.",
    storage: "Keep refrigerated in an air-tight container with minimal head space.",
    shelfLife: "Best before 12 months from Date of Packaging (DOP).",
    faqs: [
      {
        question: "Can I cook or fry with Aamruth Virgin Omega 3 Oil?",
        answer:
          "No. Omega-3 (ALA) is heat-sensitive. Use this oil only for cold or off-the-flame applications—drizzle over cooked food after removing it from heat, mix into salads or curd, or take directly by spoon.",
      },
      {
        question: "Does it have the bitter taste common in raw flaxseed oil?",
        answer:
          "No. Our unique 3-NO physical refining process removes bitter compounds without chemical solvents or high temperatures, leaving a mild nutty aroma and agreeable taste.",
      },
      {
        question: "How should I store the oil after opening?",
        answer:
          "Keep it refrigerated in an air-tight container with minimal head space to protect the polyunsaturated fatty acids from oxidation. Best before 12 months from DOP.",
      },
      {
        question: "How do I verify the lab report for my jar?",
        answer:
          "Check the batch code printed on your jar label and select it in the Lab Testing & Batch Verification section above to download the matching PDF. For batches not yet listed, request the COA directly on WhatsApp or email.",
      },
    ],
    seoTitle: "Aamruth Virgin Omega 3 Oil — Pure Flaxseed ALA Oil | SSS Industries",
    seoDescription:
      "100% plant-based, physically refined flaxseed Omega-3 (ALA) oil with zero bitterness, no chemicals, no solvents, and NABL-verified purity. 200 ML ₹350 & 500 ML ₹750.",
  },

  powder: {
    slug: "omega-3-powder",
    route: "/products/omega-3-powder",
    name: "Aamruth Virgin Omega 3 Powder",
    shortName: "Omega-3 Powder",
    eyebrow: "Micro-Encapsulated • Mess-Free • Zero Oily Texture",
    headline: "All the Power of Omega-3 Oil — Now in a Smooth, Easy-Mix Powder.",
    subheadline:
      "Pure refined flaxseed oil transformed into a free-flowing, agreeable-tasting powder using our unique chemical-free micro-encapsulation process. Easy to blend into everyday foods and drinks without the oily mouthfeel.",
    imageKey: "powder",
    imageAlt: "Aamruth Virgin Omega 3 Powder — micro-encapsulated flaxseed Omega-3 powder",
    packs: [
      {
        id: "powder-200g",
        label: "200 GM Pouch",
        netWeight: "200 GM",
        price: 350,
        priceNote: "Incl. of all taxes",
      },
    ],
    trustBadges: [
      "~10.5% Omega-3 (ALA)",
      "Zero Heavy Metals Detected",
      "Microbiologically Safe",
      "100% Vegetarian",
      `FSSAI Lic. ${COMPANY_INFO.fssai}`,
    ],
    highlights: [
      { value: "~10.5%", label: "Omega-3 (ALA)", sublabel: "Per 100 g powder" },
      { value: "ND", label: "Heavy Metals", sublabel: "DL: 0.05 mg/kg (NABL)" },
      { value: "Absent", label: "Tested Pathogens", sublabel: "Mettex Lab & COAs" },
      { value: "12 mo", label: "Shelf Life", sublabel: "Best before from DOP" },
    ],
    benefits: [
      {
        title: "Effortless Daily Habit",
        description:
          "No oily spoons, no fishy aftertaste, and no mess. Mixes easily into cold or normal-temperature shakes, smoothies, curd, lassi, or cooled breakfast bowls.",
        icon: "sparkles",
      },
      {
        title: "Protected Against Oxidation",
        description:
          "Micro-encapsulation wraps delicate Omega-3 oil droplets inside a protective maltodextrin matrix, keeping peroxide values low (0.9–1.1 meq/kg across 2026 batches).",
        icon: "shield",
      },
      {
        title: "Verified Safe for Daily Family Use",
        description:
          "Independent NABL testing at Chennai Mettex Lab showed zero detectable heavy metals and complete absence of tested pathogens.",
        icon: "check",
      },
      {
        title: "Zero Sugar, Zero Trans Fat, Zero Sodium",
        description:
          "Fits cleanly into low-sodium, vegetarian, and plant-based daily nutrition routines without unnecessary fillers.",
        icon: "leaf",
      },
    ],
    processTitle: "The Process: Unique Micro-Encapsulation",
    processDescription:
      "In this unique process, starting with the same solvent-free, bitter-free refined flaxseed oil, we encapsulate the oil inside food-grade maltodextrin using a minimal emulsifier (E471) and natural antioxidant preservative (E392). The result is an off-white to pale-white, pleasant-smelling powder with controlled moisture (3.6%–4.2%) and near-neutral pH (6.3–6.5).",
    processStats: [
      { label: "Appearance", value: "Off-White to Pale White" },
      { label: "Moisture (2026 COAs)", value: "3.6% – 4.2%" },
      { label: "pH (10% Solution)", value: "6.3 – 6.5" },
      { label: "Peroxide Value on Fat", value: "0.9 – 1.1 meq/kg" },
    ],
    nutrition: [
      { nutrient: "Energy", per100g: "~500 kcal", rdaPerServe: "1.67%", fssaiRda: "2000 kcal" },
      { nutrient: "Protein", per100g: "0 g", rdaPerServe: "—", fssaiRda: "1 g/kg body weight" },
      { nutrient: "Carbohydrate", per100g: "81 g", rdaPerServe: "1.80%", fssaiRda: "300 g" },
      { nutrient: "Sugar", per100g: "0 g", rdaPerServe: "—", fssaiRda: "50 g" },
      { nutrient: "Total Fats", per100g: "~19 g", rdaPerServe: "1.90%", fssaiRda: "67 g" },
      { nutrient: "Saturated Fat", per100g: "~1.5 g", rdaPerServe: "0.45%", fssaiRda: "22 g" },
      { nutrient: "Trans Fat", per100g: "0 g", rdaPerServe: "0%", fssaiRda: "2 g" },
      { nutrient: "Poly-Unsaturated Fat (PUFA)", per100g: "~14.5 g", rdaPerServe: "—", fssaiRda: "—" },
      { nutrient: "Omega-3 (ALA)", per100g: "~10.5 g", rdaPerServe: "—", fssaiRda: "—", highlight: true },
      { nutrient: "Sodium", per100g: "0 mg", rdaPerServe: "0.00%", fssaiRda: "2 g" },
    ],
    nutritionFootnote: "*RDA stands for Recommended Daily Allowance as per FSSAI labeling standards.",
    ingredients: "Maltodextrin, Refined Flaxseed Oil, Emulsifier E471 & Preservative E392. Free from Argemone oil.",
    labSnapshotTitle: "Latest Verification Snapshot",
    labSnapshotSubtitle: "June 2026 In-House COA (Batch 14J226P) & Aug 2025 Mettex NABL Panel (Batch 27J125P)",
    labSnapshot: [
      { parameter: "Total Fats", limit: "18% – 20%", result: "19%", source: "Jun 2026 COA" },
      { parameter: "Omega-3 (ALA, by calculation)", limit: "9% – 11%", result: "10.50%", source: "Jun 2026 COA" },
      { parameter: "Peroxide Value (on fat)", limit: "NMT 4.0 meq/kg", result: "1.1 meq/kg", source: "Jun 2026 COA" },
      { parameter: "Acid Value (on fat)", limit: "NMT 4.0", result: "1.72", source: "Jun 2026 COA" },
      { parameter: "Iodine Value (on fat)", limit: "NLT 170", result: "178", source: "Jun 2026 COA" },
      {
        parameter: "Heavy Metals (Pb, Cu, Sn, Cd, Hg, As, Methyl Hg)",
        limit: "DL: 0.05 mg/kg",
        result: "Not Detected",
        source: "Mettex Lab (NABL)",
      },
      {
        parameter: "Microbiological Safety (Salmonella, E. coli, S. aureus, Listeria, V. cholerae)",
        limit: "Absent",
        result: "Absent",
        source: "Mettex Lab & COA",
      },
    ],
    heavyMetalsPanel: [
      { parameter: "Lead (Pb)", result: "ND (DL: 0.05 mg/kg)" },
      { parameter: "Copper (Cu)", result: "ND (DL: 0.05 mg/kg)" },
      { parameter: "Tin (Sn)", result: "ND (DL: 0.05 mg/kg)" },
      { parameter: "Cadmium (Cd)", result: "ND (DL: 0.05 mg/kg)" },
      { parameter: "Mercury (Hg)", result: "ND (DL: 0.05 mg/kg)" },
      { parameter: "Arsenic (As)", result: "ND (DL: 0.05 mg/kg)" },
      { parameter: "Methyl Mercury (as Hg)", result: "ND (DL: 0.05 mg/kg)" },
    ],
    microbiologyPanel: [
      { parameter: "Salmonella sp.", method: "IS 5887 Part 3", result: "Absent / 25 g" },
      { parameter: "Escherichia coli", method: "IS 5887 Part 1", result: "Absent / g" },
      { parameter: "Staphylococcus aureus", method: "IS 5887 Part 2", result: "Absent / g" },
      { parameter: "Listeria monocytogenes", method: "IS 14988 Part 1", result: "Absent / 25 g" },
      { parameter: "Vibrio cholerae", method: "IS 5887 Part 5", result: "Absent / 25 g" },
    ],
    labRemark:
      "Heavy metals panel and microbiological safety tested independently by Chennai Mettex Lab Private Limited (Page 2 of the August 2025 report).",
    labRemarkRef: "Chennai Mettex Lab • T.C No: CML/25-26/T046030 • Date: 04.08.2025",
    batchReports: [
      {
        batchCode: "14J226P",
        printedCode: "14 J2 26P",
        date: "June 2026",
        dop: "14 June 2026",
        type: "In-House COA",
        labName: "SSS Industries",
        pdfUrl: "/reports/powder-coa-jun-2026-14j226p.pdf",
        highlights: "Total Fat 19% • ALA 10.50% • Peroxide Value 1.1 meq/kg • Pathogens Absent",
      },
      {
        batchCode: "27J326P",
        date: "January 2026",
        dop: "27 January 2026",
        type: "In-House COA",
        labName: "SSS Industries",
        pdfUrl: "/reports/powder-coa-jan-2026-27j326p.pdf",
        highlights: "Total Fat 19% • ALA 10.50% • Peroxide Value 0.9 meq/kg • Pathogens Absent",
      },
      {
        batchCode: "27J125P",
        printedCode: "27 J1 25P",
        date: "August 2025",
        dop: "27 June 2025",
        type: "NABL Lab Report",
        labName: "Chennai Mettex Lab Pvt. Ltd.",
        referenceNo: "CML/25-26/T046030 • TC Date: 04.08.2025",
        pdfUrl: "/reports/mettex-nabl-aug-2025.pdf",
        highlights: "All 7 Heavy Metals ND (DL: 0.05 mg/kg) • All 5 Tested Pathogens Absent",
      },
    ],
    dosage: "Start with a small daily amount and gradually increase as needed, not exceeding 15.0 g per day.",
    servingIdeas:
      "Stir into smoothies, cold milkshakes, curd, or buttermilk, or sprinkle over cooled oats and breakfast bowls. Sparingly soluble in normal water.",
    warning: "Do not heat or add to very hot dishes or boiling liquids.",
    storage: "Keep refrigerated in an air-tight pouch or container away from moisture and heat.",
    shelfLife: "Best before 12 months from Date of Packaging (DOP).",
    faqs: [
      {
        question: "How does the powder dissolve in water or drinks?",
        answer:
          "The micro-encapsulated powder is sparingly soluble in normal water and blends best when stirred into smoothies, cold milkshakes, curd, buttermilk, or sprinkled over cooled breakfast bowls.",
      },
      {
        question: "Can I add it to hot tea, coffee, or cooking?",
        answer:
          "No. Please do not heat the powder or add it to very hot dishes or boiling liquids, as high heat degrades Omega-3 (ALA).",
      },
      {
        question: "How much should I take daily when starting out?",
        answer:
          "Start with a small daily amount and gradually increase to suit your routine, without exceeding 15.0 g per day.",
      },
      {
        question: "What is the difference between the Oil and Powder?",
        answer:
          "Both start from the same 3-NO physically refined flaxseed oil. The Oil delivers ~55% ALA for direct spooning or drizzling; the Powder (~10.5% ALA) offers a mess-free, zero-oily-texture format ideal for mixing into cold drinks, curd, and smoothies.",
      },
    ],
    seoTitle: "Aamruth Virgin Omega 3 Powder — Micro-Encapsulated Flaxseed ALA | SSS Industries",
    seoDescription:
      "Easy-mix, micro-encapsulated plant Omega-3 (ALA) powder with zero oily texture, zero heavy metals detected, and NABL-verified microbiological safety. 200 GM Pouch ₹350.",
  },
};
