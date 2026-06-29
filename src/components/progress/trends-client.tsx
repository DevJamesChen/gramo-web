"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";
import { Emoji } from "@/components/emoji";
import { plan, rangeStats } from "@/lib/progress-data";
import { ProteinChart } from "@/components/progress/protein-chart";

const RANGES = [7, 14, 30];

export function TrendsClient() {
  const [range, setRange] = useState(7);
  const stats = rangeStats(range);
  const rangeIdx = RANGES.indexOf(range);
  const onTrack = stats.adherence >= 70;

  const statCards = [
    {
      emoji: "🎯",
      label: "Days on goal",
      value: `${stats.hit} / ${stats.total}`,
      sub: `${stats.adherence}% of days`,
    },
    { emoji: "💪", label: "Avg protein", value: `${stats.avgProtein}g`, sub: "per day" },
    { emoji: "🏅", label: "Best day", value: `${stats.best}g`, sub: "protein logged" },
    {
      emoji: "🔥",
      label: "Current streak",
      value: `${stats.streak} days`,
      sub: "goal hit in a row",
    },
  ];

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <div className="animate-rise flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Trends
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Your protein intake against your {plan.name} plan.
          </p>
        </div>

        <div className="relative flex items-center rounded-lg bg-muted p-1">
          <span
            aria-hidden="true"
            className="absolute top-1 bottom-1 rounded-md bg-card shadow-sm ring-1 ring-foreground/10 transition-transform duration-300 ease-out motion-reduce:transition-none"
            style={{
              left: 4,
              width: `calc((100% - 8px) / ${RANGES.length})`,
              transform: `translateX(${rangeIdx * 100}%)`,
            }}
          />
          {RANGES.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={cn(
                "relative z-10 flex-1 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors",
                range === r ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {r} days
            </button>
          ))}
        </div>
      </div>

      {/* chart */}
      <div
        className="animate-rise rounded-3xl border border-border bg-card p-5 sm:p-6"
        style={{ animationDelay: "60ms" }}
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-foreground">
            Protein intake · last {range} days
          </h2>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm bg-brand" />
              Goal hit
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm bg-foreground/15" />
              Under goal
            </span>
          </div>
        </div>
        <ProteinChart key={range} data={stats.slice} goal={plan.proteinTarget} />
      </div>

      {/* stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statCards.map((c, i) => (
          <div
            key={c.label}
            className="animate-rise rounded-2xl border border-border bg-card p-4"
            style={{ animationDelay: `${120 + i * 40}ms` }}
          >
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Emoji symbol={c.emoji} className="text-xs" />
              {c.label}
            </div>
            <div className="mt-1.5 text-xl font-bold tabular-nums text-foreground">
              {c.value}
            </div>
            <div className="text-xs text-muted-foreground">{c.sub}</div>
          </div>
        ))}
      </div>

      {/* plan */}
      <div
        className="animate-rise rounded-3xl border border-border bg-card p-5 sm:p-6"
        style={{ animationDelay: "280ms" }}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand/15">
                <Emoji symbol="🏋️" className="text-lg" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {plan.name} · {plan.focus}
                </p>
                <p className="text-xs text-muted-foreground">
                  Training {plan.trainingDays}
                </p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
              <span>
                <span className="font-semibold text-foreground">
                  {plan.proteinTarget}g
                </span>{" "}
                protein / day
              </span>
              <span>
                <span className="font-semibold text-foreground">
                  {plan.proteinPerKg}g
                </span>{" "}
                / kg bodyweight
              </span>
              <span>
                <span className="font-semibold text-foreground">
                  {plan.calorieTarget}
                </span>{" "}
                kcal / day
              </span>
            </div>
          </div>
          <div
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold",
              onTrack ? "bg-brand/15 text-brand-strong" : "bg-muted text-foreground",
            )}
          >
            <Emoji symbol={onTrack ? "✅" : "⚠️"} className="text-sm" />
            {onTrack
              ? `On track — ${stats.hit} of ${stats.total} days hit`
              : `${stats.adherence}% — keep pushing`}
          </div>
        </div>
      </div>
    </div>
  );
}
