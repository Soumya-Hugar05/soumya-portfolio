import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** True when a content value has been filled in. */
export function has(value: string | undefined | null): value is string {
  return typeof value === "string" && value.trim().length > 0;
}
