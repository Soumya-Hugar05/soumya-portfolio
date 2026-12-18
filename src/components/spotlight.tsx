"use client";

import { cn } from "@/lib/utils";

/**
 * A surface with a soft light that follows the pointer. The light uses the
 * nearest --hue colour, so it matches the card's personality.
 */
export function Spotlight({
  children,
  className,
  as: Comp = "div",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
  style?: React.CSSProperties;
}) {
  function onMove(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }
  return (
    <Comp onPointerMove={onMove} style={style} className={cn("group/spot relative isolate overflow-hidden", className)}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(380px circle at var(--mx, 50%) var(--my, 30%), color-mix(in oklab, var(--hue, var(--accent)) 14%, transparent), transparent 65%)",
        }}
      />
      {children}
    </Comp>
  );
}
