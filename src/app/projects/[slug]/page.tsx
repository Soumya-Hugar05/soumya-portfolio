import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ExternalLink, ShieldCheck } from "lucide-react";
import { projects, publications } from "@/content/portfolio";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/brand-icons";
import { Placeholder } from "@/components/placeholder";
import { NeuroInsightArchitecture } from "@/components/neuroinsight-diagram";
import { ScreenshotViewer } from "@/components/screenshot-viewer";
import { AnimatedName, CountUp, Reveal } from "@/components/motion";
import { Container } from "@/components/section";
import { ProjectPoster } from "@/components/project-poster";
import { TechIcon } from "@/components/tech-icon";
import { projectHue } from "@/lib/hues";
import { cn } from "@/lib/utils";
import { has } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.title}: ${project.tagline}`;
  return {
    title,
    description: project.overview,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title, description: project.overview, url: `/projects/${project.slug}`, type: "article" },
  };
}

function Block({ id, n, title, children }: { id: string; n: number; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 border-t border-line py-12 sm:py-16">
      <h2 id={`${id}-h`} className="flex items-baseline gap-4 text-[clamp(1.6rem,2.8vw,2.4rem)] font-semibold leading-none tracking-[-0.045em]">
        <span aria-hidden="true" className="font-mono text-[12px] font-normal tracking-normal text-hue">
          {String(n).padStart(2, "0")}
        </span>
        {title}
      </h2>
      <Reveal className="mt-8 min-w-0">{children}</Reveal>
    </section>
  );
}

function Bullets({ items, columns }: { items: string[]; columns?: boolean }) {
  return (
    <ol className={cn("grid gap-px overflow-hidden rounded-lg border border-line bg-line", columns && "md:grid-cols-2")}>
      {items.map((i, k) => (
        <li key={i} className="flex gap-4 bg-background p-4 text-[16px] leading-relaxed sm:p-5">
          <span aria-hidden="true" className="pt-1 font-mono text-[11px] text-hue">
            {String(k + 1).padStart(2, "0")}
          </span>
          <span>{i}</span>
        </li>
      ))}
      {columns && items.length % 2 === 1 && <li aria-hidden="true" className="hidden bg-background md:block" />}
    </ol>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const paper = project.relatedResearch ? publications.find((p) => p.projectSlug === project.slug) : undefined;
  const isCaseStudy = project.kind === "Internship case study";
  const shots = project.screenshots.filter((s) => has(s.src));
  const cover = shots.find((s) => !s.src.includes("architecture")) ?? shots[0];
  const pad = (n: number) => String(n).padStart(2, "0");

  const blocks: { id: string; title: string; node: React.ReactNode }[] = [];
  blocks.push({ id: "overview", title: "Overview", node: <p className="max-w-[46rem] text-[clamp(1.2rem,1.7vw,1.45rem)] leading-[1.55] tracking-[-0.01em]">{project.overview}</p> });
  blocks.push({
    id: "problem",
    title: "Problem",
    node: <p className="max-w-[46rem] border-l-2 border-hue pl-6 text-[17px] leading-[1.75] text-ink/85">{project.problem}</p>,
  });
  blocks.push({
    id: "solution",
    title: "Solution",
    node: <p className="max-w-[46rem] border-l-2 border-ink pl-6 text-[17px] leading-[1.75] text-ink/85">{project.solution}</p>,
  });
  if (project.objectives && project.objectives.length > 0) blocks.push({ id: "objectives", title: "Objectives", node: <Bullets items={project.objectives} columns /> });
  blocks.push({
    id: "contributions",
    title: isCaseStudy ? "My contributions" : "What I built",
    node:
      project.contributions.length > 0 ? (
        <Bullets items={project.contributions} columns />
      ) : (
        <Placeholder icon={false} label="Contribution details to be added" className="max-w-[42rem] items-start text-left" />
      ),
  });
  if (project.features.length > 0) blocks.push({ id: "features", title: "Implemented features", node: <Bullets items={project.features} columns /> });
  if (project.futureEnhancements.length > 0)
    blocks.push({
      id: "planned",
      title: "Planned enhancements",
      node: (
        <>
          <p className="mb-4 inline-flex rounded-full border border-dashed border-line-strong px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Not built yet.</p>
          <Bullets items={project.futureEnhancements} />
        </>
      ),
    });
  if (project.demoVideo)
    blocks.push({
      id: "demo",
      title: "Demo",
      node: (
        <figure>
          <video
            controls
            preload="metadata"
            playsInline
            poster={project.demoVideo.poster}
            className="aspect-video w-full rounded-lg border border-line bg-black shadow-lift"
          >
            <source src={project.demoVideo.src} type="video/mp4" />
            Your browser can&apos;t play this video.
          </video>
          <figcaption className="mt-3 font-mono text-[12px] text-muted">{project.demoVideo.caption}</figcaption>
        </figure>
      ),
    });
  if (project.diagram === "neuroinsight") blocks.push({ id: "architecture", title: "Architecture", node: <NeuroInsightArchitecture /> });
  if (project.screenshots.length > 0)
    blocks.push({
      id: "screenshots",
      title: "Screenshots",
      node: (
        <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2">
          {project.screenshots.map((s, i) => (
            <li key={s.caption} className={cn(i === 0 && project.screenshots.length % 2 === 1 && "sm:col-span-2")}>
              {has(s.src) ? <ScreenshotViewer shot={s} /> : <Placeholder className="aspect-[16/10]" label={`Screenshot placeholder: ${s.caption}`} />}
            </li>
          ))}
        </ul>
      ),
    });
  blocks.push({
    id: "technology",
    title: "Technology",
    node:
      project.stack.length > 0 ? (
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
          {project.stack.map((s) => (
            <li
              key={s}
              className="group/tech flex items-center gap-3 rounded-md border border-line bg-surface px-3.5 py-3 text-[14px] font-medium transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-hue/60"
            >
              <TechIcon name={s} className="size-[18px]" />
              <span className="min-w-0">{s}</span>
            </li>
          ))}
        </ul>
      ) : (
        <Placeholder icon={false} label="Technology list to be added" className="max-w-[42rem] items-start text-left" />
      ),
  });
  if (paper)
    blocks.push({
      id: "research",
      title: "Research",
      node: (
        <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
          <p className="max-w-[46rem] font-serif text-[clamp(1.4rem,2.2vw,1.9rem)] leading-snug">{paper.title}</p>
          <p className="mt-3 font-mono text-[12px] text-muted">
            {paper.venueShort}, {has(paper.status) ? paper.status : "publication status to be confirmed"}
          </p>
          <Link href="/#research" className="group/l mt-5 inline-flex items-center gap-2 text-sm font-medium">
            <span className="link-sweep">See the research section</span>
            <ArrowRight className="size-4 text-hue transition-transform duration-300 group-hover/l:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      ),
    });

  return (
    <article className={cn("relative pb-10", projectHue(project.slug, index))}>
      {/* Case-study hero */}
      <header className="relative isolate overflow-hidden pt-28 sm:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="dot-grid mask-radial absolute inset-0 opacity-60" />
          <div className="absolute -right-[10%] -top-[20%] size-[44rem] rounded-full opacity-25" style={{ background: "radial-gradient(closest-side, var(--hue), transparent)" }} />
        </div>
        <Container>
          <Link href="/#projects" className="no-print group/b inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-muted hover:text-ink">
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover/b:-translate-x-1" aria-hidden="true" /> All projects
          </Link>
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                <span className="text-hue">
                  {pad(index + 1)} / {pad(projects.length)}
                </span>
                <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
                {project.kind}
              </p>
              <h1 className="mt-5 text-[clamp(3.25rem,10vw,9rem)] font-bold leading-[0.86] tracking-[-0.065em]">
                <AnimatedName lines={[project.title]} />
              </h1>
              <p className="mt-6 max-w-[44rem] font-serif text-[clamp(1.35rem,2.4vw,2rem)] italic leading-snug text-ink/85">{project.tagline}</p>
            </div>
            {(has(project.githubUrl) || has(project.liveUrl) || has(project.companyUrl)) && (
              <div className="no-print flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                {has(project.githubUrl) && (
                  <Button asChild variant="outline">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <GithubIcon /> View code on GitHub
                    </a>
                  </Button>
                )}
                {has(project.liveUrl) && (
                  <Button asChild>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink /> {project.liveLabel ?? "Open live demo"}
                    </a>
                  </Button>
                )}
                {has(project.companyUrl) && (
                  <Button asChild variant="outline">
                    <a href={project.companyUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink /> Company website
                    </a>
                  </Button>
                )}
              </div>
            )}
          </div>

          <Reveal delay={0.4} className="mt-14 sm:mt-20">
            <div className="relative overflow-hidden rounded-xl border border-line bg-hue-soft shadow-lift">
              {cover ? (
                <div className="relative p-3 sm:p-8 lg:p-12">
                  <div aria-hidden="true" className="line-grid absolute inset-0 opacity-50" />
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    width={1280}
                    height={720}
                    priority
                    sizes="(max-width: 1440px) 92vw, 1300px"
                    className="relative mx-auto h-auto w-full max-w-[72rem] rounded-md border border-line shadow-lift"
                  />
                </div>
              ) : (
                <ProjectPoster slug={project.slug} title={project.title} size="lg" className="aspect-[16/9] w-full sm:aspect-[21/9]" />
              )}
            </div>
          </Reveal>
        </Container>
      </header>

      {/* Results */}
      {project.results.length > 0 && (
        <Container className="mt-14 sm:mt-20">
          <dl className={cn("grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line", project.results.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3", project.results.length === 1 && "grid-cols-1 lg:grid-cols-1")}>
            {project.results.map((r) => (
              <div key={r.label} className="bg-background p-5 sm:p-8">
                <dd className="text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-none tracking-[-0.055em] text-hue">
                  <CountUp value={r.value} />
                </dd>
                <dt className="mt-3 text-[14px] leading-snug text-muted">{r.label}</dt>
              </div>
            ))}
          </dl>
          {project.resultsNote && <p className="mt-5 max-w-[56rem] font-mono text-[12px] leading-relaxed text-muted">{project.resultsNote}</p>}
        </Container>
      )}

      <Container className="mt-14 sm:mt-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <aside className="no-print hidden lg:col-span-3 lg:block">
            <nav aria-label="On this page" className="sticky top-28">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{project.title}</p>
              <ol className="mt-5 space-y-1 border-l border-line">
                {blocks.map((b, i) => (
                  <li key={b.id}>
                    <a href={`#${b.id}`} className="group/t -ml-px flex items-baseline gap-3 border-l border-transparent py-1.5 pl-4 text-[14px] text-muted transition-colors hover:border-hue hover:text-ink">
                      <span className="font-mono text-[10.5px] text-line-strong group-hover/t:text-hue">{pad(i + 1)}</span>
                      {b.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
          <div className="min-w-0 lg:col-span-9">
            {project.confidentialityNote && (
              <p className="mb-10 flex max-w-[46rem] gap-3 rounded-lg border border-line bg-surface p-5 text-[15px] leading-relaxed text-muted">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-hue" aria-hidden="true" />
                {project.confidentialityNote}
              </p>
            )}
            {blocks.map((b, i) => (
              <Block key={b.id} id={b.id} n={i + 1} title={b.title}>
                {b.node}
              </Block>
            ))}
          </div>
        </div>
      </Container>

      {/* Project navigation */}
      <Container className="no-print mt-16">
        <nav aria-label="Next project" className="grid gap-3 md:grid-cols-[1fr_2fr]">
          <Link href={`/projects/${prev.slug}`} className={cn("group/p flex flex-col justify-between rounded-xl border border-line p-6 transition-colors duration-500 hover:border-ink sm:p-8", projectHue(prev.slug))}>
            <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              <ArrowLeft className="size-4 transition-transform duration-300 group-hover/p:-translate-x-1" aria-hidden="true" /> Previous
            </span>
            <span className="mt-8 block text-[clamp(1.5rem,2.6vw,2.25rem)] font-semibold leading-none tracking-[-0.045em] transition-colors group-hover/p:text-hue">{prev.title}</span>
          </Link>
          <Link href={`/projects/${next.slug}`} className={cn("group/n relative isolate flex flex-col justify-between overflow-hidden rounded-xl border border-line p-6 sm:p-10", projectHue(next.slug))}>
            <span aria-hidden="true" className="absolute inset-0 -z-10 origin-left scale-x-0 bg-hue-soft transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/n:scale-x-100" />
            <span className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Next project
              <ArrowRight className="size-5 transition-transform duration-500 group-hover/n:translate-x-1 group-hover/n:text-hue" aria-hidden="true" />
            </span>
            <span className="mt-8 block text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[0.88] tracking-[-0.06em] transition-colors group-hover/n:text-hue">{next.title}</span>
            <span className="mt-3 block text-[15px] text-muted">{next.tagline}</span>
          </Link>
        </nav>
      </Container>
    </article>
  );
}
