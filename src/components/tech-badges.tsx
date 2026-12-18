import { TechIcon } from "@/components/tech-icon";
import { cn } from "@/lib/utils";

/** Technology badges with brand marks. Server-rendered so icon paths never ship as JS. */
export function TechBadges({
  items,
  limit,
  className,
  size = "md",
}: {
  items: string[];
  limit?: number;
  className?: string;
  size?: "sm" | "md";
}) {
  const shown = limit ? items.slice(0, limit) : items;
  const extra = items.length - shown.length;
  if (items.length === 0) return null;
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)} aria-label="Technologies">
      {shown.map((s) => (
        <li
          key={s}
          className={cn(
            "group/tech inline-flex items-center gap-2 rounded-full border border-line bg-background/60 font-medium transition-colors duration-300 hover:border-line-strong",
            size === "sm" ? "h-7 pl-2 pr-2.5 text-[12px]" : "h-9 pl-2.5 pr-3.5 text-[13.5px]",
          )}
        >
          <TechIcon name={s} className={size === "sm" ? "size-3.5" : "size-4"} />
          {s}
        </li>
      ))}
      {extra > 0 && (
        <li
          className={cn(
            "inline-flex items-center rounded-full border border-dashed border-line font-mono text-muted",
            size === "sm" ? "h-7 px-2.5 text-[11px]" : "h-9 px-3.5 text-[12px]",
          )}
        >
          +{extra}
        </li>
      )}
    </ul>
  );
}
