
import {
  RiBookOpenLine,
  RiFlashlightLine,
  RiGovernmentLine,
  RiSeedlingLine,
  RiTimeLine,
} from "@remixicon/react";
import type { ComponentType } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, Section, cardClass } from "@/components/ui";
import type { Course } from "@/types";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  "ocs-fundamental": RiGovernmentLine,
  crash: RiFlashlightLine,
  foundation: RiSeedlingLine,
  "ocs-mentorship": RiBookOpenLine,
  "test-series": RiTimeLine,
};

type CourseCardProps = {
  course: Course;
  featured?: boolean;
};

function CourseCard({ course, featured = false }: CourseCardProps) {
  const Icon = icons[course.id] ?? RiGovernmentLine;

  return (
    <article
      data-reveal
      className={`relative flex h-full min-w-0 flex-col rounded-card p-5 sm:p-6 lg:p-7 ${
        featured
          ? "border border-neutral-800 bg-neutral-900 text-white"
          : `${cardClass} text-text-primary`
      }`}
    >
      {/* Featured Course Badge */}
      {featured && (
        <span
          aria-label="Popular course"
          className="absolute right-0 top-5 z-10 bg-amber-400 px-5 py-1.5 pl-6 text-[10px] font-extrabold uppercase tracking-[0.12em] text-neutral-950 shadow-md sm:top-6 sm:text-[11px]"
          style={{
            clipPath:
              "polygon(10% 0, 100% 0, 100% 100%, 10% 100%, 0 50%)",
          }}
        >
          Popular
        </span>
      )}

      {/* Course Icon */}
      <span
        aria-hidden="true"
        className={`grid size-11 place-items-center rounded-media sm:size-12 ${
          featured
            ? "bg-white/12 text-white"
            : "bg-background-secondary-default text-accent-600"
        }`}
      >
        <Icon className="size-5 sm:size-6" />
      </span>

      {/* Exam Category */}
      <p
        className={`t-label mt-4 font-semibold uppercase tracking-[0.08em] sm:mt-5 ${
          featured ? "text-white/75" : "text-text-secondary"
        }`}
      >
        {course.exam}
      </p>

      {/* Course Title */}
      <h3 className="t-card-title mt-2.5 sm:mt-3">
        {course.title}
      </h3>

      {/* Course Description */}
      <p
        className={`t-copy mt-2 ${
          featured ? "text-white/85" : "text-text-secondary"
        }`}
      >
        {course.summary}
      </p>

      {/* Course Highlights */}
      <ul
        className={`t-copy my-5 divide-y sm:my-6 ${
          featured
            ? "divide-white/20 text-white"
            : "divide-separator-border text-text-primary"
        }`}
      >
        {course.highlights.map((highlight) => (
          <li
            key={highlight}
            className="py-2.5 first:pt-0 last:pb-0"
          >
            {highlight}
          </li>
        ))}
      </ul>

      {/* Course Duration */}
      <p
        className={`t-copy mt-auto flex items-center gap-2 border-t pt-4 font-semibold ${
          featured
            ? "border-white/20 text-white"
            : "border-separator-border text-text-primary"
        }`}
      >
        <RiTimeLine
          aria-hidden="true"
          className={`size-5 ${
            featured ? "text-white" : "text-accent-600"
          }`}
        />
        {course.duration}
      </p>

      {/* Course CTA */}
      {featured ? (
        <ButtonLink
          href="#counselling"
          variant="primary"
          className="featured-course-cta mt-5 w-full self-center border-2 border-white/20 bg-white/10 text-white hover:bg-white/20 focus-visible:outline-accent-600 sm:max-w-[320px]"
        >
          Ask about this course
        </ButtonLink>
      ) : (
        <ButtonLink
          href="#counselling"
          variant="secondary"
          className="mt-5 w-full"
        >
          Ask about this course
        </ButtonLink>
      )}
    </article>
  );
}

export function Courses({ courses }: { courses: Course[] }) {
  const featuredCourse =
    courses.find((course) => course.featured) ?? courses[0];

  const secondaryCourses = courses.filter(
    (course) => course.id !== featuredCourse?.id,
  );

  const orderedCourses = [featuredCourse, ...secondaryCourses].filter(
    (course): course is Course => Boolean(course),
  );

  return (
    <Section
      id="courses"
      title="Programmes for every stage"
      intro="OCS courses are available in offline, online and hybrid modes."
    >
      <Reveal className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-6 lg:gap-5">
        {orderedCourses.map((course, index) => {
          const isFeatured = course.id === featuredCourse?.id;

          const placement = isFeatured
            ? "order-first md:col-span-2 lg:order-none lg:col-span-2 lg:col-start-3 lg:row-start-1"
            : index === 1
              ? "md:col-span-1 lg:col-span-2 lg:col-start-1 lg:row-start-1"
              : index === 2
                ? "md:col-span-1 lg:col-span-2 lg:col-start-5 lg:row-start-1"
                : index === 3
                  ? "md:col-span-1 lg:col-span-2 lg:col-start-2 lg:row-start-2"
                  : "md:col-span-1 lg:col-span-2 lg:col-start-4 lg:row-start-2";

          return (
            <div
              key={course.id}
              className={`min-w-0 ${placement}`}
            >
              <CourseCard
                course={course}
                featured={isFeatured}
              />
            </div>
          );
        })}
      </Reveal>
    </Section>
  );
}