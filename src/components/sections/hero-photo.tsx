"use client";

import { motion } from "framer-motion";
import { ease } from "@/components/motion";

/**
 * Portrait frame: clip-path reveal on load, scan-style crop marks and a slowly
 * rotating badge set with the headline roles.
 */
export function HeroPhotoFrame({ children, roles }: { children: React.ReactNode; roles: string[] }) {
  const ring = `${roles.join("  •  ")}  •  `;
  return (
    <div className="relative mx-auto w-full max-w-[26rem] lg:ml-auto lg:mr-0">
      {/* Crop marks */}
      <span aria-hidden="true" className="absolute -left-2.5 -top-2.5 size-5 border-l border-t border-ink/50 sm:-left-3.5 sm:-top-3.5" />
      <span aria-hidden="true" className="absolute -right-2.5 -top-2.5 size-5 border-r border-t border-ink/50 sm:-right-3.5 sm:-top-3.5" />
      <span aria-hidden="true" className="absolute -bottom-2.5 -left-2.5 size-5 border-b border-l border-ink/50 sm:-bottom-3.5 sm:-left-3.5" />
      <span aria-hidden="true" className="absolute -bottom-2.5 -right-2.5 size-5 border-b border-r border-ink/50 sm:-bottom-3.5 sm:-right-3.5" />

      <motion.div
        className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-surface-2 shadow-lift"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.25, ease, delay: 0.35 }}
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.18 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease, delay: 0.35 }}
        >
          {children}
        </motion.div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
      </motion.div>

      {/* Rotating headline badge */}
      <motion.div
        aria-hidden="true"
        className="absolute -bottom-8 -left-8 hidden size-32 sm:block lg:-left-14 lg:size-36"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease, delay: 1.2 }}
      >
        <div className="relative size-full rounded-full border border-line bg-background/85 backdrop-blur-md">
          <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 size-full">
            <defs>
              <path id="hero-ring" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
            </defs>
            <text className="fill-ink font-mono uppercase" style={{ fontSize: "6.1px", letterSpacing: "0.12em" }}>
              <textPath href="#hero-ring" textLength="236">
                {ring}
              </textPath>
            </text>
          </svg>
          <span className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
        </div>
      </motion.div>
    </div>
  );
}
