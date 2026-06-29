import { cn } from "@/lib/utils";

/** Renders an emoji as an accessible inline glyph in place of an icon. */
export function Emoji({
  symbol,
  label,
  className,
}: {
  symbol: string;
  label?: string;
  className?: string;
}) {
  return (
    <span
      role="img"
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("inline-block leading-none", className)}
    >
      {symbol}
    </span>
  );
}
