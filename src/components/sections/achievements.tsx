import { Award, FileText } from "lucide-react";
import { achievements, certifications } from "@/content/portfolio";
import { Section } from "@/components/section";
import { CertMeta, CertificateViewer } from "@/components/certificate-viewer";
import { Pending } from "@/components/placeholder";
import { Spotlight } from "@/components/spotlight";
import { has, cn } from "@/lib/utils";
import { StaggerItem, StaggerList } from "@/components/motion";

export function Achievements() {
  return (
    <Section id="achievements" index="07" title="Achievements" note="Awards, recognition and verified certificates.">
      <StaggerList className="grid gap-3 md:grid-cols-2 lg:grid-cols-12">
        {achievements.map((a, i) => (
          <StaggerItem key={a.id} className={cn("min-w-0", i === 0 || i === 3 ? "lg:col-span-7" : "lg:col-span-5")}>
            <Spotlight className="flex h-full flex-col rounded-xl border border-line bg-surface p-6 shadow-soft sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-full bg-accent-soft text-accent transition-transform duration-500 group-hover/spot:rotate-12 group-hover/spot:scale-110">
                  <Award className="size-5" aria-hidden="true" />
                </span>
                <span aria-hidden="true" className="font-mono text-[11px] text-muted">
                  {String(i + 1).padStart(2, "0")} / {String(achievements.length).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-10 text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold leading-[1.05] tracking-[-0.04em]">{a.title}</h3>
              {(has(a.issuer) || has(a.date)) && (
                <p className="mt-3 font-mono text-[11.5px] uppercase tracking-[0.14em] text-accent">{[a.issuer, a.date].filter(has).join(", ")}</p>
              )}
              <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-muted">{a.description}</p>
            </Spotlight>
          </StaggerItem>
        ))}
      </StaggerList>

      <div className="mt-24 flex items-end justify-between gap-6 border-b border-line pb-6">
        <h3 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-none tracking-[-0.05em]">
          Certificates<span className="text-accent">.</span>
        </h3>
        <span aria-hidden="true" className="font-mono text-[12px] text-muted">
          {String(certifications.length).padStart(2, "0")}
        </span>
      </div>
      <StaggerList className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c) => (
          <StaggerItem key={c.id} className="min-w-0">
            {has(c.certificate) ? (
              <CertificateViewer cert={c} />
            ) : (
              <div className="flex h-full flex-col">
                <div className="grid aspect-[1.414] place-items-center rounded-md border border-dashed border-line-strong bg-surface-2/40 text-center">
                  <span className="flex flex-col items-center gap-2 text-sm">
                    <FileText className="size-6 text-muted" aria-hidden="true" />
                    <Pending>Certificate to be added</Pending>
                  </span>
                </div>
                <CertMeta cert={c} />
              </div>
            )}
          </StaggerItem>
        ))}
      </StaggerList>
    </Section>
  );
}
