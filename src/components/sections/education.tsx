import { education } from "@/content/portfolio";
import { Section } from "@/components/section";
import { StaggerItem, StaggerList } from "@/components/motion";
import { has } from "@/lib/utils";

export function EducationSection() {
  return (
    <Section id="education" index="06" title="Education">
      <StaggerList as="ol" className="relative grid gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-3">
        {education.map((e, i) => {
          const [start, end] = e.period.split(/\s*–\s*/);
          return (
            <StaggerItem key={e.institution} className="group/edu relative flex flex-col bg-background p-6 transition-colors duration-500 hover:bg-surface sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <p className="text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
                  <span className="sr-only">{e.period}</span>
                  <span aria-hidden="true">{start}</span>
                  {end && (
                    <span aria-hidden="true" className="block font-serif text-[0.62em] font-normal italic tracking-[-0.02em] text-muted">– {end}</span>
                  )}
                </p>
                <span aria-hidden="true" className="font-mono text-[11px] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <span aria-hidden="true" className="my-7 block h-px w-full bg-line">
                <span className="block h-px w-12 bg-accent transition-[width] duration-700 group-hover/edu:w-full" />
              </span>
              <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.01em]">{e.degree}</h3>
              <p className="mt-2 text-[15px] leading-snug text-ink/80">
                {e.institution}
                {has(e.location) && !e.institution.includes(e.location) ? `, ${e.location}` : ""}
              </p>
              {e.details.length > 0 && (
                <ul className="mt-auto flex flex-wrap gap-2 pt-7">
                  {e.details.map((d) => (
                    <li key={d} className="rounded-full border border-line bg-surface px-3 py-1.5 text-[13.5px] font-medium">
                      {d}
                    </li>
                  ))}
                </ul>
              )}
            </StaggerItem>
          );
        })}
      </StaggerList>
    </Section>
  );
}
