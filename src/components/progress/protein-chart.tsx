"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";
import type { DayPoint } from "@/lib/progress-data";

export function ProteinChart({
  data,
  goal,
}: {
  data: DayPoint[];
  goal: number;
}) {
  const [hover, setHover] = useState<number | null>(null);

  const maxY =
    Math.ceil(Math.max(goal * 1.12, ...data.map((d) => d.protein)) / 25) * 25;
  const goalPct = (goal / maxY) * 100;
  const dense = data.length > 10;
  const labelEvery = Math.max(1, Math.ceil(data.length / 6));

  return (
    <div>
      <div className="relative h-60 w-full">
        {/* goal line from the plan */}
        <div
          className="pointer-events-none absolute inset-x-0 z-10"
          style={{ bottom: `${goalPct}%` }}
        >
          <div className="border-t border-dashed border-foreground/40" />
          <span className="absolute -top-2.5 right-0 rounded bg-foreground px-1.5 py-0.5 text-[10px] font-semibold text-background">
            Goal {goal}g
          </span>
        </div>

        {/* bars */}
        <div className="flex h-full items-end gap-[3px]">
          {data.map((d, idx) => {
            const h = (d.protein / maxY) * 100;
            return (
              <div
                key={d.i}
                className="group relative flex h-full flex-1 items-end"
                onMouseEnter={() => setHover(idx)}
                onMouseLeave={() => setHover(null)}
              >
                <div
                  className={cn(
                    "animate-grow w-full rounded-t-[3px] transition-[filter]",
                    d.goalHit
                      ? "bg-brand group-hover:brightness-95"
                      : "bg-foreground/15 group-hover:bg-foreground/25",
                  )}
                  style={{
                    height: `${h}%`,
                    animationDelay: `${idx * (dense ? 10 : 35)}ms`,
                  }}
                />
                {hover === idx ? (
                  <div
                    className="pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-lg bg-foreground px-2 py-1 text-[11px] text-background shadow-md"
                    style={{ bottom: `calc(${h}% + 6px)` }}
                  >
                    <div className="font-semibold">{d.protein}g protein</div>
                    <div className="text-background/70">
                      {d.dateLabel} · {d.goalHit ? "goal hit" : "under goal"}
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      {/* x-axis labels */}
      <div className="mt-2 flex gap-[3px] border-t border-border pt-2">
        {data.map((d, idx) => (
          <div
            key={d.i}
            className="relative flex-1 text-center text-[10px] text-muted-foreground"
          >
            {!dense ? (
              d.weekday[0]
            ) : idx % labelEvery === 0 ? (
              <span className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap">
                {d.dateLabel}
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
