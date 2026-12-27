import { RiBuilding4Line, RiCheckLine, RiFlashlightLine, RiGovernmentLine, RiSeedlingLine, RiTimeLine } from "@remixicon/react";
import type { ComponentType } from "react";
import { ButtonLink } from "@/components/base/buttons/button";
import { Reveal, Section, cardClass } from "@/components/ui";
import type { Course } from "@/types";

const icons: Record<string, ComponentType<{ className?: string }>> = { upsc: RiGovernmentLine, opsc: RiBuilding4Line, crash: RiFlashlightLine, foundation: RiSeedlingLine };

export function Courses({ courses }: { courses: Course[] }) {
  return (
    <Section id="courses" eyebrow="Courses" title="Programmes for every stage" intro="All courses run in offline, online or hybrid mode.">
      <Reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {courses.map((c) => {
          const Icon = icons[c.id] ?? RiGovernmentLine;
          return (
            <article key={c.id} data-reveal className={`shadow-float group flex flex-col card-pad transition duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${c.featured ? "rounded-card border border-accent-500 bg-linear-to-b from-accent-100 via-accent-50 to-background-primary-default" : cardClass}`}>
              <span aria-hidden className={`grid size-12 place-items-center rounded-media ${c.featured ? "bg-accent-600 text-text-white" : "bg-accent-50 text-accent-600"}`}><Icon className="size-6" /></span>
              <p className="t-label mt-5 w-fit rounded-full bg-accent-50 px-3 py-1 font-semibold text-accent-600">{c.exam}</p>
              <h3 className="t-card-title mt-3 text-text-primary">{c.title}</h3>
              <p className="t-copy mt-2 text-text-secondary">{c.summary}</p>
              <ul className="t-copy my-6 space-y-2 text-text-primary">
                {c.highlights.map((h) => <li key={h} className="flex gap-2"><RiCheckLine aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-600" />{h}</li>)}
              </ul>
              <p className="t-copy mt-auto flex items-center gap-2 border-t border-separator-border pt-4 font-semibold text-text-primary"><RiTimeLine aria-hidden className="size-5 text-accent-600" />{c.duration}</p>
              <ButtonLink href="#counselling" variant={c.featured ? "primary" : "secondary"} className="mt-5">Ask about this course</ButtonLink>
            </article>
          );
        })}
      </Reveal>
    </Section>
  );
}
