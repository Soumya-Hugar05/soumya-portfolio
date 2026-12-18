import { projects } from "@/content/portfolio";
import { Section } from "@/components/section";
import { FeaturedProject, ProjectIndex } from "@/components/project-card";
import { TechBadges } from "@/components/tech-badges";

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  return (
    <Section
      id="projects"
      index="04"
      title="Projects"
      note="Personal, academic and internship work. Internship case studies describe my part of a larger team product."
    >
      <div className="space-y-24 sm:space-y-32">
        {featured.map((p, i) => (
          <FeaturedProject
            key={p.slug}
            project={p}
            index={i}
            reverse={i % 2 === 1}
            stackIcons={<TechBadges items={p.stack} limit={6} className="mt-7" />}
          />
        ))}
      </div>
      {others.length > 0 && (
        <div className="mt-28 sm:mt-36">
          <p className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            <span className="text-accent">{String(featured.length + 1).padStart(2, "0")}–{String(projects.length).padStart(2, "0")}</span>
            <span aria-hidden="true" className="h-px w-10 bg-line-strong" />
            <span>{others.map((p) => p.kind).filter((k, i, a) => a.indexOf(k) === i).join(" · ")}</span>
          </p>
          <ProjectIndex
            projects={others}
            startIndex={featured.length}
            stacks={others.map((p) => (
              <TechBadges key={p.slug} items={p.stack} limit={4} size="sm" className="mt-3" />
            ))}
          />
        </div>
      )}
    </Section>
  );
}
