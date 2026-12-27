import type { ReactNode } from "react";
export { Reveal } from "./Reveal";

/** One card recipe for the whole page: 24px radius, hairline border, white surface. Add card-pad for padding. */
export const cardClass = "rounded-card border border-border-button-default bg-background-primary-default";

export function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`mb-4 inline-flex items-center gap-[9px] text-xs font-bold uppercase tracking-[0.13em] ${light ? "text-text-white/80" : "text-accent-600"}`}>
      <span aria-hidden className="h-0.5 w-[22px] bg-spark" />{children}
    </p>
  );
}

/** The single section header used by every section: eyebrow, title, short lead, optional right-hand action. */
export function SectionHeader({ titleId, eyebrow, title, intro, action }: { titleId: string; eyebrow?: string; title: string; intro?: string; action?: ReactNode }) {
  return (
    <div className="section-intro flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-[760px]">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 id={titleId} className="t-section text-text-primary">{title}</h2>
        {intro && <p className="t-lead mt-4 max-w-[560px] text-text-secondary">{intro}</p>}
      </div>
      {action}
    </div>
  );
}

export function Section({ id, eyebrow, title, intro, action, children }: { id: string; eyebrow?: string; title: string; intro?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="container-content section-y">
      <SectionHeader titleId={`${id}-title`} eyebrow={eyebrow} title={title} intro={intro} action={action} />
      {children}
    </section>
  );
}
