import { twMerge } from "tailwind-merge";

/** Merge conditional Tailwind classes with last-class-wins semantics. */
export function cx(...classes: Array<string | false | null | undefined>) {
  return twMerge(classes.filter(Boolean).join(" "));
}
