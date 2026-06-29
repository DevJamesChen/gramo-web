"use client";

import { cn } from "@/lib/utils";
import type { Macros } from "@/lib/tracker-data";
import { useAnimatedNumber } from "@/components/tracker/use-animated-number";

type Row = {
  key: "calories" | "carbs" | "fat";
  label: string;
  unit: string;
  color: string;
};

/**
 * The supporting stats beneath protein. Protein is intentionally absent here
 * because it is the ring, so nothing is shown twice.
 */
const ROWS: Row[] = [
  { key: "calories", label: "Calories", unit: "", color: "var(--muted-foreground)" },
  { key: "carbs", label: "Carbs", unit: "g", color: "var(--chart-2)" },
  { key: "fat", label: "Fat", unit: "g", color: "var(--chart-3)" },
];

export function NutrientBars({
  consumed,
  goals,
  className,
}: {
  consumed: Macros;
  goals: Macros;
  className?: string;
}) {
  const animated = {
    calories: useAnimatedNumber(consumed.calories),
    carbs: useAnimatedNumber(consumed.carbs),
    fat: useAnimatedNumber(consumed.fat),
  };

  return (
    <div className={cn("flex flex-col gap-5", className)}>
      {ROWS.map((row) => {
        const live = animated[row.key];
        const target = goals[row.key];
        const pct = target > 0 ? Math.min((live / target) * 100, 100) : 0;
        return (
          <div key={row.key}>
            <div className="mb-2 flex items-baseline justify-between gap-2 text-sm">
              <span className="truncate font-medium text-foreground">
                {row.label}
              </span>
              <span className="shrink-0 whitespace-nowrap tabular-nums text-muted-foreground">
                <span className="text-foreground">
                  {Math.round(live).toLocaleString()}
                </span>{" "}
                / {target.toLocaleString()}
                {row.unit}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full"
                style={{ width: `${pct}%`, backgroundColor: row.color }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
