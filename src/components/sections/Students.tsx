"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, createScope, utils } from "animejs";
import { ProfilePlaceholder } from "@/components/illustrations/ProfilePlaceholder";
import type { StudentProfile } from "@/types";

type StudentRowProps = {
  students: StudentProfile[];
  direction: "left" | "right";
  label: string;
};

function StudentRow({ students, direction, label }: StudentRowProps) {
  if (!students.length) return null;

  const duplicated = [...students, ...students];

  return (
    <div className="student-marquee w-full overflow-hidden" role="region" aria-label={label} tabIndex={0}>
      <ul data-student-track={direction} className="flex w-max shrink-0 list-none gap-[clamp(16px,2.1vw,36px)] p-0">
        {duplicated.map((student, index) => {
          const duplicate = index >= students.length;
          const sourceIndex = index % students.length;

          return (
            <li
              key={`${student.id}-${index}`}
              aria-hidden={duplicate || undefined}
              className="w-[clamp(116px,9.5vw,166px)] shrink-0 py-1"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-background-secondary-default">
                {student.photoUrl ? (
                  <Image
                    src={student.photoUrl}
                    alt={duplicate ? "" : student.name}
                    fill
                    sizes="(min-width: 1280px) 166px, (min-width: 640px) 9.5vw, 116px"
                    className="object-cover"
                  />
                ) : (
                  <ProfilePlaceholder
                    variant="student"
                    index={sourceIndex}
                    className="h-full w-full"
                  />
                )}
              </div>
              <p className="mt-2.5 truncate text-[13px] font-semibold leading-[1.35] text-text-primary sm:text-sm">
                {student.name}
              </p>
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
 * Full-width, two-row OCS achiever showcase inspired by the supplied reference.
 * Replace the editable placeholder records with verified results and approved
 * portraits before publishing the live website.
 */
export function Students({ students }: { students: StudentProfile[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const split = Math.ceil(students.length / 2);
  const firstRow = students.slice(0, split);
  const secondRow = students.slice(split);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || students.length < 2) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scope: ReturnType<typeof createScope> | undefined;
    let resizeFrame = 0;

    const stopAnimations = () => {
      scope?.revert();
      scope = undefined;
      root.querySelectorAll<HTMLElement>(".student-marquee").forEach((row) => {
        delete row.dataset.animatedMarquee;
      });
    };

    const startAnimations = () => {
      stopAnimations();
      if (reduceMotion.matches) return;

      scope = createScope({ root }).add(() => {
        root.querySelectorAll<HTMLElement>("[data-student-track]").forEach((track) => {
          const originalCount = Math.floor(track.children.length / 2);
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
          animate(track, {
            x: movesRight ? 0 : -distance,
            duration: movesRight ? 56000 : 52000,
            ease: "linear",
            loop: true,
          });
          track.closest<HTMLElement>(".student-marquee")?.setAttribute(
            "data-animated-marquee",
            "true",
          );
        });
      });
    };

    const scheduleRestart = () => {
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(startAnimations);
    };

    let receivedInitialResize = false;
    const resizeObserver = typeof ResizeObserver === "undefined"
      ? null
      : new ResizeObserver(() => {
          if (!receivedInitialResize) {
            receivedInitialResize = true;
            return;
          }
          scheduleRestart();
        });
    resizeObserver?.observe(root);

    if (!resizeObserver) {
      window.addEventListener("resize", scheduleRestart, { passive: true });
    }

    reduceMotion.addEventListener("change", scheduleRestart);
    startAnimations();

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", scheduleRestart);
      reduceMotion.removeEventListener("change", scheduleRestart);
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      stopAnimations();
    };
  }, [students.length]);

  return (
    <section id="students" aria-labelledby="students-title" className="overflow-hidden py-[clamp(52px,6.5vw,96px)]">
      <div className="mx-auto mb-[clamp(30px,4vw,56px)] w-full px-5 text-center sm:px-8">
        <h2
          id="students-title"
          className="t-section text-text-primary"
        >
          Students who made the list
        </h2>
      </div>

      <div ref={rootRef} className="space-y-[clamp(22px,2.4vw,38px)]">
        <StudentRow students={firstRow} direction="left" label="Student achievers, first row" />
        <StudentRow students={secondRow} direction="right" label="Student achievers, second row" />
      </div>
    </section>
  );
}
