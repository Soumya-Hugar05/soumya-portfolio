"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { cn } from "@/lib/utils";

export const ease = [0.22, 1, 0.36, 1] as const;

/** Respects the visitor's "reduce motion" setting everywhere. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Fades and lifts its content in once, when it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
  as = "div",
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section" | "figure" | "article";
  /** Animate on mount (above the fold) instead of on scroll. */
  immediate?: boolean;
}) {
  const Comp = motion[as];
  const show = { opacity: 1, y: 0 };
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      animate={immediate ? show : undefined}
      whileInView={immediate ? undefined : show}
      viewport={{ once: true, amount: 0.05, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </Comp>
  );
}

const group: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

/** A list whose items appear one after another as it scrolls into view. */
export function StaggerList({ children, className, as = "ul" }: { children: React.ReactNode; className?: string; as?: "ul" | "ol" | "div" }) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      variants={group}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.05, margin: "0px 0px -8% 0px" }}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({
  children,
  className,
  as = "li",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "li" | "div";
  style?: React.CSSProperties;
}) {
  const Comp = motion[as];
  return (
    <Comp className={className} variants={item} style={style}>
      {children}
    </Comp>
  );
}

/** The hero name, revealed letter by letter on load. */
export function AnimatedName({
  lines,
  className,
  lineClassName,
  delay = 0.15,
}: {
  lines: string[];
  className?: string;
  /** Extra classes per line, by index. */
  lineClassName?: string[];
  delay?: number;
}) {
  let i = 0;
  return (
    <span className={className}>
      {lines.map((line, li) => (
        <span key={li} className={cn("block overflow-hidden pb-[0.06em]", lineClassName?.[li])} aria-hidden="true">
          {Array.from(line).map((ch, ci) => {
            const d = delay + i++ * 0.035;
            return (
              <motion.span
                key={ci}
                className="inline-block will-change-transform"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, ease, delay: d }}
              >
                {ch === " " ? " " : ch}
              </motion.span>
            );
          })}
        </span>
      ))}
      <span className="sr-only">{lines.join(" ")}</span>
    </span>
  );
}

/** A heading whose words rise out of a mask when scrolled into view. */
export function MaskedText({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <motion.span
      className={cn("inline", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden="true">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 0.85, ease } } }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
      <span className="sr-only">{text}</span>
    </motion.span>
  );
}

/** Counts up to a number once it is visible, e.g. "93.49%". */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const match = value.match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!match || !inView || reduce) return;
    const [, pre, num, post] = match;
    const target = parseFloat(num.replace(/,/g, ""));
    const decimals = (num.split(".")[1] ?? "").length;
    const controls = animate(0, target, {
      duration: 1.4,
      ease,
      onUpdate: (v) =>
        setShown(pre + v.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + post),
      onComplete: () => setShown(value),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {shown}
    </span>
  );
}

/** Moves its content slightly against the scroll direction. */
export function Parallax({
  children,
  className,
  offset = 40,
}: {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  return (
    <motion.div ref={ref} className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}

/** Thin bar under the header that fills as the page is read. */
export function ScrollProgress({ className }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      className={cn("fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-accent", className)}
      style={{ scaleX }}
    />
  );
}
