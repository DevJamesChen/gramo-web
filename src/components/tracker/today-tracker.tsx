"use client";

import { useMemo, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import {
  MEALS,
  foods,
  foodById,
  goals,
  seedEntries,
  macrosForEntry,
  sumMacros,
  parseMeal,
  type Entry,
  type MealKey,
} from "@/lib/tracker-data";
import { Emoji } from "@/components/emoji";
import { ProteinRing } from "@/components/tracker/protein-ring";
import { NutrientBars } from "@/components/tracker/nutrient-bars";
import { AICoach } from "@/components/tracker/ai-coach";
import { PhotoScan } from "@/components/tracker/photo-scan";

const MEAL_EMOJI: Record<MealKey, string> = {
  breakfast: "🌅",
  lunch: "☀️",
  dinner: "🌙",
  snack: "🍪",
};

const POPULAR = [
  "chicken-breast",
  "whey",
  "eggs",
  "greek-yogurt",
  "salmon",
  "cottage-cheese",
  "tuna",
  "turkey-deli",
];

const SEED_IDS = new Set(seedEntries.map((e) => e.id));

export function TodayTracker() {
  const [entries, setEntries] = useState<Entry[]>(seedEntries);
  const [target, setTarget] = useState<MealKey>("dinner");
  const [removing, setRemoving] = useState<Set<string>>(() => new Set());
  const [justAdded, setJustAdded] = useState<string | null>(null);

  const [mode, setMode] = useState<"search" | "ai" | "photo">("search");
  const [query, setQuery] = useState("");
  const [aiText, setAiText] = useState("");
  const [aiThinking, setAiThinking] = useState(false);
  const [aiMatches, setAiMatches] = useState<string[] | null>(null);

  const idRef = useRef(0);
  const addedTimer = useRef<number | undefined>(undefined);
  const aiTimer = useRef<number | undefined>(undefined);

  const counted = useMemo(
    () => entries.filter((e) => !removing.has(e.id)),
    [entries, removing],
  );
  const totals = useMemo(() => sumMacros(counted), [counted]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return POPULAR.map((id) => foodById.get(id)!).filter(Boolean);
    return foods
      .filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.brand.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [query]);

  function addFood(foodId: string) {
    setEntries((prev) => {
      const existing = prev.find(
        (e) => e.foodId === foodId && e.meal === target,
      );
      if (existing) {
        return prev.map((e) =>
          e.id === existing.id ? { ...e, servings: e.servings + 1 } : e,
        );
      }
      idRef.current += 1;
      return [...prev, { id: `new-${idRef.current}`, foodId, meal: target, servings: 1 }];
    });
    setJustAdded(foodId);
    if (addedTimer.current) clearTimeout(addedTimer.current);
    addedTimer.current = window.setTimeout(() => setJustAdded(null), 850);
  }

  function removeEntry(id: string) {
    setRemoving((prev) => new Set(prev).add(id));
    window.setTimeout(() => {
      setEntries((prev) => prev.filter((e) => e.id !== id));
      setRemoving((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 220);
  }

  function runAI() {
    if (!aiText.trim()) return;
    setAiThinking(true);
    setAiMatches(null);
    if (aiTimer.current) clearTimeout(aiTimer.current);
    aiTimer.current = window.setTimeout(() => {
      setAiMatches(parseMeal(aiText));
      setAiThinking(false);
    }, 750);
  }

  const targetIdx = MEALS.findIndex((m) => m.key === target);
  const modeIdx = mode === "search" ? 0 : mode === "ai" ? 1 : 2;

  return (
    <div className="flex flex-col gap-7">
      {/* summary: protein ring + supporting macros */}
      <div className="animate-rise rounded-3xl border border-border bg-card p-6 sm:p-8">
        <div className="grid items-center gap-8 sm:grid-cols-[auto_1fr] sm:gap-12">
          <div className="mx-auto">
            <ProteinRing value={totals.protein} goal={goals.protein} />
          </div>
          <NutrientBars consumed={totals} goals={goals} />
        </div>
      </div>

      {/* AI coach */}
      <div className="animate-rise" style={{ animationDelay: "60ms" }}>
        <AICoach
          consumedProtein={totals.protein}
          goalProtein={goals.protein}
          onAdd={(ids) => ids.forEach(addFood)}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_minmax(330px,0.85fr)]">
        {/* diary */}
        <div className="animate-rise" style={{ animationDelay: "120ms" }}>
          <h2 className="mb-3 px-1 text-sm font-semibold text-foreground">
            Today&apos;s diary
          </h2>
          <div className="overflow-hidden rounded-3xl border border-border bg-card">
            {MEALS.map((meal, idx) => {
              const mealEmoji = MEAL_EMOJI[meal.key];
              const mealEntries = entries.filter((e) => e.meal === meal.key);
              const mealTotals = sumMacros(
                mealEntries.filter((e) => !removing.has(e.id)),
              );
              const hasVisible = mealEntries.some((e) => !removing.has(e.id));
              return (
                <div key={meal.key} className={idx > 0 ? "border-t border-border" : ""}>
                  <div className="flex items-center justify-between px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <Emoji symbol={mealEmoji} className="text-sm" />
                      <span className="text-sm font-semibold text-foreground">
                        {meal.label}
                      </span>
                    </div>
                    {hasVisible ? (
                      <span className="text-xs tabular-nums text-muted-foreground">
                        <span className="text-foreground">
                          {Math.round(mealTotals.protein)}g
                        </span>{" "}
                        · {Math.round(mealTotals.calories)} kcal
                      </span>
                    ) : null}
                  </div>

                  {mealEntries.length === 0 ? (
                    <button
                      type="button"
                      onClick={() => setTarget(meal.key)}
                      className="flex w-full items-center gap-2 border-t border-border/60 px-5 py-3 text-left text-sm text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
                    >
                      <Emoji symbol="➕" className="text-xs" />
                      Add to {meal.label.toLowerCase()}
                    </button>
                  ) : (
                    <ul className="divide-y divide-border border-t border-border/60">
                      {mealEntries.map((entry) => {
                        const food = foodById.get(entry.foodId)!;
                        const m = macrosForEntry(entry);
                        const isRemoving = removing.has(entry.id);
                        const isNew = !SEED_IDS.has(entry.id);
                        return (
                          <li
                            key={entry.id}
                            className={cn(
                              "transition-all duration-200 ease-out",
                              isRemoving && "-translate-x-3 opacity-0",
                            )}
                          >
                            <div
                              className={cn(
                                "group flex items-center justify-between gap-3 px-5 py-3",
                                isNew && "animate-entry",
                              )}
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                                  <span className="truncate">{food.name}</span>
                                  {entry.servings > 1 ? (
                                    <span className="shrink-0 rounded bg-muted px-1.5 text-xs tabular-nums text-muted-foreground">
                                      x{entry.servings}
                                    </span>
                                  ) : null}
                                </div>
                                <div className="truncate text-xs text-muted-foreground">
                                  {food.serving}
                                </div>
                              </div>
                              <div className="flex shrink-0 items-center gap-3">
                                <div className="text-right">
                                  <div className="text-sm font-medium tabular-nums text-foreground">
                                    {Math.round(m.protein)}g
                                  </div>
                                  <div className="text-xs tabular-nums text-muted-foreground">
                                    {Math.round(m.calories)} kcal
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeEntry(entry.id)}
                                  aria-label={`Remove ${food.name}`}
                                  className="flex size-7 items-center justify-center rounded-md text-muted-foreground opacity-0 transition-all hover:bg-muted hover:text-foreground focus-visible:opacity-100 active:scale-90 group-hover:opacity-100"
                                >
                                  <Emoji symbol="✕" className="text-sm" />
                                </button>
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* add food */}
        <div
          className="animate-rise lg:sticky lg:top-6 lg:self-start"
          style={{ animationDelay: "180ms" }}
        >
          <h2 className="mb-3 px-1 text-sm font-semibold text-foreground">
            Add food
          </h2>
          <div className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-5">
            {/* mode toggle */}
            <div className="relative flex items-center rounded-xl bg-muted p-1">
              <span
                aria-hidden="true"
                className="absolute top-1 bottom-1 rounded-lg bg-card shadow-sm ring-1 ring-foreground/10 transition-transform duration-300 ease-out motion-reduce:transition-none"
                style={{
                  left: 4,
                  width: "calc((100% - 8px) / 3)",
                  transform: `translateX(${modeIdx * 100}%)`,
                }}
              />
              {[
                { key: "search" as const, emoji: "🔍", label: "Search" },
                { key: "ai" as const, emoji: "✨", label: "Describe" },
                { key: "photo" as const, emoji: "📷", label: "Photo" },
              ].map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setMode(m.key)}
                  className={cn(
                    "relative z-10 flex flex-1 items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-semibold transition-colors",
                    mode === m.key ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  <Emoji symbol={m.emoji} className="text-xs" />
                  {m.label}
                </button>
              ))}
            </div>

            {/* shared meal target */}
            <div>
              <p className="mb-1.5 px-0.5 text-xs font-medium text-muted-foreground">
                Add to
              </p>
              <div className="relative flex items-center rounded-lg bg-muted p-1">
                <span
                  aria-hidden="true"
                  className="absolute top-1 bottom-1 rounded-md bg-card shadow-sm ring-1 ring-foreground/10 transition-transform duration-300 ease-out motion-reduce:transition-none"
                  style={{
                    left: 4,
                    width: `calc((100% - 8px) / ${MEALS.length})`,
                    transform: `translateX(${targetIdx * 100}%)`,
                  }}
                />
                {MEALS.map((meal) => (
                  <button
                    key={meal.key}
                    type="button"
                    onClick={() => setTarget(meal.key)}
                    className={cn(
                      "relative z-10 flex-1 rounded-md px-2 py-1.5 text-xs font-medium transition-colors",
                      target === meal.key
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {meal.label}
                  </button>
                ))}
              </div>
            </div>

            {mode === "search" ? (
              <>
                <div className="relative">
                  <Emoji symbol="🔍" className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-sm" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search chicken, yogurt, oats..."
                    className="h-11 w-full rounded-full border border-input bg-background pr-4 pl-10 text-sm shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:ring-1 focus-visible:ring-foreground"
                  />
                </div>
                <FoodResults
                  label={query.trim() ? "Results" : "Popular"}
                  query={query.trim()}
                  foodIds={results.map((f) => f.id)}
                  justAdded={justAdded}
                  onAdd={addFood}
                />
              </>
            ) : mode === "ai" ? (
              <div className="flex flex-col gap-3">
                <textarea
                  value={aiText}
                  onChange={(e) => setAiText(e.target.value)}
                  rows={2}
                  placeholder="Tell Gramo what you ate, like 'grilled chicken with rice and broccoli'"
                  className="w-full resize-none rounded-xl border border-input bg-background px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:ring-1 focus-visible:ring-foreground"
                />
                <button
                  type="button"
                  onClick={runAI}
                  disabled={aiThinking || !aiText.trim()}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition hover:brightness-95 active:scale-[0.98] disabled:opacity-50"
                >
                  {aiThinking ? (
                    <>
                      <Emoji symbol="⏳" className="animate-spin text-sm" />
                      Reading your meal
                    </>
                  ) : (
                    <>
                      <Emoji symbol="✨" className="text-sm" />
                      Log with AI
                    </>
                  )}
                </button>

                {aiMatches !== null && !aiThinking ? (
                  aiMatches.length > 0 ? (
                    <div className="animate-entry flex flex-col gap-1">
                      <div className="flex items-center justify-between px-0.5 pb-1">
                        <span className="text-xs font-medium text-muted-foreground">
                          Gramo found {aiMatches.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => aiMatches.forEach(addFood)}
                          className="text-xs font-semibold text-brand-strong hover:underline"
                        >
                          Add all
                        </button>
                      </div>
                      <FoodResults
                        foodIds={aiMatches}
                        justAdded={justAdded}
                        onAdd={addFood}
                      />
                    </div>
                  ) : (
                    <p className="px-1 py-3 text-center text-sm text-muted-foreground">
                      Could not pick that out. Try the search instead.
                    </p>
                  )
                ) : null}
              </div>
            ) : (
              <PhotoScan
                mealLabel={MEALS[targetIdx].label}
                onLog={(ids) => ids.forEach(addFood)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FoodResults({
  label,
  query,
  foodIds,
  justAdded,
  onAdd,
}: {
  label?: string;
  query?: string;
  foodIds: string[];
  justAdded: string | null;
  onAdd: (foodId: string) => void;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      {label ? (
        <div className="px-0.5 pb-1 text-xs font-medium text-muted-foreground">
          {label}
        </div>
      ) : null}
      {foodIds.length === 0 && query ? (
        <p className="px-1 py-6 text-center text-sm text-muted-foreground">
          No foods match &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <ul className="flex flex-col">
          {foodIds.map((id) => {
            const food = foodById.get(id)!;
            const added = justAdded === id;
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => onAdd(id)}
                  className="group flex w-full items-center justify-between gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-muted active:scale-[0.99]"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-foreground">
                      {food.name}
                    </div>
                    <div className="truncate text-xs text-muted-foreground">
                      {food.serving}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2.5">
                    <span className="text-sm font-medium tabular-nums text-foreground">
                      {food.protein}g
                    </span>
                    <span
                      className={cn(
                        "flex size-6 items-center justify-center rounded-md border transition-colors",
                        added
                          ? "animate-pop border-brand bg-brand text-brand-foreground"
                          : "border-border bg-background text-muted-foreground group-hover:border-brand group-hover:bg-brand group-hover:text-brand-foreground",
                      )}
                    >
                      {added ? (
                        <Emoji symbol="✅" className="text-xs" />
                      ) : (
                        <Emoji symbol="➕" className="text-xs" />
                      )}
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
