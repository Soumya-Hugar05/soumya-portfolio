import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Download, Mail } from "lucide-react";
import { education, profile, projects, resume } from "@/content/portfolio";
import { Button } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { Container } from "@/components/section";
import { AnimatedName, CountUp, Parallax, Reveal } from "@/components/motion";
import { HeroPhotoFrame } from "@/components/sections/hero-photo";
import { cn, has } from "@/lib/utils";

type Fact = { value: string; label: string; source: string; href: string };

/** Headline facts, read straight from the content file (nothing is retyped here). */
function heroFacts(): Fact[] {
  const facts: Fact[] = [];
  const degree = education[0];
  const cgpa = degree?.details.find((d) => /^CGPA/i.test(d));
  if (degree && cgpa) {
    const [label, value] = cgpa.split(/:\s*/);
    if (value) facts.push({ value, label, source: degree.institution, href: "/#education" });
  }
  const pick = (slug: string, i: number) => {
    const p = projects.find((x) => x.slug === slug);
    const r = p?.results[i];
    if (p && r) facts.push({ value: r.value, label: r.label, source: p.title, href: `/projects/${p.slug}` });
  };
  pick("neuroinsight", 0);
  pick("outbox", 3);
  pick("networks-and-security", 0);
  return facts;
}

export function Hero() {
  const [first, ...rest] = profile.name.split(" ");
  const roles = profile.headline.split("|").map((r) => r.trim());
  const facts = heroFacts();

  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-svh flex-col overflow-hidden pt-28 sm:pt-32">
      {/* Ambient background: masked dot grid, two slow light fields and a hairline frame. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="dot-grid mask-radial absolute inset-0 opacity-70" />
        <div
          className="drift-a absolute -right-[12%] -top-[18%] size-[46rem] rounded-full opacity-[0.22] dark:opacity-[0.16]"
          style={{ background: "radial-gradient(closest-side, var(--accent), transparent)" }}
        />
        <div
          className="drift-b absolute -bottom-[30%] -left-[14%] size-[42rem] rounded-full opacity-[0.16] dark:opacity-[0.12]"
          style={{ background: "radial-gradient(closest-side, var(--teal), transparent)" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
      </div>

      <Container className="flex flex-1 flex-col">
        <div className="grid flex-1 grid-cols-[minmax(0,1fr)_40%] content-center gap-x-5 sm:gap-x-8 lg:grid-cols-12 lg:gap-x-10">
          <Reveal immediate y={10} delay={0.05} className="col-span-2 lg:col-span-8">
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted sm:text-[12px]">
              <span aria-hidden="true" className="pulse-dot size-2 rounded-full bg-accent" />
              {profile.location}
            </p>
          </Reveal>

          <h1
            id="hero-title"
            className="col-span-2 mt-6 text-[clamp(4.1rem,12.4vw,13rem)] font-bold leading-[0.84] tracking-[-0.065em] lg:col-span-8 lg:row-start-2"
          >
            <AnimatedName
              lines={[first, rest.join(" ")]}
              lineClassName={["", "pl-[0.55em] sm:pl-[0.9em]"]}
            />
          </h1>

          <Reveal
            delay={0.65}
            y={14}
            className="col-start-1 row-start-3 mt-8 self-start lg:col-span-8 lg:mt-10"
          >
            <ul
              className="flex flex-col gap-1.5 text-[clamp(1.05rem,2.1vw,1.6rem)] font-medium leading-tight tracking-[-0.02em] lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-4"
              aria-label="Roles"
            >
              {roles.map((r, i) => (
                <li key={r} className="flex items-center gap-4">
                  {i > 0 && (
                    <span aria-hidden="true" className="hidden font-serif text-[1.15em] italic text-accent lg:inline">
                      /
                    </span>
                  )}
                  <span className={cn(i === roles.length - 1 && "font-serif text-[1.12em] font-normal italic tracking-[-0.01em]")}>{r}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="col-start-2 row-start-3 mt-8 lg:col-span-4 lg:col-start-9 lg:row-span-5 lg:row-start-1 lg:mt-0 lg:self-center">
            <Parallax offset={24}>
              <HeroPhotoFrame roles={roles}>
                {has(profile.photo) ? (
                  <Image
                    src={profile.photo}
                    alt={`Portrait of ${profile.name}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 40vw, 420px"
                    className="object-cover object-[50%_20%]"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-3 bg-surface-2/60 p-6 text-center">
                    <span className="text-6xl font-semibold tracking-[-0.04em] text-ink/80">{profile.initials}</span>
                    <span className="rounded-full border border-dashed border-line px-3 py-1 text-[12px] text-muted">
                      Profile photo placeholder
                    </span>
                  </div>
                )}
              </HeroPhotoFrame>
            </Parallax>
          </div>

          <Reveal immediate delay={0.8} y={14} className="col-span-2 row-start-4 mt-8 lg:col-span-6 lg:mt-7">
            <p className="max-w-[36rem] text-[16px] leading-relaxed text-muted sm:text-[17px]">{profile.intro}</p>
          </Reveal>

          <Reveal immediate delay={0.92} y={14} className="col-span-2 row-start-5 mt-8 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <a href="#projects">
                  View projects
                  <ArrowRight className="group-hover/btn:translate-x-1" />
                </a>
              </Button>
              {resume.available ? (
                <Button asChild size="lg" variant="outline">
                  <a href={resume.file} download>
                    <Download className="group-hover/btn:translate-y-0.5" /> Download resume
                  </a>
                </Button>
              ) : (
                <Button asChild size="lg" variant="outline">
                  <a href="#resume">Resume</a>
                </Button>
              )}
              <Button asChild size="lg" variant="ghost">
                <a href="#contact">
                  <Mail /> Contact me
                </a>
              </Button>
              <span aria-hidden="true" className="mx-1 hidden h-6 w-px bg-line sm:block" />
              <div className="flex items-center gap-2">
                {has(profile.github) && (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    title="GitHub"
                    className="group/s relative grid size-12 place-items-center rounded-full border border-line text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-background"
                  >
                    <GithubIcon className="size-[18px] transition-transform duration-300 group-hover/s:scale-110" />
                    <span className="sr-only">GitHub</span>
                  </a>
                )}
                {has(profile.linkedin) && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                    className="group/s relative grid size-12 place-items-center rounded-full border border-line text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-background"
                  >
                    <LinkedinIcon className="size-[17px] transition-transform duration-300 group-hover/s:scale-110" />
                    <span className="sr-only">LinkedIn</span>
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Footer row: scroll cue and headline facts */}
        <Reveal immediate delay={1.05} y={10} className="mt-14 pb-8 sm:mt-16 lg:mt-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <a
              href="#about"
              className="group hidden items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink lg:col-span-2 lg:flex"
            >
              <span className="relative h-14 w-px overflow-hidden bg-line">
                <span className="scroll-cue absolute inset-0 bg-accent" />
              </span>
              Scroll
              <ArrowDown className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            {facts.length > 0 && (
              <ul className="grid grid-cols-2 border-t border-line lg:col-span-10 lg:grid-cols-4">
                {facts.map((f, i) => (
                  <li
                    key={f.label}
                    className={cn(
                      "border-line",
                      i % 2 === 1 && "border-l",
                      i >= 2 && "border-t lg:border-t-0",
                      i === 2 && "lg:border-l",
                    )}
                  >
                    <Link href={f.href} className="group/f block h-full px-3 pb-1 pt-5 transition-colors hover:bg-surface/60 sm:px-5">
                      <span className="flex items-start justify-between gap-2">
                        <span className="text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-none tracking-[-0.04em]">
                          <CountUp value={f.value} />
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 shrink-0 text-muted transition-[transform,color] duration-300 group-hover/f:-translate-y-0.5 group-hover/f:translate-x-0.5 group-hover/f:text-accent"
                        />
                      </span>
                      <span className="mt-2 block text-[13px] leading-snug text-ink/80">{f.label}</span>
                      <span className="mt-1 block font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">{f.source}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
