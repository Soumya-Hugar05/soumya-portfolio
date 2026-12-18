"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

/** Two-position switch with a sliding knob; sun and moon sit on the track. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";
  const label = mounted ? (isDark ? "Switch to light theme" : "Switch to dark theme") : "Toggle theme";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={label}
      title={label}
      className="group relative flex h-10 w-[4.25rem] items-center rounded-full border border-line bg-surface-2/70 px-1 transition-colors hover:border-line-strong"
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-between px-[0.6rem] text-muted">
        <Sun className="size-3.5" />
        <Moon className="size-3.5" />
      </span>
      <motion.span
        aria-hidden="true"
        className={cn(
          "relative z-10 grid size-8 place-items-center rounded-full bg-ink text-background shadow-soft",
          !mounted && "opacity-0",
        )}
        initial={false}
        animate={{ x: isDark ? 26 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 34 }}
      >
        {isDark ? <Moon className="size-3.5" /> : <Sun className="size-3.5" />}
      </motion.span>
    </button>
  );
}
