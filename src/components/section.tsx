import { cn } from "@/lib/utils";
import { MaskedText, Reveal } from "@/components/motion";

/** Shared page container: wide editorial measure with responsive gutters. */
export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-12", className)}>{children}</div>;
}

/** Small monospace label, e.g. "(04) — Projects". */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted", className)}>
      {children}
    </p>
  );
}

/**
 * Editorial section header: index and kicker, an oversized title revealed
 * word by word, and the section note set against the title's baseline.
 */
export function SectionHeading({
  id,
  index,
  title,
  note,
  className,
}: {
  id: string;
  index: string;
  title: string;
  note?: string;
  className?: string;
}) {
  return (
    <header className={cn("grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10", className)}>
      <div className="lg:col-span-7">
        <Eyebrow>
          <span className="text-accent">({index})</span>
          <span aria-hidden="true" className="h-px w-10 bg-line-strong" />
          <span>{title}</span>
        </Eyebrow>
        <h2
          id={`${id}-title`}
          className="mt-5 text-[clamp(3rem,8.5vw,7.25rem)] font-semibold leading-[0.88] tracking-[-0.055em]"
        >
          <MaskedText text={title} />
          <span aria-hidden="true" className="text-accent">.</span>
        </h2>
      </div>
      {note && (
        <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.15}>
          <p className="max-w-md text-[16px] leading-relaxed text-muted lg:pb-3">{note}</p>
        </Reveal>
      )}
    </header>
  );
}

export function Section({
  id,
  index,
  title,
  note,
  children,
  className,
  headingClassName,
}: {
  id: string;
  index: string;
  title: string;
  note?: string;
  children: React.ReactNode;
  className?: string;
  headingClassName?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("relative py-20 sm:py-28 lg:py-32", className)}>
      <Container>
        <SectionHeading id={id} index={index} title={title} note={note} className={headingClassName} />
        <div className="mt-14 min-w-0 sm:mt-20">{children}</div>
      </Container>
    </section>
  );
}
