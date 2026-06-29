import { Logo } from "@/components/logo";
import { Emoji } from "@/components/emoji";
import { ProteinRing } from "@/components/tracker/protein-ring";
import { NutrientBars } from "@/components/tracker/nutrient-bars";

const brandPoints = [
  "Log a meal in under five seconds",
  "See protein, carbs, and fat at a glance",
  "Build a streak that actually sticks",
];

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background lg:flex-row">
      {/* Brand panel */}
      <aside className="relative isolate hidden overflow-hidden border-r border-border bg-secondary/40 lg:flex lg:w-1/2 lg:flex-col lg:justify-between lg:p-12">
        <div className="bg-dots pointer-events-none absolute inset-0 -z-10 opacity-70" />
        <div className="hero-aura pointer-events-none absolute inset-x-0 top-0 -z-10 h-96" />

        <Logo href="/" />

        <div className="max-w-md">
          <div className="mb-8 w-full max-w-xs rounded-2xl border border-border bg-card p-6 ring-shadow">
            <p className="text-xs font-medium text-muted-foreground">Today</p>
            <div className="mt-4 flex flex-col items-center gap-6">
              <ProteinRing value={128} goal={150} size={148} stroke={11} />
              <NutrientBars
                className="w-full"
                consumed={{ protein: 128, carbs: 164, fat: 51, calories: 1740 }}
                goals={{ protein: 150, carbs: 215, fat: 72, calories: 2200 }}
              />
            </div>
          </div>

          <h2 className="text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground">
            Hit your protein goal every single day.
          </h2>
          <ul className="mt-6 flex flex-col gap-3.5">
            {brandPoints.map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 text-sm text-foreground/80"
              >
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/15">
                  <Emoji symbol="✅" className="text-[11px]" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <figure className="max-w-md">
          <blockquote className="text-sm leading-relaxed text-foreground/80">
            &ldquo;I tried every tracker out there. Gramo is the first one I have
            actually stuck with. Logging is so fast I never skip a meal.&rdquo;
          </blockquote>
          <figcaption className="mt-3 text-xs text-muted-foreground">
            Devon Reyes · down 18 lbs, up 9 lbs of muscle
          </figcaption>
        </figure>
      </aside>

      {/* Form panel */}
      <main className="flex w-full flex-1 flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Logo href="/" />
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            {title}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>

          <div className="mt-8">{children}</div>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            {footer}
          </p>
        </div>
      </main>
    </div>
  );
}
