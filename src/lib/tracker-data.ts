export type MealKey = "breakfast" | "lunch" | "dinner" | "snack";

export type Food = {
  id: string;
  name: string;
  brand: string;
  serving: string;
  protein: number;
  carbs: number;
  fat: number;
  calories: number;
};

export type Entry = {
  id: string;
  foodId: string;
  meal: MealKey;
  servings: number;
};

export type Macros = {
  protein: number;
  carbs: number;
  fat: number;
  calories: number;
};

export const MEALS: { key: MealKey; label: string }[] = [
  { key: "breakfast", label: "Breakfast" },
  { key: "lunch", label: "Lunch" },
  { key: "dinner", label: "Dinner" },
  { key: "snack", label: "Snacks" },
];

export const profile = {
  name: "Maya Okafor",
  email: "maya@gramo.app",
  initials: "MO",
  plan: "Pro",
};

/** Daily targets. Protein is the headline metric Gramo optimizes for. */
export const goals: Macros = {
  protein: 150,
  carbs: 215,
  fat: 72,
  calories: 2200,
};

/** A small but realistic food database to power search and quick add. */
export const foods: Food[] = [
  { id: "greek-yogurt", name: "Greek yogurt, plain 2%", brand: "Fage", serving: "1 container (170g)", protein: 17, carbs: 6, fat: 4, calories: 128 },
  { id: "granola", name: "Granola, honey oat", brand: "Bob's Red Mill", serving: "1/2 cup (50g)", protein: 5, carbs: 36, fat: 8, calories: 236 },
  { id: "blueberries", name: "Blueberries", brand: "Fresh", serving: "1 cup (148g)", protein: 1, carbs: 21, fat: 0, calories: 85 },
  { id: "banana", name: "Banana", brand: "Fresh", serving: "1 medium", protein: 1, carbs: 27, fat: 0, calories: 112 },
  { id: "eggs", name: "Eggs, whole", brand: "Fresh", serving: "2 large", protein: 12, carbs: 1, fat: 10, calories: 142 },
  { id: "oatmeal", name: "Oatmeal, cooked", brand: "Quaker", serving: "1 cup (240g)", protein: 6, carbs: 27, fat: 3, calories: 158 },
  { id: "chicken-breast", name: "Chicken breast, grilled", brand: "Fresh", serving: "4 oz (113g)", protein: 35, carbs: 0, fat: 4, calories: 176 },
  { id: "white-rice", name: "White rice, cooked", brand: "Fresh", serving: "1 cup (158g)", protein: 4, carbs: 45, fat: 0, calories: 196 },
  { id: "brown-rice", name: "Brown rice, cooked", brand: "Fresh", serving: "1 cup (195g)", protein: 5, carbs: 45, fat: 2, calories: 215 },
  { id: "broccoli", name: "Broccoli, steamed", brand: "Fresh", serving: "1 cup (156g)", protein: 4, carbs: 11, fat: 0, calories: 55 },
  { id: "salmon", name: "Salmon, baked", brand: "Fresh", serving: "5 oz (140g)", protein: 34, carbs: 0, fat: 15, calories: 271 },
  { id: "sirloin", name: "Sirloin steak, lean", brand: "Fresh", serving: "6 oz (170g)", protein: 46, carbs: 0, fat: 16, calories: 330 },
  { id: "tuna", name: "Tuna, canned in water", brand: "StarKist", serving: "1 can (142g)", protein: 27, carbs: 0, fat: 1, calories: 110 },
  { id: "turkey-deli", name: "Turkey breast, sliced", brand: "Boar's Head", serving: "3 oz (85g)", protein: 18, carbs: 2, fat: 1, calories: 90 },
  { id: "tofu", name: "Tofu, firm", brand: "Nasoya", serving: "1/2 cup (124g)", protein: 10, carbs: 3, fat: 6, calories: 110 },
  { id: "black-beans", name: "Black beans", brand: "Goya", serving: "1/2 cup (86g)", protein: 8, carbs: 20, fat: 0, calories: 114 },
  { id: "quinoa", name: "Quinoa, cooked", brand: "Fresh", serving: "1 cup (185g)", protein: 8, carbs: 39, fat: 4, calories: 222 },
  { id: "sweet-potato", name: "Sweet potato, baked", brand: "Fresh", serving: "1 medium (130g)", protein: 2, carbs: 26, fat: 0, calories: 112 },
  { id: "cottage-cheese", name: "Cottage cheese, low-fat", brand: "Good Culture", serving: "1/2 cup (113g)", protein: 12, carbs: 5, fat: 2, calories: 90 },
  { id: "whey", name: "Whey protein shake", brand: "Optimum Nutrition", serving: "1 scoop (32g)", protein: 24, carbs: 3, fat: 1, calories: 120 },
  { id: "peanut-butter", name: "Peanut butter", brand: "Jif", serving: "2 tbsp (32g)", protein: 7, carbs: 7, fat: 16, calories: 190 },
  { id: "almonds", name: "Almonds, raw", brand: "Fresh", serving: "1 oz (28g)", protein: 6, carbs: 6, fat: 14, calories: 170 },
  { id: "avocado", name: "Avocado", brand: "Fresh", serving: "1/2 fruit", protein: 1, carbs: 6, fat: 10, calories: 120 },
  { id: "olive-oil", name: "Olive oil, extra virgin", brand: "California Olive Ranch", serving: "1 tbsp", protein: 0, carbs: 0, fat: 14, calories: 126 },
  { id: "apple", name: "Apple", brand: "Fresh", serving: "1 medium", protein: 0, carbs: 25, fat: 0, calories: 95 },
  { id: "mixed-greens", name: "Mixed greens salad", brand: "Fresh", serving: "2 cups", protein: 2, carbs: 4, fat: 0, calories: 20 },
];

export const foodById = new Map(foods.map((f) => [f.id, f]));

/** A realistic mid-day starting point: dinner is still unlogged. */
export const seedEntries: Entry[] = [
  { id: "e1", foodId: "greek-yogurt", meal: "breakfast", servings: 1 },
  { id: "e2", foodId: "granola", meal: "breakfast", servings: 1 },
  { id: "e3", foodId: "blueberries", meal: "breakfast", servings: 1 },
  { id: "e4", foodId: "chicken-breast", meal: "lunch", servings: 1 },
  { id: "e5", foodId: "white-rice", meal: "lunch", servings: 1 },
  { id: "e6", foodId: "broccoli", meal: "lunch", servings: 1 },
  { id: "e7", foodId: "whey", meal: "snack", servings: 1 },
  { id: "e8", foodId: "almonds", meal: "snack", servings: 1 },
];

export function macrosForEntry(entry: Entry): Macros {
  const food = foodById.get(entry.foodId);
  if (!food) return { protein: 0, carbs: 0, fat: 0, calories: 0 };
  const s = entry.servings;
  return {
    protein: food.protein * s,
    carbs: food.carbs * s,
    fat: food.fat * s,
    calories: food.calories * s,
  };
}

export function sumMacros(entries: Entry[]): Macros {
  return entries.reduce<Macros>(
    (acc, entry) => {
      const m = macrosForEntry(entry);
      acc.protein += m.protein;
      acc.carbs += m.carbs;
      acc.fat += m.fat;
      acc.calories += m.calories;
      return acc;
    },
    { protein: 0, carbs: 0, fat: 0, calories: 0 },
  );
}

/* ----------------------------- AI features ----------------------------- */

const STOP_WORDS = new Set([
  "with", "and", "the", "some", "had", "ate", "for", "two", "three", "four",
  "bowl", "cup", "glass", "plate", "plus", "then", "from", "this", "that",
  "today", "morning", "lunch", "dinner", "snack", "breakfast",
]);

// natural-language terms mapped to database ids, so "oats" finds Oatmeal
const SYNONYMS: Record<string, string> = {
  oats: "oatmeal",
  oatmeal: "oatmeal",
  shake: "whey",
  protein: "whey",
  whey: "whey",
  yogurt: "greek-yogurt",
  greek: "greek-yogurt",
  egg: "eggs",
  eggs: "eggs",
  rice: "white-rice",
  chicken: "chicken-breast",
  salmon: "salmon",
  tuna: "tuna",
  steak: "sirloin",
  beef: "sirloin",
  sirloin: "sirloin",
  turkey: "turkey-deli",
  tofu: "tofu",
  beans: "black-beans",
  quinoa: "quinoa",
  potato: "sweet-potato",
  cottage: "cottage-cheese",
  peanut: "peanut-butter",
  almond: "almonds",
  almonds: "almonds",
  avocado: "avocado",
  banana: "banana",
  apple: "apple",
  blueberries: "blueberries",
  berries: "blueberries",
  broccoli: "broccoli",
  granola: "granola",
  salad: "mixed-greens",
  greens: "mixed-greens",
  oil: "olive-oil",
};

/** Extracts food ids from a free-text meal description. Feels like an AI parse. */
export function parseMeal(text: string): string[] {
  const tokens = text
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter((t) => t.length >= 3 && !STOP_WORDS.has(t));
  const ids = new Set<string>();
  for (const token of tokens) {
    const synonym = SYNONYMS[token];
    if (synonym && foodById.has(synonym)) {
      ids.add(synonym);
      continue;
    }
    const match = foods.find((f) =>
      f.name.toLowerCase().split(/[^a-z]+/).includes(token),
    );
    if (match) ids.add(match.id);
  }
  return [...ids].slice(0, 6);
}

export type Combo = {
  id: string;
  label: string;
  foodIds: string[];
  protein: number;
};

export type Recognition = {
  name: string;
  confidence: number;
  foodIds: string[];
  protein: number;
  carbs: number;
  fat: number;
  calories: number;
};

// dishes Gramo Vision can "see" in a photo, each mapped to database foods
const RECOGNIZED_DISHES: { name: string; confidence: number; foodIds: string[] }[] = [
  { name: "Grilled chicken & rice bowl", confidence: 94, foodIds: ["chicken-breast", "white-rice", "broccoli"] },
  { name: "Salmon & quinoa plate", confidence: 91, foodIds: ["salmon", "quinoa", "mixed-greens"] },
  { name: "Greek yogurt & granola bowl", confidence: 96, foodIds: ["greek-yogurt", "granola", "blueberries"] },
  { name: "Steak & sweet potato", confidence: 88, foodIds: ["sirloin", "sweet-potato", "broccoli"] },
  { name: "Tofu veggie stir-fry", confidence: 86, foodIds: ["tofu", "brown-rice", "broccoli"] },
  { name: "Eggs & avocado", confidence: 93, foodIds: ["eggs", "avocado"] },
  { name: "Tuna salad", confidence: 90, foodIds: ["tuna", "mixed-greens", "olive-oil"] },
  { name: "Protein shake & banana", confidence: 95, foodIds: ["whey", "banana", "peanut-butter"] },
];

/** Estimates a meal from a photo. Deterministic per image via a numeric seed. */
export function recognizePhoto(seed: number): Recognition {
  const dish = RECOGNIZED_DISHES[Math.abs(seed) % RECOGNIZED_DISHES.length];
  const items = dish.foodIds.map((id) => foodById.get(id)!).filter(Boolean);
  return {
    name: dish.name,
    confidence: dish.confidence,
    foodIds: dish.foodIds,
    protein: items.reduce((s, f) => s + f.protein, 0),
    carbs: items.reduce((s, f) => s + f.carbs, 0),
    fat: items.reduce((s, f) => s + f.fat, 0),
    calories: items.reduce((s, f) => s + f.calories, 0),
  };
}

/** Coach picks a few high-protein combos that best close the remaining gap. */
export function proteinCombos(gap: number): Combo[] {
  if (gap <= 4) return [];
  const candidates: string[][] = [
    ["whey"],
    ["chicken-breast"],
    ["greek-yogurt", "cottage-cheese"],
    ["tuna", "eggs"],
    ["salmon"],
    ["whey", "banana"],
    ["sirloin"],
  ];
  return candidates
    .map((foodIds) => {
      const items = foodIds.map((id) => foodById.get(id)!).filter(Boolean);
      const protein = items.reduce((s, f) => s + f.protein, 0);
      return {
        id: foodIds.join("+"),
        label: items.map((f) => f.name.split(",")[0]).join(" + "),
        foodIds,
        protein,
      };
    })
    .sort((a, b) => Math.abs(a.protein - gap) - Math.abs(b.protein - gap))
    .slice(0, 3);
}
