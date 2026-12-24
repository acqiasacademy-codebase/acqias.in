"use client";
import type { HTMLAttributes } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cx } from "@/utils/cx";

/** BoardUI card recipe: 24px radius, hairline border, primary surface. Add card-pad (or card-pad-lg) for padding. */
export const cardClass = "rounded-card border border-border-button-default bg-background-primary-default";

/** Wrap a group; children marked data-reveal fade in once on scroll. */
export function Reveal({ className, ...p }: HTMLAttributes<HTMLDivElement>) {
  const ref = useScrollReveal<HTMLDivElement>();
  return <div ref={ref} className={className} {...p} />;
}
export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="container-content section-y">
      <div className="section-intro mx-auto max-w-3xl text-center">
        <h2 id={`${id}-title`} className="t-section text-text-primary">{title}</h2>
        {intro && <p className={"t-lead mt-4 text-text-secondary"}>{intro}</p>}
      </div>
      {children}
    </section>
  );
}
