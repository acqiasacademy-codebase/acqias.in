"use client";
import type { HTMLAttributes } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

/** Wrap a group; children marked data-reveal fade in once on scroll. */
export function Reveal({ className, ...p }: HTMLAttributes<HTMLDivElement>) {
  const ref = useScrollReveal<HTMLDivElement>();
  return <div ref={ref} className={className} {...p} />;
}
