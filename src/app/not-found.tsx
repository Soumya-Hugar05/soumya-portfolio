import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center px-5 pt-24">
      <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-accent">404</p>
      <h1 className="mt-4 text-[clamp(2.5rem,7vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]">This page doesn&apos;t exist</h1>
      <p className="mt-3 text-muted">The link may be out of date. Go back to the homepage to find projects, experience and contact details.</p>
      <Button asChild className="mt-6">
        <Link href="/">Go to homepage</Link>
      </Button>
    </div>
  );
}
