import Link from "next/link";
import { ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import { profile, projects, publications } from "@/content/portfolio";
import { Section } from "@/components/section";
import { Pending } from "@/components/placeholder";
import { NeuroInsightPipeline } from "@/components/neuroinsight-diagram";
import { CountUp, Reveal } from "@/components/motion";
import { cn, has } from "@/lib/utils";

/** The site owner's own name in an author list, set in the accent colour. */
function Authors({ authors }: { authors: string }) {
  const first = profile.name.split(" ")[0];
  const list = authors.split(", ");
  return (
    <>
      {list.map((a, i) => (
        <span key={`${a}-${i}`}>
          <span className={cn(a === first && "font-semibold text-accent")}>{a}</span>
          {i < list.length - 1 ? ", " : ""}
        </span>
      ))}
    </>
  );
}

export function Research() {
  return (
    <Section id="research" index="05" title="Research" note="Conference paper based on the NeuroInsight project.">
      <ul className="space-y-10">
        {publications.map((p) => {
          const project = projects.find((x) => x.slug === p.projectSlug);
          return (
            <li key={p.title}>
              <Reveal as="article" className="relative overflow-hidden rounded-xl border border-line bg-surface shadow-soft">
                <div aria-hidden="true" className="line-grid mask-fade-b absolute inset-x-0 top-0 h-64 opacity-40" />
                <div className="relative grid lg:grid-cols-12">
                  {/* Margin column: venue, status, links */}
                  <aside className="flex flex-col gap-6 border-b border-line p-6 sm:p-9 lg:col-span-3 lg:border-b-0 lg:border-r">
                    <span className="grid size-11 place-items-center rounded-full bg-accent-soft text-accent">
                      <BookOpen className="size-[18px]" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[clamp(2.25rem,4vw,3.25rem)] font-bold leading-[0.9] tracking-[-0.06em] break-words">{p.venueShort}</p>
                      {has(p.date) && <p className="mt-2 font-mono text-[12px] text-muted">{p.date}</p>}
                    </div>
                    <p className="text-[14px] leading-relaxed text-muted">{p.venue}</p>
                    <span className="inline-flex w-fit items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[13px]">
                      <span aria-hidden="true" className={cn("size-1.5 rounded-full", has(p.status) ? "bg-accent" : "bg-line-strong")} />
                      {has(p.status) ? p.status : <Pending>Publication status to be confirmed</Pending>}
                    </span>
                    <div className="mt-auto flex flex-col gap-3 text-sm">
                      <Link href={`/projects/${p.projectSlug}`} className="group/l inline-flex items-center gap-2 font-medium">
                        <span className="link-sweep">View the project</span>
                        <ArrowRight className="size-4 text-accent transition-transform duration-300 group-hover/l:translate-x-1" aria-hidden="true" />
                      </Link>
                      {has(p.doiUrl) && (
                        <a href={p.doiUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent">
                          DOI <ExternalLink className="size-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {has(p.pdfUrl) && (
                        <a href={p.pdfUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent">
                          Paper PDF <ExternalLink className="size-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </aside>

                  {/* The paper */}
                  <div className="p-6 sm:p-9 lg:col-span-9 lg:p-12">
                    <h3 className="max-w-[52rem] font-serif text-[clamp(1.85rem,3.4vw,3.1rem)] leading-[1.06] tracking-[-0.015em]">{p.title}</h3>
                    {has(p.authors) && (
                      <p className="mt-6 border-t border-line pt-5 text-[15px] leading-relaxed text-ink/85">
                        <Authors authors={p.authors} />
                      </p>
                    )}
                    <div className="mt-9">
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Abstract</p>
                      <p className="mt-4 text-[16px] leading-[1.75] text-ink/85 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[4rem] first-letter:leading-[0.8] first-letter:text-accent lg:columns-2 lg:gap-10">
                        {p.abstract}
                      </p>
                    </div>

                    {project && project.results.length > 0 && (
                      <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-4">
                        {project.results.map((r) => (
                          <div key={r.label} className="bg-background p-4 sm:p-5">
                            <dd className="text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold leading-none tracking-[-0.045em] text-teal">
                              <CountUp value={r.value} />
                            </dd>
                            <dt className="mt-2 text-[12.5px] leading-snug text-muted">{r.label}</dt>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                </div>

                {p.projectSlug === "neuroinsight" && (
                  <figure className="relative border-t border-line p-6 sm:p-9 lg:px-12">
                    <figcaption className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                      <p className="text-[15px]">
                        <span className="font-semibold">NeuroInsight</span>
                        <span className="text-muted">, four-class brain tumour classification from MRI</span>
                      </p>
                      <p className="text-[15px]">
                        <CountUp value="93.49%" className="font-semibold text-teal" />
                        <span className="text-muted"> accuracy on a locked test split</span>
                      </p>
                    </figcaption>
                    <NeuroInsightPipeline />
                    <Link href="/projects/neuroinsight" className="group/l mt-7 inline-flex items-center gap-2 text-sm font-medium">
                      <span className="link-sweep">Read the case study</span>
                      <ArrowRight className="size-4 text-teal transition-transform duration-300 group-hover/l:translate-x-1" aria-hidden="true" />
                    </Link>
                  </figure>
                )}
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
