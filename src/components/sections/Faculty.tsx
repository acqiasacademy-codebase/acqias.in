"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import { animate, createScope, stagger } from "animejs";
import { RiArrowLeftLine, RiArrowRightLine } from "@remixicon/react";

import { ProfilePlaceholder } from "@/components/illustrations/ProfilePlaceholder";
import type { FacultyProfile } from "@/types";

const SWIPE_THRESHOLD = 48;

/**
 * Which faculty members are visible around the selected one.
 * The selected member sits in the third slot when four are shown (the wireframe),
 * and the window shrinks for small rosters so nobody is ever repeated.
 */
function getOffsets(count: number) {
  if (count >= 4) return [-2, -1, 0, 1];
  if (count === 3) return [-1, 0, 1];
  if (count === 2) return [0, 1];
  return [0];
}

const pad = (value: number) => String(value).padStart(2, "0");

/** One portrait. The frame around it never changes; only this image does. */
function Portrait({
  member,
  index,
  isActive,
}: {
  member: FacultyProfile;
  index: number;
  isActive: boolean;
}) {
  return member.photoUrl ? (
    <Image
      src={member.photoUrl}
      alt={isActive ? member.name : ""}
      fill
      sizes={
        isActive ? "(min-width: 768px) 34vw, 92vw" : "(min-width: 768px) 20vw, 0px"
      }
      className="object-cover object-top"
    />
  ) : (
    <ProfilePlaceholder variant="faculty" index={index} className="size-full" />
  );
}

export function Faculty({ faculty }: { faculty: FacultyProfile[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  // The selection we are leaving. Its portraits stay on top of the new ones
  // just long enough to cross-fade, then are removed.
  const [leavingIndex, setLeavingIndex] = useState<number | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const previousIndex = useRef(0);
  const pointerStart = useRef<number | null>(null);
  const didSwipe = useRef(false);

  const total = faculty.length;
  const active = faculty[activeIndex];

  const goTo = useCallback(
    (target: number) => {
      if (total === 0) return;
      const next = (target + total) % total;
      if (next === activeIndex) return;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setLeavingIndex(reduceMotion ? null : activeIndex);
      setActiveIndex(next);
    },
    [activeIndex, total],
  );

  const step = useCallback((delta: number) => goTo(activeIndex + delta), [activeIndex, goTo]);

  // Only the images cross-fade (and settle in); the frames and layout never move.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || previousIndex.current === activeIndex) return;
    previousIndex.current = activeIndex;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scope = createScope({ root }).add(() => {
      animate("[data-faculty-leaving]", {
        opacity: [1, 0],
        duration: 520,
        ease: "inOut(2)",
        onComplete: () => setLeavingIndex(null),
      });
      animate("[data-faculty-image]", {
        scale: [1.07, 1],
        duration: 700,
        delay: stagger(50),
        ease: "out(3)",
      });
      animate("[data-faculty-info]", {
        opacity: [0, 1],
        duration: 420,
        ease: "out(2)",
      });
    });

    return () => scope.revert();
  }, [activeIndex]);

  if (!active || total === 0) return null;

  const offsets = getOffsets(total);
  const memberAt = (base: number, offset: number) => {
    const index = (base + offset + total * 2) % total;
    return { member: faculty[index], index };
  };
  const activePosition = offsets.indexOf(0);
  const count = offsets.length;

  // The wireframe layout: details sit above the shorter portraits, the selected
  // portrait spans both rows. It needs at least one neighbour to work with.
  const editorial = count >= 2;
  const infoColumn =
    activePosition === 0 ? `2 / span ${count - 1}` : `1 / span ${activePosition}`;
  const hasTopRightSlot = editorial && activePosition >= 1 && activePosition < count - 1;

  const gridVars = {
    "--cols": offsets
      .map((_, position) => (position === activePosition ? "1.55fr" : "1fr"))
      .join(" "),
  } as CSSProperties;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStart.current = event.clientX;
    didSwipe.current = false;
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current === null) return;
    const distance = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(distance) < SWIPE_THRESHOLD) return;
    didSwipe.current = true;
    step(distance < 0 ? 1 : -1);
  };

  const progress = (
    <div className="min-w-0">
      <p aria-hidden="true" className="text-sm font-semibold tabular-nums text-text-primary">
        {pad(activeIndex + 1)}
        <span className="text-text-secondary"> / {pad(total)}</span>
      </p>

      <div className="mt-1 flex items-center gap-1.5">
        {faculty.map((member, index) => (
          <button
            key={member.id}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Show ${member.name}`}
            aria-current={index === activeIndex ? "true" : undefined}
            className="group flex h-6 min-w-0 flex-1 items-center focus-visible:outline-none"
          >
            <span
              className={[
                "block h-0.5 w-full rounded-full transition-colors duration-300",
                "group-focus-visible:ring-2 group-focus-visible:ring-text-primary group-focus-visible:ring-offset-2",
                index === activeIndex
                  ? "bg-text-primary"
                  : "bg-border-button-default group-hover:bg-text-secondary",
              ].join(" ")}
            />
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <section
      id="faculty"
      aria-labelledby="faculty-heading"
      className="container-content section-y"
    >
      {/* Heading and navigation */}
      <div className="flex items-center justify-between gap-6">
        <h2 id="faculty-heading" className="t-section text-text-primary">
          Meet the faculty
        </h2>

        {total > 1 ? (
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous faculty member"
              className="flex size-11 items-center justify-center rounded-full border border-border-button-default text-text-primary transition-colors hover:bg-background-secondary-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text-primary focus-visible:ring-offset-2"
            >
              <RiArrowLeftLine size={19} />
            </button>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next faculty member"
              className="flex size-11 items-center justify-center rounded-full border border-border-button-default text-text-primary transition-colors hover:bg-background-secondary-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text-primary focus-visible:ring-offset-2"
            >
              <RiArrowRightLine size={19} />
            </button>
          </div>
        ) : null}
      </div>

      {/* Carousel */}
      <div
        ref={rootRef}
        role="group"
        aria-roledescription="carousel"
        aria-label="Faculty"
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerEnd}
        onPointerCancel={() => {
          pointerStart.current = null;
        }}
        style={gridVars}
        className="mt-8 grid touch-pan-y grid-cols-1 gap-x-4 gap-y-5 md:mt-10 md:[grid-template-columns:var(--cols)] md:gap-x-4 md:gap-y-4 lg:gap-x-6 lg:gap-y-6"
      >
        {/* Announced to screen readers when the selection changes */}
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {`${active.name}, ${active.role}. ${activeIndex + 1} of ${total}.`}
        </p>

        {/* Selected faculty information. The height is reserved so the portraits never shift. */}
        <div
          data-faculty-info
          style={{ "--gc": editorial ? infoColumn : "1", "--gr": "1" } as CSSProperties}
          className="relative z-10 min-h-[11.5rem] max-w-xl self-start md:min-h-[13rem] md:max-w-none md:pr-6 md:[grid-column:var(--gc)] md:[grid-row:var(--gr)]"
        >
          <h3 className="t-card-title text-text-primary">{active.name}</h3>

          <p className="mt-2 text-sm font-semibold text-text-primary">{active.role}</p>

          <p className="mt-3 line-clamp-4 max-w-[55ch] text-sm leading-7 text-text-secondary sm:text-base">
            {active.bio}
          </p>
        </div>

        {/* Portrait frames: fixed slots, only the image inside each one changes */}
        {offsets.map((offset, position) => {
          const { member, index } = memberAt(activeIndex, offset);
          if (!member) return null;

          const isActive = position === activePosition;
          const leaving =
            leavingIndex !== null ? memberAt(leavingIndex, offset) : null;

          return (
            <button
              key={`slot-${position}`}
              type="button"
              onClick={() => {
                if (didSwipe.current) {
                  didSwipe.current = false;
                  return;
                }
                if (!isActive) goTo(index);
              }}
              aria-label={isActive ? `${member.name}, selected` : `Show ${member.name}`}
              aria-current={isActive ? "true" : undefined}
              style={
                {
                  "--gc": String(position + 1),
                  "--gr": isActive && editorial ? "1 / span 2" : "2",
                } as CSSProperties
              }
              className={[
                "group relative min-w-0 overflow-hidden rounded-media",
                "bg-background-secondary-default text-left",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text-primary focus-visible:ring-offset-2",
                "md:[grid-column:var(--gc)] md:[grid-row:var(--gr)]",
                isActive
                  ? "block aspect-[4/4.7] cursor-default md:aspect-auto md:h-full md:min-h-[420px]"
                  : "hidden cursor-pointer md:block md:aspect-[0.82]",
              ].join(" ")}
            >
              {/* Selected portrait: fully sharp. Others: softly blurred. */}
              <span
                className={[
                  "absolute inset-0 block transition-[filter] duration-500",
                  isActive
                    ? "blur-0"
                    : "scale-110 blur-[3px] group-hover:blur-[1.5px] group-focus-visible:blur-[1.5px]",
                ].join(" ")}
              >
                <span key={member.id} data-faculty-image className="absolute inset-0 block">
                  <Portrait member={member} index={index} isActive={isActive} />
                </span>

                {leaving?.member ? (
                  <span data-faculty-leaving className="absolute inset-0 z-[1] block">
                    <Portrait
                      member={leaving.member}
                      index={leaving.index}
                      isActive={isActive}
                    />
                  </span>
                ) : null}
              </span>

              {/* Name label for the portraits that are not selected */}
              {!isActive ? (
                <span className="absolute inset-x-2.5 bottom-2.5 z-[2] hidden md:block">
                  <span className="inline-block max-w-full truncate rounded-full bg-background-inverted px-3 py-1 text-xs font-semibold text-text-inverted opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {member.name}
                  </span>
                </span>
              ) : null}
            </button>
          );
        })}

        {/* Position indicator: fills the empty corner on desktop, sits under the portrait on mobile */}
        {total > 1 ? (
          <div
            style={
              {
                "--gc": hasTopRightSlot ? String(count) : `1 / span ${count}`,
                "--gr": hasTopRightSlot ? "1" : "3",
              } as CSSProperties
            }
            className={[
              "md:[grid-column:var(--gc)] md:[grid-row:var(--gr)]",
              hasTopRightSlot ? "md:self-start" : "md:self-end",
            ].join(" ")}
          >
            {progress}
          </div>
        ) : null}
      </div>
    </section>
  );
}