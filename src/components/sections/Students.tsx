
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePerformanceMode } from "@/components/performance/PerformanceProvider";
import { subscribeMediaQuery } from "@/lib/media-query";
import type { StudentProfile } from "@/types";

type StudentRowProps = {
  students: StudentProfile[];
  direction: "left" | "right";
  label: string;
};

/**
 * Generate initials from the student's real name.
 */
function getInitials(name: string): string {
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  return initials || "?";
}

/** Show initials when a remote student portrait cannot be loaded. */
function StudentPortrait({
  student,
  duplicate,
}: {
  student: StudentProfile;
  duplicate: boolean;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  if (student.photoUrl && !imageFailed) {
    return (
      <Image
        src={student.photoUrl}
        alt={duplicate ? "" : `${student.name} portrait`}
        fill
        sizes="(min-width: 1748px) 166px, (min-width: 1222px) 9.5vw, 116px"
        className="object-cover"
        onError={() => setImageFailed(true)}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center bg-background-secondary-default"
    >
      <span className="text-3xl font-semibold tracking-wide text-text-secondary sm:text-4xl">
        {getInitials(student.name)}
      </span>
    </div>
  );
}

/**
 * Individual student card rows.
 * Duplicates are used only for seamless marquee animation.
 */
function StudentRow({
  students,
  direction,
  label,
}: StudentRowProps) {
  if (students.length === 0) return null;

  const duplicated =
    students.length > 1
      ? [...students, ...students]
      : students;

  return (
    <div
      className="student-marquee w-full overflow-hidden"
      role="region"
      aria-label={label}
      tabIndex={0}
    >
      <ul
        data-student-track={direction}
        className="flex w-max shrink-0 list-none gap-[clamp(16px,2.1vw,36px)] p-0"
      >
        {duplicated.map((student, index) => {
          const duplicate =
            students.length > 1 && index >= students.length;

          return (
            <li
              key={`${student.id}-${index}`}
              aria-hidden={duplicate || undefined}
              className="w-[clamp(116px,9.5vw,166px)] shrink-0 py-1"
            >
              {/* Student photograph */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-background-secondary-default">
                <StudentPortrait student={student} duplicate={duplicate} />
              </div>

              {/* Student name */}
              <p className="mt-2.5 truncate text-[13px] font-semibold leading-[1.35] text-text-primary sm:text-sm">
                {student.name}
              </p>

              {/* Examination details */}
              <p className="mt-1 min-h-8 text-[11px] leading-[1.4] text-text-secondary sm:text-xs">
                {student.exam}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * Student achievers showcase.
 *
 * All student information comes from the supplied
 * StudentProfile[] data.
 *
 * No automatically generated student names or results.
 */
export function Students({
  students,
}: {
  students: StudentProfile[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { isLiteMode } = usePerformanceMode();

  // Divide actual student records into two rows.
  const split = Math.ceil(students.length / 2);

  const firstRow = students.slice(0, split);
  const secondRow = students.slice(split);

  /**
   * Animate only while the rows are visible and the visitor's device can
   * comfortably handle decorative motion. Anime.js is split into a deferred
   * chunk and is never downloaded in Lite Mode or reduced-motion mode.
   */
  useEffect(() => {
    const root = rootRef.current;
    if (!root || students.length < 2) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scope: { revert: () => void } | undefined;
    let animations: Array<{ pause: () => unknown; play: () => unknown }> = [];
    let resizeFrame = 0;
    let generation = 0;
    let isVisible = false;

    const pauseAnimations = () => {
      animations.forEach((animation) => animation.pause());
    };

    const stopAnimations = () => {
      generation += 1;
      pauseAnimations();
      scope?.revert();
      scope = undefined;
      animations = [];

      root.querySelectorAll<HTMLElement>(".student-marquee").forEach((row) => {
        delete row.dataset.animatedMarquee;
      });
    };

    const startAnimations = async () => {
      stopAnimations();
      if (isLiteMode || reduceMotion.matches || document.hidden || !isVisible) return;

      const requestGeneration = generation;

      try {
        const { animate, createScope, utils } = await import("animejs");
        if (
          requestGeneration !== generation ||
          isLiteMode ||
          reduceMotion.matches ||
          document.hidden ||
          !isVisible
        ) {
          return;
        }

        scope = createScope({ root }).add(() => {
          root.querySelectorAll<HTMLElement>("[data-student-track]").forEach((track) => {
            const originalCount = Math.floor(track.children.length / 2);
            if (originalCount < 2) return;

            const lastOriginalCard = track.children.item(originalCount - 1) as HTMLElement | null;
            if (!lastOriginalCard) return;

            const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
            const distance =
              lastOriginalCard.getBoundingClientRect().right -
              track.getBoundingClientRect().left +
              gap;

            if (distance <= 0) return;

            const movesRight = track.dataset.studentTrack === "right";
            utils.set(track, { x: movesRight ? -distance : 0 });

            const animation = animate(track, {
              x: movesRight ? 0 : -distance,
              duration: movesRight ? 56000 : 52000,
              ease: "linear",
              loop: true,
            });

            animations.push(animation);
            track.closest<HTMLElement>(".student-marquee")?.setAttribute(
              "data-animated-marquee",
              "true",
            );
          });
        });

        if (document.hidden || !isVisible) pauseAnimations();
      } catch {
        // The rows remain manually scrollable if the optional animation chunk fails.
      }
    };

    const syncPlayback = () => {
      if (document.hidden || !isVisible || isLiteMode || reduceMotion.matches) {
        pauseAnimations();
        return;
      }

      if (animations.length) {
        animations.forEach((animation) => animation.play());
      } else {
        void startAnimations();
      }
    };

    const scheduleRestart = () => {
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0;
        void startAnimations();
      });
    };

    const visibilityObserver =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
              syncPlayback();
            },
            { threshold: 0.05, rootMargin: "120px 0px" },
          );

    visibilityObserver?.observe(root);

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(scheduleRestart);
    resizeObserver?.observe(root);

    if (!resizeObserver) {
      window.addEventListener("resize", scheduleRestart, { passive: true });
    }

    const unsubscribeMotion = subscribeMediaQuery(
      reduceMotion,
      scheduleRestart,
    );
    document.addEventListener("visibilitychange", syncPlayback);

    if (isVisible) void startAnimations();

    return () => {
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      visibilityObserver?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", scheduleRestart);
      unsubscribeMotion();
      document.removeEventListener("visibilitychange", syncPlayback);
      stopAnimations();
    };
  }, [students.length, isLiteMode]);

  // Hide the section when there are no verified student records.
  if (students.length === 0) return null;

  return (
    <section
      id="students"
      aria-labelledby="students-title"
      className="overflow-hidden py-[clamp(52px,6.5vw,96px)]"
    >
      {/* Section heading */}
      <div className="mx-auto mb-[clamp(30px,4vw,56px)] w-full px-5 text-center sm:px-8">
        <h2
          id="students-title"
          className="t-section text-text-primary"
        >
          Students who made the list
        </h2>
      </div>

      {/* Two-row student showcase */}
      <div
        ref={rootRef}
        className="space-y-[clamp(22px,2.4vw,38px)]"
      >
        <StudentRow
          students={firstRow}
          direction="left"
          label="Student achievers, first row"
        />

        <StudentRow
          students={secondRow}
          direction="right"
          label="Student achievers, second row"
        />
      </div>
    </section>
  );
}