import { proteinCombos } from "@/lib/tracker-data";
import { Emoji } from "@/components/emoji";

/** The Gramo AI coach: reads the day and suggests quick ways to hit protein. */
export function AICoach({
  consumedProtein,
  goalProtein,
  onAdd,
}: {
  consumedProtein: number;
  goalProtein: number;
  onAdd: (foodIds: string[]) => void;
}) {
  const gap = Math.round(goalProtein - consumedProtein);
  const hit = gap <= 0;
  const combos = proteinCombos(gap);

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand/15 via-brand/[0.06] to-transparent p-5 ring-1 ring-brand/25 sm:p-6">
      <div className="pointer-events-none absolute -right-10 -top-12 size-40 rounded-full bg-brand/20 blur-3xl" />

      <div className="relative flex items-center gap-2.5">
        <span className="inline-flex size-8 items-center justify-center rounded-full bg-brand shadow-sm">
          <Emoji symbol="✨" className="text-sm" />
        </span>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-foreground">Gramo AI</span>
          <span className="rounded-full bg-foreground/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
            Coach
          </span>
        </div>
      </div>

      {hit ? (
        <div className="relative mt-3 flex items-center gap-2 text-sm text-foreground">
          <Emoji symbol="🎉" className="text-sm" />
          <p>
            Goal crushed, {Math.round(consumedProtein)}g logged. You are building
            a serious streak.
          </p>
        </div>
      ) : (
        <>
          <p className="relative mt-3 text-sm leading-relaxed text-foreground">
            You are{" "}
            <span className="font-semibold">{gap}g of protein</span> from today
            goal. Tap one to log it instantly:
          </p>

          <div className="relative mt-4 flex flex-wrap gap-2">
            {combos.map((combo) => (
              <button
                key={combo.id}
                type="button"
                onClick={() => onAdd(combo.foodIds)}
                className="group inline-flex items-center gap-2 rounded-full border border-border bg-card py-1.5 pl-3 pr-2 text-sm font-medium text-foreground shadow-sm transition hover:-translate-y-0.5 hover:border-brand hover:shadow-md active:scale-95"
              >
                {combo.label}
                <span className="inline-flex items-center gap-0.5 rounded-full bg-brand/15 px-1.5 py-0.5 text-xs font-semibold text-brand-strong">
                  <Emoji symbol="➕" className="text-[10px]" />
                  {combo.protein}g
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
