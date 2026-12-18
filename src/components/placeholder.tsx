import { cn } from "@/lib/utils";
import { ImageIcon } from "lucide-react";

/** A clearly labelled placeholder for content still to be supplied. */
export function Placeholder({
  label,
  hint,
  className,
  icon = true,
}: {
  label: string;
  hint?: string;
  className?: string;
  icon?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-1.5 rounded-md border border-dashed border-line bg-surface-2/50 p-4 text-center",
        className,
      )}
    >
      {icon && <ImageIcon className="size-5 text-muted" aria-hidden="true" />}
      <p className="text-sm font-medium text-muted">{label}</p>
      {hint && <p className="text-[13px] text-muted/80">{hint}</p>}
    </div>
  );
}

/** Inline "to be added" text for small missing values like dates. */
export function Pending({ children }: { children: React.ReactNode }) {
  return <span className="italic text-muted/80">{children}</span>;
}
