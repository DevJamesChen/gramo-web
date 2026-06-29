"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Logo } from "@/components/logo";
import { Emoji } from "@/components/emoji";
import { cn } from "@/lib/utils";

type Item = {
  label: string;
  href: string;
  emoji: string;
  soon?: boolean;
};

const groups: { title: string; items: Item[] }[] = [
  {
    title: "Track",
    items: [
      { label: "Today", href: "/", emoji: "📅" },
      { label: "Trends", href: "/trends", emoji: "📈" },
      { label: "Foods", href: "/", emoji: "🍎", soon: true },
    ],
  },
  {
    title: "Community",
    items: [
      { label: "Feed", href: "/feed", emoji: "👥" },
      { label: "Challenges", href: "/feed", emoji: "🏆", soon: true },
    ],
  },
  {
    title: "Account",
    items: [{ label: "Settings", href: "/settings", emoji: "⚙️" }],
  },
];

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full w-64 flex-col border-r border-sidebar-border bg-sidebar">
      <div className="flex h-16 items-center border-b border-sidebar-border px-5">
        <Logo href="/" />
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5">
        {groups.map((group) => (
          <div key={group.title} className="mb-6">
            <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70">
              {group.title}
            </p>
            <ul className="flex flex-col gap-0.5">
              {group.items.map((item) => {
                const active = !item.soon && pathname === item.href;
                if (item.soon) {
                  return (
                    <li key={item.label}>
                      <span className="flex cursor-default items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground/60">
                        <Emoji symbol={item.emoji} className="w-4 text-center text-[13px]" />
                        {item.label}
                        <span className="ml-auto rounded-full border border-border px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wide">
                          Soon
                        </span>
                      </span>
                    </li>
                  );
                }
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                        active
                          ? "bg-sidebar-accent font-semibold text-foreground"
                          : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
                      )}
                    >
                      <Emoji symbol={item.emoji} className="w-4 text-center text-[13px]" />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Emoji symbol="🔥" label="streak" className="text-[13px]" />
            12 day streak
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            Hit your protein goal today to keep the streak alive.
          </p>
          <div className="mt-3 flex gap-1">
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <div
                key={i}
                className="flex flex-1 flex-col items-center gap-1"
                title={i < 5 ? "Goal hit" : "Upcoming"}
              >
                <span
                  className={cn(
                    "h-6 w-full rounded-md",
                    i < 4 ? "bg-brand/70" : i === 4 ? "bg-brand/30" : "bg-muted",
                  )}
                />
                <span className="text-[10px] text-muted-foreground">{d}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
