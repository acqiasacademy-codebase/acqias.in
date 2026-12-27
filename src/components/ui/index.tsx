import type { ReactNode } from "react";
export { Reveal } from "./Reveal";

/** Static, low-elevation card recipe: borders and surfaces provide hierarchy. */
export const cardClass = "rounded-card border border-border-button-default bg-background-primary-default";

/** Consistent section heading with an optional short introduction and action. */
export function SectionHeader({
  titleId,
  title,
  intro,
  action,
}: {
  titleId: string;
  title: string;
  intro?: string;
  action?: ReactNode;
}) {
  return (
    <div className="section-intro flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
      <div className="max-w-[760px]">
        <h2 id={titleId} className="t-section text-text-primary">{title}</h2>
        {intro && <p className="t-lead mt-3 max-w-[620px] text-text-secondary sm:mt-4">{intro}</p>}
      </div>
      {action}
    </div>
  );
}

export function Section({
  id,
  title,
  intro,
  action,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="container-content section-y">
      <SectionHeader titleId={`${id}-title`} title={title} intro={intro} action={action} />
      {children}
    </section>
  );
}
