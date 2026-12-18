"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/content/types";
import { GithubIcon } from "@/components/brand-icons";
import { ProjectPoster } from "@/components/project-poster";
import { Button } from "@/components/ui/button";
import { CountUp, Parallax, ease } from "@/components/motion";
import { projectHue } from "@/lib/hues";
import { cn, has } from "@/lib/utils";

const num = (i: number) => String(i + 1).padStart(2, "0");

/** Large editorial project row: stacked screenshots on one side, story and metrics on the other. */
export function FeaturedProject({
  project,
  index,
  reverse,
  stackIcons,
}: {
  project: Project;
  index: number;
  reverse?: boolean;
  /** Pre-rendered technology badges (server-rendered icons). */
  stackIcons: React.ReactNode;
}) {
  const shots = project.screenshots.filter((s) => has(s.src));
  const front = shots[0];
  const back = shots.length > 1 ? shots[shots.length > 3 ? 3 : 1] : undefined;
  const metrics = project.results.slice(0, 2);

  return (
    <motion.article
      className={cn("grid items-center gap-10 lg:grid-cols-12 lg:gap-12", projectHue(project.slug, index))}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.9, ease }}
    >
      {/* Media */}
      <div className={cn("lg:col-span-7", reverse && "lg:order-2")}>
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`Open the ${project.title} case study`}
          className="group/media relative block overflow-hidden rounded-xl border border-line bg-hue-soft"
        >
          <div aria-hidden="true" className="line-grid absolute inset-0 opacity-50" />
          <span
            aria-hidden="true"
            className="absolute -right-4 -top-10 select-none text-[clamp(8rem,18vw,16rem)] font-bold leading-none tracking-[-0.08em] text-hue/15 transition-transform duration-700 group-hover/media:-translate-y-2"
          >
            {num(index)}
          </span>
          <div className="relative aspect-[16/11] sm:aspect-[16/10]">
            {front ? (
              <Parallax offset={18} className="absolute inset-0">
                {back && (
                  <div className="absolute left-[14%] top-[9%] w-[74%] rotate-[3deg] overflow-hidden rounded-md border border-line bg-surface shadow-lift transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/media:translate-x-[4%] group-hover/media:rotate-[6deg]">
                    <Image src={back.src} alt="" width={1280} height={720} sizes="(max-width: 1024px) 70vw, 640px" className="h-auto w-full opacity-90" />
                  </div>
                )}
                <div className="absolute bottom-[8%] left-[6%] w-[80%] -rotate-[1.5deg] overflow-hidden rounded-md border border-line bg-surface shadow-lift transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/media:-translate-y-[3%] group-hover/media:rotate-0 group-hover/media:scale-[1.03]">
                  <Image src={front.src} alt={front.alt} width={1280} height={720} sizes="(max-width: 1024px) 80vw, 720px" className="h-auto w-full" />
                </div>
              </Parallax>
            ) : (
              <ProjectPoster slug={project.slug} title={project.title} size="lg" className="absolute inset-0" />
            )}
          </div>
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-background opacity-0 transition-[opacity,transform] duration-500 group-hover/media:opacity-100 sm:translate-y-2 sm:group-hover/media:translate-y-0">
            View case study <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </span>
        </Link>
      </div>

      {/* Story */}
      <div className={cn("lg:col-span-5", reverse && "lg:order-1")}>
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          <span className="text-hue">{num(index)}</span>
          <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
          {project.kind}
        </p>
        <h3 className="mt-5 text-[clamp(2.75rem,5.6vw,5rem)] font-semibold leading-[0.9] tracking-[-0.055em]">
          <Link href={`/projects/${project.slug}`} className="transition-colors duration-300 hover:text-hue">
            {project.title}
          </Link>
        </h3>
        <p className="mt-4 font-serif text-[clamp(1.25rem,1.9vw,1.6rem)] italic leading-snug text-ink/85">{project.tagline}</p>
        <p className="mt-5 line-clamp-4 text-[15.5px] leading-relaxed text-muted">{project.overview}</p>

        {metrics.length > 0 && (
          <dl className="mt-7 grid grid-cols-2 border-y border-line">
            {metrics.map((r, i) => (
              <div key={r.label} className={cn("py-4", i === 1 && "border-l border-line pl-5")}>
                <dd className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-none tracking-[-0.045em] text-hue">
                  <CountUp value={r.value} />
                </dd>
                <dt className="mt-2 text-[13px] leading-snug text-muted">{r.label}</dt>
              </div>
            ))}
          </dl>
        )}

        {stackIcons}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild>
            <Link href={`/projects/${project.slug}`}>
              Read the case study <ArrowRight className="group-hover/btn:translate-x-1" />
            </Link>
          </Button>
          {has(project.githubUrl) && (
            <Button asChild variant="outline">
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <GithubIcon /> GitHub
              </a>
            </Button>
          )}
          {has(project.liveUrl) && (
            <Button asChild variant="outline">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink /> {project.liveLabel ?? "Open live demo"}
              </a>
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Index of further projects: large typographic rows. On pointer devices a
 * poster preview follows the cursor; on touch it sits inline.
 */
export function ProjectIndex({ projects, startIndex, stacks }: { projects: Project[]; startIndex: number; stacks: React.ReactNode[] }) {
  const wrap = useRef<HTMLUListElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 });

  function onMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || !wrap.current) return;
    const r = wrap.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  }

  const current = hovered !== null ? projects[hovered] : null;

  return (
    <ul ref={wrap} onPointerMove={onMove} onPointerLeave={() => setHovered(null)} className="relative border-t border-line">
      {projects.map((p, i) => {
        const headline = p.results[0];
        return (
          <motion.li
            key={p.slug}
            className={cn("border-b border-line", projectHue(p.slug, startIndex + i))}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease, delay: i * 0.06 }}
          >
            <Link
              href={`/projects/${p.slug}`}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(i)}
              onFocus={() => setHovered(null)}
              className="group/row relative isolate grid grid-cols-[4.5rem_minmax(0,1fr)_auto] items-center gap-4 py-6 sm:grid-cols-[5rem_minmax(0,1fr)_auto] sm:gap-8 sm:py-8 lg:grid-cols-[6rem_minmax(0,1.1fr)_minmax(0,1fr)_auto]"
            >
              <span aria-hidden="true" className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-hue-soft transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/row:scale-y-100" />
              <ProjectPoster slug={p.slug} title={p.title} size="sm" className="aspect-square w-[4.5rem] rounded-md sm:w-20 lg:hidden" />
              <span aria-hidden="true" className="hidden font-mono text-[12px] text-muted transition-colors group-hover/row:text-hue lg:block lg:pl-2">
                {num(startIndex + i)}
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted lg:hidden">{num(startIndex + i)} · {p.kind}</span>
                <span className="mt-1 block text-[clamp(1.6rem,4vw,3.25rem)] font-semibold leading-[0.95] tracking-[-0.05em] transition-[color,transform] duration-500 group-hover/row:translate-x-2 group-hover/row:text-hue lg:mt-0">
                  {p.title}
                </span>
                <span className="mt-2 block text-[15px] leading-snug text-muted">{p.tagline}</span>
              </span>
              <span className="hidden min-w-0 lg:block">
                <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{p.kind}</span>
                {headline && (
                  <span className="mt-2 block text-[15px]">
                    <span className="font-semibold text-hue">{headline.value}</span> <span className="text-muted">{headline.label}</span>
                  </span>
                )}
                {stacks[i]}
              </span>
              <span
                aria-hidden="true"
                className="grid size-11 place-items-center rounded-full border border-line transition-[background-color,border-color,color,transform] duration-500 group-hover/row:-rotate-45 group-hover/row:border-ink group-hover/row:bg-ink group-hover/row:text-background sm:size-14"
              >
                <ArrowRight className="size-4 sm:size-5" />
              </span>
              <span className="sr-only">View {p.title} details</span>
            </Link>
          </motion.li>
        );
      })}

      {/* Cursor-following preview (pointer devices, large screens) */}
      <AnimatePresence>
        {current && (
          <motion.div
            key="preview"
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-20 hidden lg:block"
            style={{ x: sx, y: sy }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.3, ease }}
          >
            <div className={cn("-translate-x-1/2 -translate-y-[115%] overflow-hidden rounded-lg border border-line shadow-lift", projectHue(current.slug))}>
              <ProjectPoster slug={current.slug} title={current.title} size="md" className="h-[13rem] w-[18rem]" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </ul>
  );
}
