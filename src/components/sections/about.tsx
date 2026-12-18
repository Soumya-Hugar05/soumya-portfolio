import { about, education, profile } from "@/content/portfolio";
import { Section } from "@/components/section";
import { Reveal } from "@/components/motion";

export function About() {
  const degree = education[0];
  const [lead, ...body] = about;
  const facts = [
    { label: "Studying", value: `B.E. Computer Science, ${degree.period}` },
    { label: "Based in", value: profile.location },
    { label: "Open to", value: "Software engineering, full-stack, backend and AI/ML roles" },
  ];

  return (
    <Section id="about" index="01" title="About">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <aside className="order-2 lg:order-1 lg:col-span-3">
          <Reveal className="lg:sticky lg:top-28">
            <dl className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3 lg:grid-cols-1">
              {facts.map((f, i) => (
                <div key={f.label} className="bg-background p-5">
                  <dt className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    {f.label}
                    <span aria-hidden="true" className="text-accent">
                      0{i + 1}
                    </span>
                  </dt>
                  <dd className="mt-3 text-[16px] font-medium leading-snug">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </aside>

        <div className="order-1 lg:order-2 lg:col-span-9 lg:pl-6 xl:pl-12">
          <Reveal>
            <p className="relative text-[clamp(1.5rem,2.9vw,2.6rem)] font-medium leading-[1.18] tracking-[-0.03em] text-ink">
              <span aria-hidden="true" className="absolute -left-1 -top-6 select-none font-serif text-[5rem] leading-none text-accent/70 sm:-left-10 sm:-top-4">
                “
              </span>
              {lead}
            </p>
          </Reveal>
          <div aria-hidden="true" className="hairline-x my-12 h-px w-full sm:my-16" />
          <Reveal delay={0.1}>
            <div className="gap-12 text-[16.5px] leading-[1.75] text-ink/80 md:columns-2 [&>p]:mb-6 [&>p]:break-inside-avoid">
              {body.map((p, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[4.4rem] first-letter:leading-[0.8] first-letter:text-accent"
                      : undefined
                  }
                >
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
