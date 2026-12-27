"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate } from "animejs";
import { RiArrowLeftLine, RiArrowRightLine } from "@remixicon/react";
import { ProfilePlaceholder } from "@/components/illustrations/ProfilePlaceholder";
import { Button } from "@/components/base/buttons/button";
import { Section } from "@/components/ui";
import type { FacultyProfile } from "@/types";

export function Faculty({ faculty }: { faculty: FacultyProfile[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const detailRef = useRef<HTMLDivElement>(null);
  const active = faculty[activeIndex];

  useEffect(() => {
    const detail = detailRef.current;
    if (!detail || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animation = animate(detail, {
      opacity: [0.4, 1],
      y: [8, 0],
      duration: 320,
      ease: "out(3)",
    });

    return () => animation.revert();
  }, [activeIndex]);

  if (!active) return null;

  const changeActive = (direction: number) => {
    setActiveIndex((current) => (current + direction + faculty.length) % faculty.length);
  };

  // The selected profile stays in the third, visually dominant position,
  // matching the original four-portrait ACQ IAS faculty carousel.
  const visibleFaculty = [-2, -1, 0, 1].map(
    (offset) => faculty[(activeIndex + offset + faculty.length * 2) % faculty.length],
  );

  return (
    <Section
      id="faculty"
      title="Meet the faculty"
      intro="Experienced subject experts and mentors, guided by senior administrators and academicians."
      action={
        <div className="flex shrink-0 gap-2">
          <Button
            variant="secondary"
            iconOnly
            leadingIcon={RiArrowLeftLine}
            aria-label="Previous faculty member"
            onClick={() => changeActive(-1)}
          />
          <Button
            variant="primary"
            iconOnly
            leadingIcon={RiArrowRightLine}
            aria-label="Next faculty member"
            onClick={() => changeActive(1)}
          />
        </div>
      }
    >
      <div className="relative mt-6 md:mt-0">
        {/* Keep profile details above the portraits until the layout has enough width to overlay safely. */}
        <div ref={detailRef} aria-live="polite" className="relative z-10 max-w-md xl:absolute xl:left-0 xl:top-12">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-text-secondary">
            Faculty profile · {String(activeIndex + 1).padStart(2, "0")} / {String(faculty.length).padStart(2, "0")}
          </p>
          <h3 className="mt-3 t-card-title text-text-primary sm:mt-4">{active.name}</h3>
          <p className="mt-2 text-sm font-semibold text-text-primary">{active.role}</p>
          <p className="mt-3 max-w-md t-copy text-text-secondary sm:mt-4">{active.bio}</p>
        </div>

        <div className="mt-8 flex min-w-0 items-end gap-2.5 sm:gap-3 xl:mt-0 md:gap-6">
          {visibleFaculty.map((member, position) => {
            if (!member) return null;
            const selected = position === 2;
            const originalIndex = faculty.findIndex((item) => item.id === member.id);

            return (
              <button
                key={member.id}
                type="button"
                aria-label={`Show ${member.name}`}
                aria-current={selected ? "true" : undefined}
                onClick={() => setActiveIndex(originalIndex)}
                className={`relative min-w-0 overflow-hidden rounded-media border border-separator-border bg-background-secondary-default outline-none focus-ring transition-[flex,opacity] duration-300 motion-reduce:transition-none ${selected ? "aspect-[0.64] flex-[1.64] opacity-100 md:aspect-[0.8]" : "aspect-[0.73] flex-1 opacity-55 md:aspect-[0.95]"}`}
              >
                {member.photoUrl ? (
                  <Image
                    src={member.photoUrl}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 40vw"
                    className="object-cover"
                  />
                ) : (
                  <ProfilePlaceholder
                    variant="faculty"
                    index={originalIndex}
                    className="h-full w-full"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
      <p className="mt-4 text-xs text-text-secondary">
        Faculty names, expertise and biographies are placeholders pending verification.
      </p>
    </Section>
  );
}
