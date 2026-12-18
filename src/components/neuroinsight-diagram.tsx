"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type Stage = { title: string; detail: string };

const inference: Stage[] = [
  { title: "MRI upload", detail: "JPG, PNG or BMP, resized to 224×224" },
  { title: "ResNet50", detail: "Frozen; conv3, conv4 and conv5 stages" },
  { title: "Pooling", detail: "Average + max, 7,168-D descriptor" },
  { title: "RBF SVM", detail: "Platt-scaled probabilities" },
  { title: "Result", detail: "Class, 4 probabilities, warning level" },
];

const classes = ["Glioma", "Meningioma", "Pituitary tumour", "No tumour"];

/** Animated signal travelling along a pipeline of stages. */
function Pipeline({ stages, compact }: { stages: Stage[]; compact?: boolean }) {
  const reduce = useReducedMotion();
  // Decide after mount so the server and first client render match.
  const [animate, setAnimate] = useState(false);
  useEffect(() => setAnimate(!reduce), [reduce]);
  return (
    <div className="relative">
      {/* connecting rail */}
      <div
        aria-hidden="true"
        className="absolute left-[18px] top-4 bottom-4 w-px bg-line sm:left-4 sm:right-4 sm:top-[18px] sm:bottom-auto sm:h-px sm:w-auto"
      />
      {animate && (
        <motion.span
          aria-hidden="true"
          className="absolute left-[15px] top-4 hidden size-[7px] rounded-full bg-teal shadow-[0_0_0_5px_color-mix(in_oklab,var(--teal)_25%,transparent)] sm:block sm:top-[15px]"
          initial={{ left: "1rem" }}
          animate={{ left: ["1rem", "calc(100% - 1.4rem)"] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }}
        />
      )}
      <ol className={cn("relative grid gap-4 sm:gap-3", compact ? "sm:grid-cols-5" : "sm:grid-cols-5")}>
        {stages.map((s, i) => (
          <li key={s.title} className="flex items-start gap-3 sm:flex-col sm:gap-2.5">
            <span
              className={cn(
                "relative z-10 grid size-9 shrink-0 place-items-center rounded-full border bg-background font-mono text-[12px]",
                i === 2 ? "border-teal bg-teal text-background" : "border-line-strong text-muted",
              )}
            >
              {i + 1}
            </span>
            <span>
              <span className="block text-[15px] font-medium leading-tight">{s.title}</span>
              <span className="mt-0.5 block text-[13px] leading-snug text-muted">{s.detail}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function NeuroInsightPipeline() {
  return <Pipeline stages={inference} compact />;
}

/** Full architecture diagram for the project page. */
export function NeuroInsightArchitecture() {
  return (
    <figure className="relative overflow-hidden rounded-xl border border-line bg-surface p-5 sm:p-8">
      <div className="space-y-8">
        <div>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Training</p>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Public MRI dataset", d: "7,200 slices across four classes" },
              { t: "Audit", d: "Duplicates and conflicting labels removed; 6,968 kept" },
              { t: "Group-wise split", d: "70/15/15 by duplicate group: 4,877 / 1,046 / 1,045" },
              { t: "SVM training", d: "Standardised features; meningioma weighted ×2" },
            ].map((s) => (
              <li key={s.t} className="rounded-md border border-line bg-background p-4 transition-colors duration-300 hover:border-teal/60">
                <p className="text-[15px] font-medium">{s.t}</p>
                <p className="mt-1 text-[13px] leading-snug text-muted">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Inference in the web app</p>
          <Pipeline stages={inference} />
        </div>
        <div>
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Output classes</p>
          <ul className="flex flex-wrap gap-2">
            {classes.map((c) => (
              <li key={c} className="rounded-full border border-line px-3 py-1 text-[13px]">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="mt-6 border-t border-line pt-4 text-[13px] text-muted">
        NeuroInsight pipeline. The ResNet50 backbone stays frozen; only the SVM is trained on MRI data. The test split was read once, after the model was frozen.
      </figcaption>
    </figure>
  );
}
