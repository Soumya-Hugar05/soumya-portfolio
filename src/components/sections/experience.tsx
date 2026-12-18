"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { experience } from "@/content/portfolio";
import { Section } from "@/components/section";
import { Pending } from "@/components/placeholder";
import { ease } from "@/components/motion";
import { cn, has } from "@/lib/utils";

const hues = ["hue-green", "hue-blue", "hue-orange", "hue-teal", "hue-rose"];

/** Typographic monogram (no company logos are available, so none are imitated). */
function monogram(name: string) {
  const caps = name.match(/[A-Z]/g) ?? [];
  return (caps.length >= 2 ? caps.slice(0, 2).join("") : name.slice(0, 2)).toUpperCase();
}

export function ExperienceSection() {
  const [open, setOpen] = useState<string | null>(experience[0]?.id ?? null);
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <Section
      id="experience"
      index="03"
      title="Experience"
      note="Internships and campus leadership. Select a role to see what I worked on."
    >
      <ol ref={listRef} className="relative">
        {/* Timeline rail with scroll-linked progress */}
        <span aria-hidden="true" className="absolute bottom-0 left-[19px] top-0 w-px bg-line sm:left-[23px]" />
        <motion.span
          aria-hidden="true"
          className="absolute bottom-0 left-[19px] top-0 w-px origin-top bg-accent sm:left-[23px]"
          style={{ scaleY }}
        />
        {experience.map((e, i) => {
          const isOpen = open === e.id;
          return (
            <motion.li
              key={e.id}
              className={cn("relative pb-6 pl-14 last:pb-0 sm:pl-20", hues[i % hues.length])}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.8, ease, delay: i * 0.08 }}
            >
              {/* Node */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-0 top-6 grid size-10 place-items-center rounded-full border bg-background font-mono text-[11px] transition-[border-color,color,box-shadow] duration-500 sm:size-12",
                  isOpen ? "border-hue text-hue shadow-[0_0_0_6px_var(--hue-soft)]" : "border-line text-muted",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <div
                className={cn(
                  "rounded-xl border transition-[border-color,background-color,box-shadow] duration-500",
                  isOpen ? "border-line-strong bg-surface shadow-soft" : "border-transparent hover:border-line hover:bg-surface/50",
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : e.id)}
                  aria-expanded={isOpen}
                  aria-controls={`exp-${e.id}`}
                  className="group flex w-full items-start gap-4 rounded-xl p-5 text-left sm:gap-6 sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="hidden size-16 shrink-0 place-items-center rounded-lg bg-hue-soft text-[1.35rem] font-bold tracking-[-0.06em] text-hue sm:grid"
                  >
                    {monogram(e.organization)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[clamp(1.6rem,3.4vw,2.75rem)] font-semibold leading-[1] tracking-[-0.045em] transition-colors duration-300 group-hover:text-hue">
                      {e.organization}
                    </span>
                    <span className="mt-2 block font-serif text-[clamp(1.2rem,1.8vw,1.5rem)] italic leading-tight text-ink/85">{e.role}</span>
                    <span className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11.5px] uppercase tracking-[0.12em] text-muted">
                      <span className="normal-case tracking-normal">
                        {has(e.period) ? e.period : <Pending>Dates to be added</Pending>}
                      </span>
                      {has(e.location) && (
                        <>
                          <span aria-hidden="true" className="size-1 rounded-full bg-line-strong" />
                          <span className="normal-case tracking-normal">{e.location}</span>
                        </>
                      )}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-11 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-500",
                      isOpen ? "rotate-45 border-ink bg-ink text-background" : "border-line text-muted group-hover:border-ink group-hover:text-ink",
                    )}
                  >
                    <Plus className="size-4" />
                  </span>
                </button>

                <div className="px-5 pb-5 sm:pl-[7.25rem] sm:pr-7 sm:pb-7">
                  <p className="-mt-1 max-w-[46rem] text-[16px] leading-relaxed text-muted">{e.summary}</p>
                  {e.website && (
                    <a
                      href={e.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-sweep mt-3 inline-flex items-center gap-1 text-sm font-medium text-hue"
                    >
                      {e.website.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`exp-${e.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease }}
                        className="overflow-hidden"
                      >
                        <ol className="mt-6 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
                          {e.highlights.map((h, hi) => (
                            <li key={h} className="flex gap-4 bg-background p-4 text-[15px] leading-relaxed sm:p-5">
                              <span aria-hidden="true" className="pt-0.5 font-mono text-[11px] text-hue">
                                {String(hi + 1).padStart(2, "0")}
                              </span>
                              <span>{h}</span>
                            </li>
                          ))}
                          {e.highlights.length % 2 === 1 && <li aria-hidden="true" className="hidden bg-background md:block" />}
                        </ol>
                        {e.stack.length > 0 && (
                          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                            {e.stack.map((s) => (
                              <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-[12px]">
                                {s}
                              </li>
                            ))}
                          </ul>
                        )}
                        <div className="mt-5 flex flex-wrap gap-4 text-sm">
                          {e.caseStudy && (
                            <Link
                              href={`/projects/${e.caseStudy}`}
                              className="group/cs inline-flex items-center gap-2 font-medium text-ink"
                            >
                              <span className="link-sweep">Read the case study</span>
                              <ArrowRight className="size-4 text-hue transition-transform duration-300 group-hover/cs:translate-x-1" aria-hidden="true" />
                            </Link>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </Section>
  );
}
