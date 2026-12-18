import { ArrowUp, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { Container } from "@/components/section";
import { has } from "@/lib/utils";

export function SiteFooter() {
  return (
    <footer className="no-print relative overflow-hidden border-t border-line">
      <Container className="pb-8 pt-14 sm:pt-20">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <ul className="flex flex-wrap items-center gap-2">
            {has(profile.github) && (
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/s inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm text-muted transition-colors hover:border-ink hover:text-ink"
                >
                  <GithubIcon className="size-4" /> GitHub
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/s:-translate-y-0.5 group-hover/s:translate-x-0.5" aria-hidden="true" />
                </a>
              </li>
            )}
            {has(profile.linkedin) && (
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/s inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm text-muted transition-colors hover:border-ink hover:text-ink"
                >
                  <LinkedinIcon className="size-4" /> LinkedIn
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/s:-translate-y-0.5 group-hover/s:translate-x-0.5" aria-hidden="true" />
                </a>
              </li>
            )}
          </ul>
          <a
            href="#main"
            className="group/top inline-flex items-center gap-3 self-start font-mono text-[12px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink sm:self-auto"
          >
            Back to top
            <span className="grid size-11 place-items-center rounded-full border border-line transition-colors group-hover/top:border-accent group-hover/top:bg-accent group-hover/top:text-accent-ink">
              <ArrowUp className="size-4 transition-transform duration-300 group-hover/top:-translate-y-0.5" aria-hidden="true" />
            </span>
          </a>
        </div>

        <p
          aria-hidden="true"
          className="mt-14 select-none whitespace-nowrap text-center text-[clamp(3rem,13.5vw,15rem)] font-bold leading-[0.8] tracking-[-0.065em] text-outline sm:mt-20"
        >
          {profile.name}
        </p>

        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with Next.js and Tailwind CSS.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em]">{profile.location}</p>
        </div>
      </Container>
    </footer>
  );
}
