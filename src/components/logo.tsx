import { cn } from "@/lib/utils";

/** A progress-ring mark, echoing the daily protein ring at the heart of the app. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={cn("size-7", className)}
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="var(--border)"
        strokeWidth="2.4"
      />
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="var(--brand)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="56.5"
        strokeDashoffset="17"
        transform="rotate(-90 12 12)"
      />
      <circle cx="12" cy="12" r="2.4" fill="var(--brand)" />
    </svg>
  );
}

export function Logo({
  className,
  href = "/",
}: {
  className?: string;
  href?: string;
}) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center gap-2 text-foreground transition-opacity hover:opacity-80",
        className,
      )}
    >
      <LogoMark />
      <span className="text-[15px] font-semibold tracking-tight">Gramo</span>
    </a>
  );
}
