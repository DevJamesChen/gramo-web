"use client";

import { cn } from "@/lib/utils";
import { useAnimatedNumber } from "@/components/tracker/use-animated-number";

/**
 * The daily protein ring. The number and the arc are both driven by a single
 * animated value, so they fill together as you log food.
 */
export function ProteinRing({
  value,
  goal,
  size = 196,
  stroke = 12,
  className,
}: {
  value: number;
  goal: number;
  size?: number;
  stroke?: number;
  className?: string;
}) {
  const animated = useAnimatedNumber(value);
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = goal > 0 ? Math.min(animated / goal, 1) : 0;
  const offset = circumference * (1 - pct);
  const remaining = Math.max(0, Math.round(goal - animated));
  const hit = value >= goal;
  const compact = size < 160;

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--muted)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--brand)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={cn(
            "font-medium uppercase tracking-wider text-muted-foreground",
            compact ? "text-[9px]" : "text-[11px]",
          )}
        >
          Protein
        </span>
        <div
          className={cn(
            "mt-1 font-semibold leading-none tracking-tight tabular-nums text-foreground",
            compact ? "text-2xl" : "text-[2.6rem]",
          )}
        >
          {Math.round(animated)}
          <span
            className={cn(
              "ml-0.5 font-medium text-muted-foreground",
              compact ? "text-sm" : "text-xl",
            )}
          >
            g
          </span>
        </div>
        {hit ? (
          <div
            className={cn(
              "animate-pop mt-2 inline-flex items-center gap-1 rounded-full bg-brand/15 font-medium text-brand-strong",
              compact ? "px-2 py-0.5 text-[10px]" : "mt-2.5 px-2.5 py-0.5 text-xs",
            )}
          >
            Goal hit
          </div>
        ) : (
          <div
            className={cn(
              "tabular-nums text-muted-foreground",
              compact ? "mt-1 text-[10px]" : "mt-2.5 text-xs",
            )}
          >
            <span className="font-medium text-foreground">{remaining}g</span> to
            go
          </div>
        )}
      </div>
    </div>
  );
}
