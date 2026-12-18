"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { profile } from "@/content/portfolio";
import { Container, Eyebrow } from "@/components/section";
import { Reveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { has } from "@/lib/utils";

const handle = (url: string) => url.replace(/\/+$/, "").split("/").pop() ?? url;

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function validate(data: { name: string; email: string; message: string }): Errors {
  const e: Errors = {};
  if (data.name.trim().length < 2) e.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) e.email = "Enter a valid email address, like name@company.com.";
  if (data.message.trim().length < 10) e.message = "Write a message of at least 10 characters.";
  return e;
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const data = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      message: String(fd.get("message") ?? ""),
    };
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      const first = Object.keys(errs)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.name.trim()}`);
    const body = encodeURIComponent(`${data.message.trim()}\n\n${data.name.trim()}\n${data.email.trim()}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden py-24 sm:py-32 lg:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="dot-grid mask-radial absolute inset-0 opacity-60" />
        <div
          className="drift-a absolute -bottom-1/3 left-1/2 size-[50rem] -translate-x-1/2 rounded-full opacity-[0.18] dark:opacity-[0.14]"
          style={{ background: "radial-gradient(closest-side, var(--accent), transparent)" }}
        />
      </div>
      <Container>
        <Eyebrow>
          <span className="text-accent">(09)</span>
          <span aria-hidden="true" className="h-px w-10 bg-line-strong" />
          <span>Contact</span>
        </Eyebrow>
        <Reveal>
          <h2 id="contact-title" className="mt-8 max-w-[64rem] text-[clamp(2.1rem,5.4vw,5rem)] font-semibold leading-[0.98] tracking-[-0.05em]">
            I&apos;m looking for software engineering, full-stack, backend and AI/ML opportunities.{" "}
            <span className="font-serif font-normal italic tracking-[-0.02em] text-muted">Email is the fastest way to reach me.</span>
          </h2>
        </Reveal>

        {has(profile.email) && (
          <Reveal delay={0.1} className="mt-12 sm:mt-16">
            <a
              href={`mailto:${profile.email}`}
              className="group/mail inline-flex max-w-full items-center gap-4 border-b-2 border-ink pb-2 text-[clamp(1.35rem,4.2vw,3.4rem)] font-semibold tracking-[-0.04em] transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              <span className="break-all">{profile.email}</span>
              <ArrowUpRight className="size-[0.8em] shrink-0 transition-transform duration-500 group-hover/mail:-translate-y-1 group-hover/mail:translate-x-1" aria-hidden="true" />
            </a>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button size="sm" variant="outline" onClick={copyEmail} aria-live="polite">
                {copied ? <Check /> : <Copy />}
                {copied ? "Email copied" : "Copy email"}
              </Button>
              <Button asChild size="sm" variant="ghost">
                <a href={`mailto:${profile.email}`}>
                  <Mail /> Open in email app
                </a>
              </Button>
            </div>
          </Reveal>
        )}

        <div className="mt-20 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <ul className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {has(profile.linkedin) && (
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/s flex items-center gap-4 rounded-xl border border-line bg-surface/70 p-5 backdrop-blur-sm transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-ink"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-ink text-background">
                    <LinkedinIcon className="size-[18px]" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[16px] font-semibold">LinkedIn</span>
                    <span className="block font-mono text-[12px] text-muted">{handle(profile.linkedin)}</span>
                  </span>
                  <ArrowUpRight className="size-4 text-muted transition-transform duration-300 group-hover/s:-translate-y-0.5 group-hover/s:translate-x-0.5" aria-hidden="true" />
                </a>
              </li>
            )}
            {has(profile.github) && (
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/s flex items-center gap-4 rounded-xl border border-line bg-surface/70 p-5 backdrop-blur-sm transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-ink"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-ink text-background">
                    <GithubIcon className="size-[18px]" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[16px] font-semibold">GitHub</span>
                    <span className="block font-mono text-[12px] text-muted">{handle(profile.github)}</span>
                  </span>
                  <ArrowUpRight className="size-4 text-muted transition-transform duration-300 group-hover/s:-translate-y-0.5 group-hover/s:translate-x-0.5" aria-hidden="true" />
                </a>
              </li>
            )}
          </ul>

          <form
            noValidate
            onSubmit={onSubmit}
            className="rounded-xl border border-line bg-surface/80 p-6 shadow-soft backdrop-blur-sm sm:p-9 lg:col-span-8"
            aria-describedby="contact-help"
          >
            <div className="grid gap-8 sm:grid-cols-2">
              <Field id="name" label="Name" error={errors.name}>
                <Input id="contact-name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "contact-name-error" : undefined} />
              </Field>
              <Field id="email" label="Your email" error={errors.email}>
                <Input id="contact-email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "contact-email-error" : undefined} />
              </Field>
            </div>
            <div className="mt-8">
              <Field id="message" label="Message" error={errors.message}>
                <Textarea id="contact-message" name="message" rows={5} aria-invalid={!!errors.message} aria-describedby={errors.message ? "contact-message-error" : undefined} />
              </Field>
            </div>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button type="submit" size="lg" variant="accent" disabled={!has(profile.email)}>
                <Send className="group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" /> Write email
              </Button>
              <p id="contact-help" className="text-[13px] leading-snug text-muted">
                {opened
                  ? "Your email app should now be open with this message. Press send there to deliver it."
                  : "Opens your email app with this message filled in. Nothing is sent from this page."}
              </p>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={`contact-${id}`} className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
        {label}
      </label>
      {children}
      {error && (
        <p id={`contact-${id}-error`} className="mt-1.5 text-[13px] text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
