import Link from "next/link";

import { TodayTracker } from "@/components/tracker/today-tracker";
import { Emoji } from "@/components/emoji";
import { profile } from "@/lib/tracker-data";

const chips = [
  { emoji: "🔥", label: "12 day streak" },
  { emoji: "📈", label: "142g avg / day" },
  { emoji: "🏆", label: "Top 8% this week" },
];

export default function TodayPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-7">
      <div className="animate-rise flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Hey, {profile.name.split(" ")[0]}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Search it, describe it, or snap a photo. Gramo AI logs the calories
            for you.
          </p>
          <div className="mt-3.5 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <span
                key={chip.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground"
              >
                <Emoji symbol={chip.emoji} className="text-xs" />
                {chip.label}
              </span>
            ))}
          </div>
        </div>
        <Link
          href="/feed"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-foreground bg-card px-4 text-sm font-medium text-foreground transition hover:bg-secondary active:scale-[0.98]"
        >
          <Emoji symbol="📤" className="text-sm" />
          Share to feed
        </Link>
      </div>

      <TodayTracker />
    </div>
  );
}
