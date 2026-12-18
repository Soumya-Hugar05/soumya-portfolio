"use client";

import Image from "next/image";
import { Eye, ExternalLink, FileText } from "lucide-react";
import type { Certification } from "@/content/types";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { siFreecodecamp } from "simple-icons";
import { has } from "@/lib/utils";

const logos = { freecodecamp: siFreecodecamp } as const;

/** Official issuer mark (from Simple Icons), in the current text colour so it works in both themes. */
function IssuerLogo({ logo }: { logo: NonNullable<Certification["logo"]> }) {
  const icon = logos[logo];
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label={icon.title} className="size-4 shrink-0 fill-current">
      <path d={icon.path} />
    </svg>
  );
}

/** Certificate card: thumbnail that opens the full certificate in a dialog. */
export function CertificateViewer({ cert }: { cert: Certification }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`View certificate: ${cert.title}`}
          className="group/cert flex h-full w-full flex-col text-left"
        >
          <span className="relative block aspect-[1.414] overflow-hidden rounded-md border border-line bg-white">
            {cert.preview ? (
              <Image
                src={cert.preview}
                alt=""
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 400px"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cert:scale-[1.06]"
              />
            ) : (
              <span className="grid h-full place-items-center bg-surface-2 text-muted">
                <FileText className="size-8" aria-hidden="true" />
              </span>
            )}
            <span className="absolute inset-0 grid place-items-center bg-ink/0 transition-colors duration-500 group-hover/cert:bg-ink/35">
              <span className="inline-flex translate-y-3 items-center gap-2 rounded-full bg-background px-4 py-2 text-[13px] font-medium text-ink opacity-0 shadow-soft transition-[opacity,transform] duration-500 group-hover/cert:translate-y-0 group-hover/cert:opacity-100">
                <Eye className="size-4" aria-hidden="true" /> View
              </span>
            </span>
          </span>
          <CertMeta cert={cert} />
        </button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle className="pr-12 text-xl font-semibold tracking-[-0.02em]">{cert.title}</DialogTitle>
        <DialogDescription className="mt-1 text-sm text-muted">
          {cert.issuer}
          {cert.date ? `, ${cert.date}` : ""}
          {cert.credentialId ? `. Credential ID ${cert.credentialId}` : ""}
        </DialogDescription>
        <div className="mt-5 overflow-hidden rounded-md border border-line bg-white">
          {cert.preview ? (
            <Image
              src={cert.preview}
              alt={`${cert.title} certificate from ${cert.issuer}`}
              width={1400}
              height={990}
              sizes="(max-width: 900px) 94vw, 900px"
              className="h-auto w-full"
            />
          ) : (
            <iframe src={cert.certificate} title={cert.title} className="h-[70vh] w-full" />
          )}
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button asChild variant="outline" size="sm">
            <a href={cert.certificate} target="_blank" rel="noopener noreferrer">
              <FileText /> {cert.certificate.toLowerCase().endsWith(".pdf") ? "Open PDF" : "Open certificate"}
            </a>
          </Button>
          {cert.verifyUrl && (
            <Button asChild variant="ghost" size="sm">
              <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer">
                Verify with issuer <ExternalLink />
              </a>
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function CertMeta({ cert }: { cert: Certification }) {
  return (
    <span className="mt-4 block">
      <span className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
        {cert.kind && <span className="rounded-full bg-surface-2 px-2 py-0.5 normal-case tracking-normal text-ink/80">{cert.kind}</span>}
        {has(cert.date) && <span>{cert.date}</span>}
      </span>
      <span className="mt-2 block text-[16px] font-semibold leading-snug tracking-[-0.01em]">{cert.title}</span>
      <span className="mt-1 flex items-center gap-2 text-[14px] text-muted">
        {cert.logo && <IssuerLogo logo={cert.logo} />}
        {cert.issuer}
      </span>
    </span>
  );
}
