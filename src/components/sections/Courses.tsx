import {
  RiBookOpenLine,
  RiFlashlightLine,
  RiGovernmentLine,
  RiSeedlingLine,
  RiTimeLine,
} from "@remixicon/react";
import type { ComponentType } from "react";
import { ButtonLink } from "@/components/base/buttons/button";
import { Reveal, Section, cardClass } from "@/components/ui";
import type { Course } from "@/types";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  "ocs-fundamental": RiGovernmentLine,
  crash: RiFlashlightLine,
  foundation: RiSeedlingLine,
  "ocs-mentorship": RiBookOpenLine,
  "test-series": RiTimeLine,
};

type CourseCardProps = { course: Course; featured?: boolean };

function CourseCard({ course, featured = false }: CourseCardProps) {
  const Icon = icons[course.id] ?? RiGovernmentLine;

  return (
    <article
      data-reveal
      className={`flex h-full min-w-0 flex-col rounded-card p-5 sm:p-6 lg:p-7 ${
        featured
          ? "border border-neutral-800 bg-neutral-900 text-white"
          : `${cardClass} text-text-primary`
      }`}
    >
      <span
        aria-hidden
        className={`grid size-11 place-items-center rounded-media sm:size-12 ${
          featured ? "bg-white/12 text-white" : "bg-background-secondary-default text-accent-600"
        }`}
      >
        <Icon className="size-5 sm:size-6" />
      </span>
      <p
        className={`t-label mt-4 font-semibold uppercase tracking-[0.08em] sm:mt-5 ${
          featured ? "text-white/75" : "text-text-secondary"
        }`}
      >
        {course.exam}
      </p>
      <h3 className="t-card-title mt-2.5 sm:mt-3">{course.title}</h3>
      <p className={`t-copy mt-2 ${featured ? "text-white/85" : "text-text-secondary"}`}>
        {course.summary}
      </p>
      <ul
        className={`t-copy my-5 divide-y sm:my-6 ${
          featured ? "divide-white/20 text-white" : "divide-separator-border text-text-primary"
        }`}
      >
        {course.highlights.map((highlight) => (
          <li key={highlight} className="py-2.5 first:pt-0 last:pb-0">
            {highlight}
          </li>
        ))}
      </ul>
      <p
        className={`t-copy mt-auto flex items-center gap-2 border-t pt-4 font-semibold ${
          featured ? "border-white/20 text-white" : "border-separator-border text-text-primary"
        }`}
      >
        <RiTimeLine
          aria-hidden
          className={`size-5 ${featured ? "text-white" : "text-accent-600"}`}
        />
        {course.duration}
      </p>
      {featured ? (
        <ButtonLink
          href="#counselling"
          variant="primary"
          className="featured-course-cta mt-5 w-full self-center sm:max-w-[320px]"
        >
          Ask about this course
        </ButtonLink>
      ) : (
        <ButtonLink href="#counselling" variant="secondary" className="mt-5 w-full">
          Ask about this course
        </ButtonLink>
      )}
    </article>
  );
}

export function Courses({ courses }: { courses: Course[] }) {
  const featuredCourse = courses.find((course) => course.featured) ?? courses[0];
  const secondaryCourses = courses.filter((course) => course.id !== featuredCourse?.id);

  return (
    <Section
      id="courses"
      title="Programmes for every stage"
      intro="OCS courses are available in offline, online and hybrid modes."
    >
      <Reveal className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6 lg:gap-5">
        {[...(featuredCourse ? [featuredCourse] : []), ...secondaryCourses].map((course, index) => {
          const isFeatured = course.id === featuredCourse?.id;
          const desktopPlacement = index === 3
            ? "lg:col-start-2"
            : index === 4
              ? "lg:col-start-4"
              : "";

          return (
            <div
              key={course.id}
              className={`min-w-0 ${isFeatured ? "sm:col-span-2 lg:col-span-2" : "lg:col-span-2"} ${desktopPlacement}`}
            >
              <CourseCard course={course} featured={isFeatured} />
            </div>
          );
        })}
      </Reveal>
    </Section>
  );
}
