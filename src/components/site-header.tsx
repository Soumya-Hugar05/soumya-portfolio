"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { navItems, profile } from "@/content/portfolio";
import { ThemeToggle } from "@/components/theme-toggle";
import { ScrollProgress, ease } from "@/components/motion";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { cn, has } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) {
      setActive("");
      return;
    }
    const els = navItems.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    els.forEach((el) => observer.observe(el));
    const clearAtTop = () => window.scrollY < 200 && setActive("");
    window.addEventListener("scroll", clearAtTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", clearAtTop);
    };
  }, [onHome]);

  // Mobile menu: Escape closes, focus moves in on open and back on close, page does not scroll behind it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => firstLink.current?.focus(), 60);
    const button = menuButton.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      clearTimeout(t);
      button?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <ScrollProgress className="no-print" />
      <header className="no-print fixed inset-x-0 top-0 z-50">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
        >
          Skip to content
        </a>
        <div
          className={cn(
            "mx-auto flex max-w-[88rem] items-center justify-between gap-4 px-4 transition-[padding] duration-500 sm:px-8 lg:px-12",
            scrolled ? "pt-3" : "pt-5",
          )}
        >
          <Link
            href="/"
            className={cn(
              "group flex items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 transition-[background-color,border-color,box-shadow] duration-500",
              scrolled || open ? "border border-line bg-background/75 shadow-soft backdrop-blur-xl" : "border border-transparent",
            )}
            aria-label={`${profile.name}, home`}
          >
            <span className="relative grid size-9 place-items-center overflow-hidden rounded-full bg-ink font-mono text-[12px] font-semibold tracking-tight text-background">
              <span className="transition-transform duration-500 group-hover:-translate-y-[150%]">{profile.initials}</span>
              <span aria-hidden="true" className="absolute translate-y-[150%] transition-transform duration-500 group-hover:translate-y-0">
                {profile.initials}
              </span>
            </span>
            <span className="hidden whitespace-nowrap text-[15px] font-semibold tracking-[-0.01em] sm:inline">{profile.name}</span>
          </Link>

          <nav
            aria-label="Primary"
            className={cn(
              "hidden items-center rounded-full border p-1 transition-[background-color,border-color,box-shadow] duration-500 lg:flex",
              scrolled ? "border-line bg-background/75 shadow-soft backdrop-blur-xl" : "border-line/70 bg-background/40 backdrop-blur-md",
            )}
          >
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative isolate rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors duration-300",
                    isActive ? "text-background" : "text-muted hover:text-ink",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div
            className={cn(
              "flex items-center gap-1 rounded-full p-1 transition-[background-color,border-color,box-shadow] duration-500",
              scrolled || open ? "border border-line bg-background/75 shadow-soft backdrop-blur-xl" : "border border-transparent",
            )}
          >
            <ThemeToggle />
            <button
              ref={menuButton}
              type="button"
              className="relative grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-surface-2 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span aria-hidden="true" className="relative block h-3 w-5">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-[1.5px] w-5 bg-current transition-transform duration-300",
                    open && "translate-y-[5.25px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-[1.5px] w-5 bg-current transition-transform duration-300",
                    open && "-translate-y-[5.25px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            className="no-print fixed inset-0 z-40 flex flex-col bg-background/95 px-5 pb-8 pt-28 backdrop-blur-2xl sm:px-8 lg:hidden"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease }}
          >
            <nav aria-label="Mobile" className="flex-1 overflow-y-auto">
              <ul className="border-t border-line">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    className="border-b border-line"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease, delay: 0.1 + i * 0.045 }}
                  >
                    <a
                      ref={i === 0 ? firstLink : undefined}
                      href={`/#${item.id}`}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "group flex items-baseline gap-4 py-3.5 text-[clamp(2rem,9vw,3.25rem)] font-semibold leading-none tracking-[-0.045em]",
                        active === item.id ? "text-accent" : "text-ink",
                      )}
                    >
                      <span className="w-8 font-mono text-[12px] font-normal tracking-normal text-muted">0{i + 1}</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-2">{item.label}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="mt-6 flex flex-wrap items-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
            >
              {has(profile.github) && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm"
                >
                  <GithubIcon className="size-4" /> GitHub <ArrowUpRight className="size-3.5 text-muted" aria-hidden="true" />
                </a>
              )}
              {has(profile.linkedin) && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm"
                >
                  <LinkedinIcon className="size-4" /> LinkedIn <ArrowUpRight className="size-3.5 text-muted" aria-hidden="true" />
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
