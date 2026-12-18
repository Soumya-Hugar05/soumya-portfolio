import { BrainCircuit, Code2, Database, Layout, Lightbulb, Server, Workflow, Wrench } from "lucide-react";
import { skillGroups } from "@/content/portfolio";
import type { SkillGroup } from "@/content/types";
import { Section } from "@/components/section";
import { TechIcon } from "@/components/tech-icon";
import { Spotlight } from "@/components/spotlight";
import { StaggerItem, StaggerList } from "@/components/motion";
import { cycleHue } from "@/lib/hues";
import { cn } from "@/lib/utils";

const icons: Record<SkillGroup["icon"], React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  brain: BrainCircuit,
  workflow: Workflow,
  wrench: Wrench,
  lightbulb: Lightbulb,
};

type Variant = "list" | "tiles" | "chips" | "words";

/** Bento placement and presentation per group id. Unknown ids fall back to a 6-column tile card. */
const layout: Record<string, { span: string; variant: Variant; cols?: string }> = {
  programming: { span: "md:col-span-2 lg:col-span-5 lg:row-span-2", variant: "list" },
  backend: { span: "lg:col-span-4", variant: "tiles", cols: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3" },
  frontend: { span: "lg:col-span-3", variant: "tiles", cols: "grid-cols-3 lg:grid-cols-1 xl:grid-cols-1" },
  "ai-ml": { span: "md:col-span-2 lg:col-span-7", variant: "chips" },
  databases: { span: "lg:col-span-7", variant: "tiles", cols: "grid-cols-2 sm:grid-cols-3" },
  automation: { span: "lg:col-span-5", variant: "chips" },
  tools: { span: "lg:col-span-5", variant: "tiles", cols: "grid-cols-3 sm:grid-cols-5 lg:grid-cols-3 xl:grid-cols-5" },
  concepts: { span: "lg:col-span-7", variant: "words" },
};

function SkillList({ group, variant, cols }: { group: SkillGroup; variant: Variant; cols?: string }) {
  if (variant === "list") {
    return (
      <ul className="mt-6 divide-y divide-line border-t border-line">
        {group.skills.map((s) => (
          <li key={s} className="group/tech flex items-center justify-between gap-4 py-4 sm:py-5">
            <span className="flex items-center gap-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/tech:translate-x-2">
              <TechIcon name={s} className="size-6 sm:size-7" />
              <span className="text-[clamp(1.5rem,2.6vw,2.25rem)] font-semibold leading-none tracking-[-0.04em]">{s}</span>
            </span>
            <span aria-hidden="true" className="h-px w-0 bg-hue transition-[width] duration-500 group-hover/tech:w-10" />
          </li>
        ))}
      </ul>
    );
  }
  if (variant === "tiles") {
    return (
      <ul className={cn("mt-6 grid gap-2", cols ?? "grid-cols-2 sm:grid-cols-3")}>
        {group.skills.map((s) => (
          <li
            key={s}
            className="group/tech flex min-h-[5.5rem] flex-col justify-between gap-3 rounded-md border border-line bg-background/70 p-3.5 transition-[border-color,transform,background-color] duration-300 hover:-translate-y-1 hover:border-hue/60 hover:bg-background"
          >
            <TechIcon name={s} className="size-6" />
            <span className="text-[14px] font-medium leading-tight">{s}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (variant === "chips") {
    return (
      <ul className="mt-6 flex flex-wrap gap-2">
        {group.skills.map((s) => (
          <li
            key={s}
            className="group/tech inline-flex h-11 items-center gap-2.5 rounded-full border border-line bg-background/70 pl-3 pr-4 text-[14.5px] font-medium transition-[border-color,transform,background-color] duration-300 hover:-translate-y-0.5 hover:border-hue/60 hover:bg-background"
          >
            <TechIcon name={s} className="size-[18px]" />
            {s}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-2">
      {group.skills.map((s, i) => (
        <li key={s} className="group/tech flex items-center gap-2.5">
          <TechIcon name={s} className="size-4 text-muted transition-colors group-hover/tech:text-hue" />
          <span
            className={cn(
              "text-[clamp(1.6rem,3vw,2.6rem)] font-semibold leading-none tracking-[-0.045em] transition-colors duration-300",
              i % 2 === 1 ? "font-serif font-normal italic tracking-[-0.02em] text-hue" : "text-ink group-hover/tech:text-hue",
            )}
          >
            {s}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Skills() {
  return (
    <Section id="skills" index="02" title="Skills" note="Technologies I've used in internships and projects, grouped by where they fit.">
      <StaggerList as="div" className="grid grid-flow-dense gap-3 md:grid-cols-2 lg:grid-cols-12">
        {skillGroups.map((g, gi) => {
          const Icon = icons[g.icon];
          const l = layout[g.id] ?? { span: "lg:col-span-6", variant: "tiles" as Variant };
          return (
            <StaggerItem as="div" key={g.id} className={cn("min-w-0", l.span, cycleHue(gi))}>
              <Spotlight className="flex h-full flex-col rounded-lg border border-line bg-surface p-6 shadow-soft transition-[border-color] duration-500 hover:border-line-strong sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-hue-soft text-hue transition-transform duration-500 group-hover/spot:-rotate-12 group-hover/spot:scale-110">
                      <Icon className="size-[18px]" strokeWidth={1.8} />
                    </span>
                    <h3 className="text-[17px] font-semibold tracking-[-0.01em]">{g.title}</h3>
                  </div>
                  <span aria-hidden="true" className="font-mono text-[11px] tracking-[0.12em] text-muted">
                    {String(gi + 1).padStart(2, "0")}
                  </span>
                </div>
                {l.variant === "list" && (
                  <div aria-hidden="true" className="relative flex min-h-10 flex-1 items-center justify-end overflow-hidden">
                    <span className="hidden select-none font-mono text-[clamp(5rem,9vw,8.5rem)] font-bold leading-none tracking-[-0.08em] text-outline lg:block">{"</>"}</span>
                  </div>
                )}
                <SkillList group={g} variant={l.variant} cols={l.cols} />
              </Spotlight>
            </StaggerItem>
          );
        })}
      </StaggerList>
    </Section>
  );
}
