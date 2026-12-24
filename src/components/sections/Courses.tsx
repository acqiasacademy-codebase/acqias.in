import { RiCheckLine } from "@remixicon/react";
import { ButtonLink } from "@/components/base/buttons/button";
import { Reveal, Section } from "@/components/ui";
import type { Course } from "@/types";

const date = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "UTC" });

export function Courses({ courses }: { courses: Course[] }) {
  // Put the featured programme in the middle on desktop (first on mobile).
  const ordered = courses.filter((c) => !c.featured);
  ordered.splice(Math.floor(courses.length / 2), 0, ...courses.filter((c) => c.featured));
  return (
    <Section id="courses" title="Courses and upcoming batches" intro="Pick the programme that matches your exam stage. Dates below are sample data.">
      <Reveal className="grid gap-5 md:grid-cols-3">
        {ordered.map((c) => (
          <article key={c.id} data-reveal className={`flex flex-col rounded-card border card-pad ${c.featured ? "border-accent-500 bg-linear-to-b from-accent-100 via-accent-50 to-background-primary-default max-md:order-first" : "border-accent-200 bg-background-primary-default"}`}>
            <p className="w-fit rounded-full border border-border-button-default bg-background-secondary-default px-3 py-1 t-label font-semibold text-text-secondary">{c.exam}</p>
            <h3 className="mt-4 t-card-title text-text-primary">{c.title}</h3>
            <p className="mt-2 t-copy text-text-secondary">{c.summary}</p>
            <ul className="my-6 space-y-2 t-copy text-text-primary">
              {c.highlights.map((h) => <li key={h} className="flex gap-2"><RiCheckLine aria-hidden className="size-5 shrink-0 text-accent-600" />{h}</li>)}
            </ul>
            <dl className="mt-auto space-y-1 border-t border-separator-border pt-4 t-copy">
              {c.batches.map((b) => <div key={b.id} className="flex justify-between gap-3"><dt className="text-text-secondary">Next batch</dt><dd>{date.format(new Date(b.startDate))}, {b.mode}</dd></div>)}
              <div className="flex justify-between gap-3"><dt className="text-text-secondary">Duration</dt><dd>{c.duration}</dd></div>
            </dl>
            <ButtonLink href="#counselling" variant="secondary" className="mt-5">Ask about this course</ButtonLink>
          </article>
        ))}
      </Reveal>
    </Section>
  );
}
