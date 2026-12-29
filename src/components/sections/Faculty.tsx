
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
import { usePerformanceMode } from "@/components/performance/PerformanceProvider";
import { subscribeMediaQuery } from "@/lib/media-query";
import {
  RiArrowLeftLine,
  RiArrowRightLine,
} from "@remixicon/react";

import type { FacultyProfile } from "@/types";

const SWIPE_THRESHOLD = 48;

/**
 * Generate initials from the faculty member's actual name.
 */
function getInitials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "?"
  );
}

/**
 * Determine visible faculty positions.
 */
function getOffsets(count: number) {
  if (count >= 4) return [-2, -1, 0, 1];
  if (count === 3) return [-1, 0, 1];
  if (count === 2) return [0, 1];
  return [0];
}

const pad = (value: number) =>
  String(value).padStart(2, "0");

/** Match the fluid faculty grid so the browser requests the right image width. */
function getPortraitSizes(total: number, isActive: boolean): string {
  const columnCount = Math.min(Math.max(total, 1), 4);
  const totalFractions = 1.55 + columnCount - 1;
  const columnFraction = (isActive ? 1.55 : 1) / totalFractions;
  const desktopVw = Math.round(columnFraction * 92);
  const desktopPixels = Math.round(columnFraction * 1216);

  return isActive
    ? `(min-width: 1280px) ${desktopPixels}px, (min-width: 768px) ${desktopVw}vw, 92vw`
    : `(min-width: 1280px) ${desktopPixels}px, (min-width: 768px) ${desktopVw}vw, 0px`;
}

/**
 * Faculty portrait.
 * Uses the real photograph or initials as fallback.
 */
function Portrait({
  member,
  isActive,
  total,
}: {
  member: FacultyProfile;
  isActive: boolean;
  total: number;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  if (member.photoUrl && !imageFailed) {
    return (
      <Image
        src={member.photoUrl}
        alt={isActive ? member.name : ""}
        fill
        sizes={getPortraitSizes(total, isActive)}
        className="object-cover object-top"
        onError={() => setImageFailed(true)}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex size-full items-center justify-center bg-background-secondary-default"
    >
      <span className="text-4xl font-semibold tracking-wide text-text-secondary sm:text-5xl">
        {getInitials(member.name)}
      </span>
    </div>
  );
}

/**
 * Main Faculty Carousel.
 */
export function Faculty({
  faculty,
}: {
  faculty: FacultyProfile[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { isLiteMode } = usePerformanceMode();

  const [leavingIndex, setLeavingIndex] =
    useState<number | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const previousIndex = useRef(0);
  const pointerStart = useRef<number | null>(null);
  const didSwipe = useRef(false);

  const total = faculty.length;

  /**
   * Always keep the selected index inside the available
   * faculty array without calling setState in an effect.
   */
  const selectedIndex =
    total > 0
      ? Math.min(activeIndex, total - 1)
      : 0;

  const active = faculty[selectedIndex];

  /**
   * Navigate to a faculty member.
   */
  const goTo = useCallback(
    (target: number) => {
      if (total === 0) return;

      const next = ((target % total) + total) % total;

      if (next === selectedIndex) return;

      const reduceMotion =
        isLiteMode ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      setLeavingIndex(reduceMotion ? null : selectedIndex);

      setActiveIndex(next);
    },
    [selectedIndex, total, isLiteMode]
  );

  /**
   * Previous / next navigation.
   */
  const step = useCallback(
    (delta: number) => {
      goTo(selectedIndex + delta);
    },
    [selectedIndex, goTo]
  );

  /**
   * Load the animation library only after a faculty change and only when
   * motion is allowed. This keeps it out of the initial page bundle.
   */
  useEffect(() => {
    const root = rootRef.current;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (!root) return;
    if (isLiteMode || reducedMotion.matches) {
      previousIndex.current = selectedIndex;
      setLeavingIndex(null);
      return;
    }
    if (previousIndex.current === selectedIndex) return;

    previousIndex.current = selectedIndex;
    let disposed = false;
    let scope: { revert: () => void } | undefined;
    const unsubscribeMotion = subscribeMediaQuery(
      reducedMotion,
      (event) => {
        if (event.matches) {
          disposed = true;
          scope?.revert();
          setLeavingIndex(null);
        }
      },
    );

    void import("animejs")
      .then(({ animate, createScope, stagger }) => {
        if (disposed) return;

        scope = createScope({ root }).add(() => {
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
      })
      .catch(() => setLeavingIndex(null));

    return () => {
      disposed = true;
      unsubscribeMotion();
      scope?.revert();
    };
  }, [selectedIndex, isLiteMode]);

  /**
   * No faculty records: do not render the section.
   */
  if (!active || total === 0) return null;

  const offsets = getOffsets(total);

  /**
   * Get faculty member using a relative position.
   */
  const memberAt = (base: number, offset: number) => {
    const index = ((base + offset) % total + total) % total;

    return {
      member: faculty[index],
      index,
    };
  };

  const activePosition = offsets.indexOf(0);
  const count = offsets.length;

  const editorial = count >= 2;

  const infoColumn =
    activePosition === 0
      ? `2 / span ${count - 1}`
      : `1 / span ${activePosition}`;

  const hasTopRightSlot =
    editorial &&
    activePosition >= 1 &&
    activePosition < count - 1;

  const gridVars = {
    "--cols": offsets
      .map((_, position) =>
        position === activePosition ? "1.55fr" : "1fr"
      )
      .join(" "),
  } as CSSProperties;

  /**
   * Keyboard navigation.
   */
  const handleKeyDown = (
    event: KeyboardEvent<HTMLDivElement>
  ) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  };

  /**
   * Swipe navigation.
   */
  const handlePointerDown = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    pointerStart.current = event.clientX;
    didSwipe.current = false;
  };

  const handlePointerEnd = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    if (pointerStart.current === null) return;

    const distance =
      event.clientX - pointerStart.current;

    pointerStart.current = null;

    if (Math.abs(distance) < SWIPE_THRESHOLD) return;

    didSwipe.current = true;

    step(distance < 0 ? 1 : -1);
  };

  /**
   * Faculty progress indicator.
   */
  const progress = (
    <div className="min-w-0">
      <p
        aria-hidden="true"
        className="text-sm font-semibold tabular-nums text-text-primary"
      >
        {pad(selectedIndex + 1)}
        <span className="text-text-secondary">
          {" "}/ {pad(total)}
        </span>
      </p>

      <div className="mt-1 flex items-center gap-1.5">
        {faculty.map((member, index) => (
          <button
            key={member.id}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Show ${member.name}`}
            aria-current={
              index === selectedIndex ? "true" : undefined
            }
            className="group flex h-6 min-w-0 flex-1 items-center focus-visible:outline-none"
          >
            <span
              className={[
                "block h-0.5 w-full rounded-full transition-colors duration-300",
                "group-focus-visible:ring-2 group-focus-visible:ring-text-primary group-focus-visible:ring-offset-2",
                index === selectedIndex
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
        <h2
          id="faculty-heading"
          className="t-section text-text-primary"
        >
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

      {/* Faculty carousel */}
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
        {/* Screen reader announcement */}
        <p
          className="sr-only"
          aria-live="polite"
          aria-atomic="true"
        >
          {`${active.name}, ${active.role}. ${
            selectedIndex + 1
          } of ${total}.`}
        </p>

        {/* Selected faculty information */}
        <div
          data-faculty-info
          style={
            {
              "--gc": editorial ? infoColumn : "1",
              "--gr": "1",
            } as CSSProperties
          }
          className="relative z-10 min-h-[11.5rem] max-w-xl self-start md:min-h-[13rem] md:max-w-none md:pr-6 md:[grid-column:var(--gc)] md:[grid-row:var(--gr)]"
        >
          <h3 className="t-card-title text-text-primary">
            {active.name}
          </h3>

          <p className="mt-2 text-sm font-semibold text-text-primary">
            {active.role}
          </p>

          <p className="mt-3 line-clamp-4 max-w-[55ch] text-sm leading-7 text-text-secondary sm:text-base">
            {active.bio}
          </p>
        </div>

        {/* Faculty portraits */}
        {offsets.map((offset, position) => {
          const { member, index } = memberAt(
            selectedIndex,
            offset
          );

          if (!member) return null;

          const isActive = position === activePosition;

          const leaving =
            leavingIndex !== null
              ? memberAt(leavingIndex, offset)
              : null;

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
              aria-label={
                isActive
                  ? `${member.name}, selected`
                  : `Show ${member.name}`
              }
              aria-current={
                isActive ? "true" : undefined
              }
              style={
                {
                  "--gc": String(position + 1),
                  "--gr":
                    isActive && editorial
                      ? "1 / span 2"
                      : "2",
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
              {/* Portrait image and transition */}
              <span
                className={[
                  "absolute inset-0 block transition-[filter] duration-500",
                  isActive
                    ? "blur-0"
                    : "scale-110 blur-[3px] group-hover:blur-[1.5px] group-focus-visible:blur-[1.5px]",
                ].join(" ")}
              >
                <span
                  key={member.id}
                  data-faculty-image
                  className="absolute inset-0 block"
                >
                  <Portrait
                    member={member}
                    isActive={isActive}
                    total={total}
                  />
                </span>

                {/* Previous portrait crossfade */}
                {leaving?.member ? (
                  <span
                    key={leaving.member.id}
                    data-faculty-leaving
                    className="absolute inset-0 z-[1] block"
                  >
                    <Portrait
                      member={leaving.member}
                      isActive={isActive}
                      total={total}
                    />
                  </span>
                ) : null}
              </span>

              {/* Name label for non-selected portraits */}
              {!isActive ? (
                <span className="absolute inset-x-2.5 bottom-2.5 z-[2] hidden md:block">
                  <span className="inline-block max-w-full truncate rounded-full bg-text-primary px-3 py-1 text-xs font-semibold text-text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {member.name}
                  </span>
                </span>
              ) : null}
            </button>
          );
        })}

        {/* Navigation progress */}
        {total > 1 ? (
          <div
            style={
              {
                "--gc": hasTopRightSlot
                  ? String(count)
                  : `1 / span ${count}`,
                "--gr": hasTopRightSlot ? "1" : "3",
              } as CSSProperties
            }
            className={[
              "md:[grid-column:var(--gc)] md:[grid-row:var(--gr)]",
              hasTopRightSlot
                ? "md:self-start"
                : "md:self-end",
            ].join(" ")}
          >
            {progress}
          </div>
        ) : null}
      </div>
    </section>
  );
}