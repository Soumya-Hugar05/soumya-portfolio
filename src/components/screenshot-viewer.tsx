"use client";

import Image from "next/image";
import type { Screenshot } from "@/content/types";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

/** A screenshot thumbnail that opens full size in a dialog. */
export function ScreenshotViewer({ shot }: { shot: Screenshot }) {
  return (
    <Dialog>
      <figure>
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label={`Enlarge screenshot: ${shot.caption}`}
            className="group/shot block w-full cursor-zoom-in overflow-hidden rounded-lg border border-line bg-surface shadow-soft transition-[border-color,box-shadow] duration-500 hover:border-line-strong hover:shadow-lift"
          >
            <Image src={shot.src} alt={shot.alt} width={1280} height={720} sizes="(max-width: 640px) 92vw, 620px" className="h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/shot:scale-[1.03]" />
          </button>
        </DialogTrigger>
        <figcaption className="mt-3 text-[13.5px] leading-snug text-muted">{shot.caption}</figcaption>
      </figure>
      <DialogContent className="w-[min(96vw,84rem)]">
        <DialogTitle className="pr-10 text-base font-semibold">{shot.caption}</DialogTitle>
        <DialogDescription className="sr-only">{shot.alt}</DialogDescription>
        <Image src={shot.src} alt={shot.alt} width={1280} height={720} sizes="96vw" className="mt-4 h-auto w-full rounded-md border border-line" />
      </DialogContent>
    </Dialog>
  );
}
