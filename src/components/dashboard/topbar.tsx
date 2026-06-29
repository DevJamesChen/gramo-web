"use client";

import Link from "next/link";

import { Emoji } from "@/components/emoji";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { profile } from "@/lib/tracker-data";

export function Topbar({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-xl sm:px-6">
      <button
        type="button"
        onClick={onMenu}
        aria-label="Open navigation"
        className="inline-flex size-9 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-muted lg:hidden"
      >
        <Emoji symbol="☰" label="Open navigation" className="text-base" />
      </button>

      <div className="flex items-center gap-2.5">
        <Emoji symbol="📅" className="text-sm" />
        <span className="text-sm font-semibold text-foreground">
          Sunday, June 28
        </span>
        <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
          Today
        </span>
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        <span className="hidden items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-xs font-medium text-foreground sm:inline-flex">
          <Emoji symbol="🔥" className="text-xs" />
          12
        </span>
        <button
          type="button"
          aria-label="Notifications"
          className="relative inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Emoji symbol="🔔" className="text-base" />
          <span className="animate-pulse-soft absolute right-2 top-2 size-1.5 rounded-full bg-brand" />
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label="Account menu"
            className="inline-flex items-center gap-2 rounded-full p-0.5 pr-2 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            <span className="inline-flex size-8 items-center justify-center rounded-full bg-foreground text-xs font-semibold text-background">
              {profile.initials}
            </span>
            <span className="hidden text-sm font-medium text-foreground sm:inline">
              {profile.name}
            </span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <p className="text-sm font-medium text-foreground">
                {profile.name}
              </p>
              <p className="text-xs font-normal text-muted-foreground">
                {profile.email}
              </p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem render={<Link href="/settings" />}>
              <Emoji symbol="👤" className="w-4 text-center text-[13px]" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem render={<Link href="/settings" />}>
              <Emoji symbol="⚙️" className="w-4 text-center text-[13px]" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem render={<Link href="/sign-in" />}>
              <Emoji symbol="🚪" className="w-4 text-center text-[13px]" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
