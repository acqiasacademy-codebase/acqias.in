"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, createScope, utils } from "animejs";
import { ProfilePlaceholder } from "@/components/illustrations/ProfilePlaceholder";
import { Section } from "@/components/ui";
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
    <div className="student-marquee overflow-hidden" role="region" aria-label={label} tabIndex={0}>
      <ul data-student-track={direction} className="flex w-max shrink-0 gap-4 pr-0">
        {duplicated.map((student, index) => {
          const duplicate = index >= students.length;
          const sourceIndex = index % students.length;

          return (
            <li
              key={`${student.id}-${index}`}
              aria-hidden={duplicate || undefined}
              className="w-[132px] shrink-0 py-2 sm:w-[144px] md:w-[152px]"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-media border border-separator-border bg-background-secondary-default">
                {student.photoUrl ? (
                  <Image
                    src={student.photoUrl}
                    alt={duplicate ? "" : student.name}
                    fill
                    sizes="(min-width: 768px) 152px, (min-width: 640px) 144px, 132px"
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
              <p className="mt-2 truncate text-sm font-semibold text-text-primary">
                {student.name}
              </p>
              <p className="mt-0.5 min-h-8 text-xs leading-[1.4] text-text-secondary line-clamp-2">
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
 * Restores the original two-row, opposing-direction achiever showcase.
 * Student details and optional portraits are editable placeholders until
 * ACQ IAS supplies verified OCS results and approved photographs.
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
    let scope = createScope({ root });
    let resizeFrame = 0;

    const resetAnimations = () => {
      scope.revert();
      root.querySelectorAll<HTMLElement>(".student-marquee").forEach((row) => {
        delete row.dataset.animatedMarquee;
      });
    };

    const startAnimations = () => {
      resetAnimations();
      if (reduceMotion.matches) return;

      scope = createScope({ root });
      scope.add(() => {
        root.querySelectorAll<HTMLElement>("[data-student-track]").forEach((track) => {
          const cycleCount = Math.floor(track.children.length / 2);
          const lastCard = track.children.item(cycleCount - 1) as HTMLElement | null;
          if (!lastCard) return;

          const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
          const distance =
            lastCard.getBoundingClientRect().right - track.getBoundingClientRect().left + gap;
          if (distance <= 0) return;

          const direction = track.dataset.studentTrack;
          const from = direction === "right" ? -distance : 0;
          const to = direction === "right" ? 0 : -distance;

          utils.set(track, { x: from });
          animate(track, {
            x: to,
            duration: direction === "right" ? 56000 : 50000,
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

    const resizeObserver = typeof ResizeObserver === "undefined"
      ? null
      : new ResizeObserver(scheduleRestart);
    resizeObserver?.observe(root);
    window.addEventListener("resize", scheduleRestart, { passive: true });
    reduceMotion.addEventListener("change", scheduleRestart);
    startAnimations();

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", scheduleRestart);
      reduceMotion.removeEventListener("change", scheduleRestart);
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      resetAnimations();
    };
  }, [students.length]);

  return (
    <Section
      id="students"
      title="Students who made the list"
    >
      <div ref={rootRef} className="mt-7 sm:mt-9">
        <div className="relative left-1/2 w-screen max-w-none -translate-x-1/2 space-y-4 sm:space-y-5">
          <StudentRow students={firstRow} direction="left" label="Student achievers, first row" />
          <StudentRow students={secondRow} direction="right" label="Student achievers, second row" />
        </div>
        <p className="mt-3 text-xs text-text-secondary">
          Student names, results and portraits are placeholders pending verification.
        </p>
      </div>
    </Section>
  );
}
