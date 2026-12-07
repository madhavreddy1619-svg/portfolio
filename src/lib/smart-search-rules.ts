/**
 * TypeScript port of the deterministic rules layer from smart-search@feature/multi-llm:
 *   backend/app/services/{query_parser, goal_patterns, brand_patterns, product_patterns,
 *                         shopper_detector, business_detector, search_query_generator}.py
 *   backend/app/services/intent_classifier.py :: classify_with_rules
 * It runs in the browser so the demo works without a backend. It does not call any LLM.
 */

export type Intent = "occasion_goal" | "brand_lookup" | "keyword_product" | "zero_result_rescue";

export type RulesResult = {
  intent: Intent;
  goal: string | null;
  cleaned_query: string;
  group_size: number | null;
  shopper_type: string;
  business_purchase: boolean;
  categories: string[];
  page_type: "guided_results" | "standard_search";
  source: "rules";
};

const TYPO_CORRECTIONS: Record<string, string> = {
  suppiles: "supplies",
  ppl: "people",
  claasroom: "classroom",
  monitr: "monitor",
  hhp: "hp",
};

const FILLER_PHRASES = ["i need", "help me", "please", "can you"];

export const GOAL_PATTERNS: { goal: string; keywords: string[]; categories: string[] }[] = [
  { goal: "home office", keywords: ["home office", "work from home", "wfh", "office at home"], categories: ["Desks", "Seating", "Monitors", "Tech Accessories", "Lighting", "Storage"] },
  { goal: "party", keywords: ["party", "celebration", "event"], categories: ["Plates & Cups", "Napkins", "Decorations", "Beverages", "Serving Supplies"] },
  { goal: "new hire desk setup", keywords: ["new hire", "employee setup", "desk setup"], categories: ["Desks", "Seating", "Monitors & Docks", "Desk Supplies", "Tech", "Storage"] },
  { goal: "break room", keywords: ["break room", "stock the break room", "office snacks"], categories: ["Coffee & Tea", "Snacks", "Plates & Cups", "Cleaning Supplies", "Appliances"] },
  { goal: "classroom setup", keywords: ["set up classroom", "setup classroom", "classroom for", "classroom setup"], categories: ["Writing Supplies", "Notebooks", "Classroom Decor", "Storage", "Art Supplies"] },
  { goal: "back to school", keywords: ["back to school", "school supplies"], categories: ["Notebooks", "Writing Supplies", "Backpacks", "Folders", "Calculators"] },
  { goal: "conference room setup", keywords: ["conference room", "meeting room"], categories: ["Conference Tables", "Chairs", "Whiteboard", "Projector", "Water & Beverages"] },
  { goal: "tax forms organization", keywords: ["organize my tax forms", "help me organize my tax forms", "organize tax forms", "tax forms organization"], categories: ["Filing & Storage", "Document Organizers", "Labels", "File Cabinets", "Binders"] },
  { goal: "coffee setup for the office", keywords: ["coffee setup for the office", "office coffee setup", "coffee setup"], categories: ["Coffee & Tea", "Appliances", "Plates & Cups", "Cleaning Supplies"] },
];

const BRANDS = ["keurig", "dell", "hp", "logitech", "canon", "epson"];
const DIRECT_PRODUCT_KEYWORDS = ["chair", "desk", "coffee", "tax forms", "notebook", "printer", "paper", "ergonomic chair"];

export const SEARCH_QUERY_MAP: Record<string, string> = {
  Desks: "standing office desks ergonomic",
  Seating: "ergonomic office chairs",
  Monitors: "computer monitors office",
  Lighting: "desk lamps led",
  Storage: "office storage cabinet",
  "Plates & Cups": "disposable plates cups party supplies",
  Napkins: "party napkins",
  Decorations: "party decorations balloons",
  Beverages: "water soda juice",
  "Serving Supplies": "serving trays utensils",
  "Coffee & Tea": "keurig coffee tea",
  Snacks: "office snack box",
  "Cleaning Supplies": "cleaning wipes sanitizer",
  Appliances: "mini refrigerator microwave",
  "Conference Tables": "conference meeting tables",
  Chairs: "conference chairs",
  Whiteboard: "magnetic whiteboard",
  Projector: "office projector",
  "Water & Beverages": "water bottles coffee",
};

export const searchQueryFor = (category: string) => SEARCH_QUERY_MAP[category] ?? category.toLowerCase();

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function cleanQuery(query: string): string {
  let cleaned = query.toLowerCase().trim();
  for (const [wrong, right] of Object.entries(TYPO_CORRECTIONS)) {
    cleaned = cleaned.replace(new RegExp(`\\b${wrong}\\b`, "g"), right);
  }
  for (const phrase of FILLER_PHRASES) {
    cleaned = cleaned.replace(new RegExp(`\\b${phrase}\\b`, "g"), "").trim();
  }
  return cleaned.replace(/\s+/g, " ");
}

export function extractGroupSize(query: string): number | null {
  const m = query.match(/\b(\d+)\b/);
  if (!m) return null;
  const n = parseInt(m[1], 10);
  return n || null;
}

function detectShopperType(q: string, goal: string | null): string {
  if (q.includes("classroom") || q.includes("students") || q.includes("school")) return "teacher_or_parent";
  if (q.includes("new hire") || q.includes("break room") || q.includes("conference room")) return "office_manager";
  if (q.includes("home office") || q.includes("work from home") || q.includes("wfh")) return "remote_worker";
  if (q.includes("party") || q.includes("event")) return "general_consumer";
  if (goal && ["new hire desk setup", "break room", "conference room setup"].includes(goal)) return "office_manager";
  return "unknown";
}

function detectBusinessPurchase(q: string, shopper: string): boolean {
  if (["office_manager", "teacher_or_parent"].includes(shopper)) return true;
  return ["office", "new hire", "break room", "conference room", "employees", "team", "bulk"].some((k) => q.includes(k));
}

export function classifyWithRules(query: string): RulesResult {
  const cleaned = cleanQuery(query);
  const group = extractGroupSize(cleaned);
  const base = (intent: Intent, goal: string | null, categories: string[]): RulesResult => {
    const shopper = detectShopperType(cleaned, goal);
    return {
      intent,
      goal,
      cleaned_query: cleaned,
      group_size: group,
      shopper_type: shopper,
      business_purchase: detectBusinessPurchase(cleaned, shopper),
      categories,
      page_type: intent === "occasion_goal" ? "guided_results" : "standard_search",
      source: "rules",
    };
  };

  for (const g of GOAL_PATTERNS) {
    if (g.keywords.some((k) => cleaned.includes(k))) return base("occasion_goal", g.goal, g.categories);
  }
  for (const b of BRANDS) {
    if (new RegExp(`\\b${esc(b)}\\b`).test(cleaned)) return base("brand_lookup", null, []);
  }
  if (DIRECT_PRODUCT_KEYWORDS.includes(cleaned)) return base("keyword_product", null, []);
  return base("zero_result_rescue", null, []);
}

export const categoriesForGoal = (goal: string | null) => GOAL_PATTERNS.find((g) => g.goal === goal)?.categories ?? [];
