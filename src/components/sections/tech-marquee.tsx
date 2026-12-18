import { skillGroups } from "@/content/portfolio";
import { TechIcon } from "@/components/tech-icon";

/** A slow ribbon of every technology from the skills list. Decorative: the Skills section is the accessible source. */
export function TechMarquee() {
  const all = skillGroups.flatMap((g) => g.skills);
  const row = (
    <ul className="flex shrink-0 items-center">
      {all.map((s, i) => (
        <li key={`${s}-${i}`} className="group/tech flex items-center gap-3 px-6 text-[15px] font-medium tracking-[-0.01em] text-ink/80 sm:text-[17px]">
          <TechIcon name={s} className="size-[18px]" />
          <span className="whitespace-nowrap">{s}</span>
          <span className="ml-6 font-serif text-xl italic text-accent">✶</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div aria-hidden="true" className="marquee relative overflow-hidden border-y border-line bg-surface/60 py-5">
      <div className="marquee-track flex w-max">
        {row}
        {row}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}
