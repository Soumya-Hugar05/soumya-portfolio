import Image from "next/image";
import { Download, Printer } from "lucide-react";
import { profile, resume } from "@/content/portfolio";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Placeholder } from "@/components/placeholder";
import { Reveal } from "@/components/motion";

export function ResumeSection() {
  return (
    <Section id="resume" index="08" title="Resume" note="A one-page summary of my education, experience, skills and projects.">
      {resume.available ? (
        <div className="grid items-center gap-12 overflow-hidden rounded-xl border border-line bg-surface p-6 shadow-soft sm:p-10 lg:grid-cols-12 lg:p-14">
          <Reveal className="relative mx-auto w-full max-w-[30rem] lg:col-span-6">
            <div aria-hidden="true" className="absolute inset-0 translate-x-5 translate-y-5 rotate-[4deg] rounded-md border border-line bg-surface-2" />
            <div aria-hidden="true" className="absolute inset-0 translate-x-2.5 translate-y-2.5 rotate-[2deg] rounded-md border border-line bg-background" />
            <a
              href={resume.file}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block -rotate-1 overflow-hidden rounded-md border border-line bg-white shadow-lift transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0 hover:scale-[1.02]"
            >
              <Image
                src="/resume/resume-preview.webp"
                alt={`Preview of ${profile.name}'s resume`}
                width={1075}
                height={1520}
                sizes="(max-width: 768px) 88vw, 480px"
                className="h-auto w-full"
              />
              <span className="sr-only">Open the resume PDF in a new tab</span>
            </a>
          </Reveal>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
              {profile.name}
              <span className="mt-2 block font-serif text-[0.6em] font-normal italic tracking-[-0.01em] text-muted">{profile.headline}</span>
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button asChild size="lg">
                <a href={resume.file} download>
                  <Download className="group-hover/btn:translate-y-0.5" /> Download resume
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={resume.file} target="_blank" rel="noopener noreferrer">
                  <Printer /> Open PDF to print
                </a>
              </Button>
            </div>
            <p className="mt-5 font-mono text-[12px] leading-relaxed text-muted">PDF, A4, one page{resume.updated ? `. Updated ${resume.updated}` : ""}.</p>
          </div>
        </div>
      ) : (
        <Placeholder
          className="aspect-[3/2]"
          label="Resume PDF placeholder"
          hint="Add public/resume/soumya-hugar-resume.pdf and set resume.available to true."
        />
      )}
    </Section>
  );
}
