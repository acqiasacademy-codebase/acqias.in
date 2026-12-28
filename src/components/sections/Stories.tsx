
"use client";

import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import {
  animate,
  createScope,
  utils,
} from "animejs";
import {
  RiPauseFill,
  RiPlayFill,
} from "@remixicon/react";

import { ProfilePlaceholder } from "@/components/illustrations/ProfilePlaceholder";
import type { Testimonial } from "@/types";

const cardBase =
  "relative flex h-[clamp(360px,29vw,450px)] w-[min(82vw,370px)] shrink-0 snap-start flex-col overflow-hidden rounded-[22px] border border-[#e6e8e4] bg-white";

const END_OF_VIDEO_DELAY_MS = 1500;

const DESKTOP_BREAKPOINT = "(min-width: 768px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function getCardKey(item: Testimonial, index: number) {
  return `${String(item.id)}-${index}`;
}

function Person({ item }: { item: Testimonial }) {
  const studentName = item.studentName?.trim() || "Student";
  const initial = studentName.charAt(0).toUpperCase();

  return (
    <div className="flex min-w-0 items-center gap-3">
      <span
        aria-hidden="true"
        className="grid size-11 shrink-0 place-items-center rounded-full bg-[#e8f4eb] text-sm font-bold text-[#267442]"
      >
        {initial}
      </span>

      <span className="min-w-0">
        <span className="block truncate text-sm font-bold text-text-primary">
          {studentName}
        </span>

        {item.detail ? (
          <span className="mt-0.5 block truncate text-xs text-text-secondary">
            {item.detail}
          </span>
        ) : null}
      </span>
    </div>
  );
}

type StoryCardProps = {
  item: Testimonial;
  index: number;
  total: number;
  cardKey: string;
  playing: boolean;
  duplicate?: boolean;
  onPlay: (cardKey: string) => void;
  onClose: (cardKey: string) => void;
};

const StoryCard = memo(function StoryCard({
  item,
  index,
  total,
  cardKey,
  playing,
  duplicate = false,
  onPlay,
  onClose,
}: StoryCardProps) {
  const studentName = item.studentName?.trim() || "Student";

  const hasVideoSource = Boolean(item.videoUrl || item.videoId);
  const isVideo = item.kind === "video" || hasVideoSource;

  // Duplicated cards are only used for the desktop animation.
  const canPlay = hasVideoSource && !duplicate;

  const posterSrc = item.videoPoster || item.photoUrl;

  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const playButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const wasPlayingRef = useRef(false);
  const restoreFocusRef = useRef(false);

  const clearResetTimer = useCallback(() => {
    if (resetTimerRef.current !== null) {
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
  }, []);

  const closePlayer = useCallback(() => {
    clearResetTimer();
    restoreFocusRef.current = true;
    onClose(cardKey);
  }, [cardKey, clearResetTimer, onClose]);

  const openPlayer = useCallback(() => {
    if (!canPlay) return;

    clearResetTimer();
    restoreFocusRef.current = false;
    onPlay(cardKey);
  }, [canPlay, cardKey, clearResetTimer, onPlay]);

  const handleVideoEnded = useCallback(() => {
    clearResetTimer();

    resetTimerRef.current = setTimeout(() => {
      closePlayer();
    }, END_OF_VIDEO_DELAY_MS);
  }, [clearResetTimer, closePlayer]);

  // Clear pending timers when playback stops or the card unmounts.
  useEffect(() => {
    if (!playing) {
      clearResetTimer();
    }

    return clearResetTimer;
  }, [playing, clearResetTimer]);

  // Move focus into the player when it opens and restore it when closed.
  useEffect(() => {
    if (playing) {
      wasPlayingRef.current = true;
      closeButtonRef.current?.focus();
      return;
    }

    if (!wasPlayingRef.current) return;

    wasPlayingRef.current = false;

    if (restoreFocusRef.current && !duplicate) {
      requestAnimationFrame(() => {
        playButtonRef.current?.focus();
      });
    }

    restoreFocusRef.current = false;
  }, [playing, duplicate]);

  // Escape closes the active video.
  useEffect(() => {
    if (!playing) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closePlayer();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [playing, closePlayer]);

  const cardLabel = isVideo
    ? `Video testimonial from ${studentName}`
    : `Written testimonial from ${studentName}`;

  return (
    <li
      data-story-card
      role="group"
      aria-roledescription="slide"
      aria-label={`${cardLabel}, ${index + 1} of ${total}`}
      aria-hidden={duplicate ? true : undefined}
      className={[
        cardBase,
        duplicate ? "hidden pointer-events-none md:flex" : "",
      ].join(" ")}
    >
      {isVideo ? (
        playing ? (
          <div
            className="absolute inset-0 flex items-center justify-center bg-black"
            role="group"
            aria-label={`Video player for ${studentName}`}
          >
            {item.videoUrl ? (
              <video
                className="h-full w-full bg-black object-contain"
                src={item.videoUrl}
                poster={posterSrc || undefined}
                controls
                autoPlay
                playsInline
                preload="metadata"
                aria-label={`Video testimonial from ${studentName}`}
                onEnded={handleVideoEnded}
                onError={closePlayer}
              />
            ) : (
              <iframe
                className="h-full w-full bg-black"
                title={`Video testimonial from ${studentName}`}
                allow="autoplay; encrypted-media; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(
                  item.videoId || ""
                )}?autoplay=1&rel=0`}
              />
            )}

            {/* Works for both MP4 and YouTube players. */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closePlayer}
              aria-label="Close video and return to testimonial"
              className="absolute right-3 top-3 z-20 grid size-10 place-items-center rounded-full border border-white/25 bg-black/65 text-xl leading-none text-white backdrop-blur-sm transition-colors hover:bg-black/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              ×
            </button>
          </div>
        ) : (
          <>
            {posterSrc ? (
              <Image
                src={posterSrc}
                alt=""
                fill
                sizes="(min-width: 768px) 370px, 82vw"
                className="object-cover"
              />
            ) : (
              <div aria-hidden="true" className="absolute inset-0">
                <ProfilePlaceholder
                  variant="student"
                  index={index + 1}
                  className="size-full"
                />
              </div>
            )}

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#07111c]/25"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#101820]/85 via-transparent to-[#101820]/10"
            />

            <div className="relative z-10 flex flex-1 flex-col items-center justify-between p-6 text-white">
              <span aria-hidden="true" />

              {canPlay ? (
                <button
                  ref={playButtonRef}
                  type="button"
                  onClick={openPlayer}
                  aria-label={`Play video testimonial from ${studentName}`}
                  className="grid size-16 place-items-center rounded-full bg-white/95 text-[#17212b] shadow-[0_8px_28px_rgba(0,0,0,0.22)] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <RiPlayFill
                    aria-hidden="true"
                    className="ml-0.5 size-7"
                  />
                </button>
              ) : (
                <span
                  aria-hidden="true"
                  className="grid size-16 place-items-center rounded-full border border-white/40 bg-black/20 text-xs font-semibold text-white"
                >
                  Video
                </span>
              )}

              <div className="w-full text-left">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75">
                  Student testimonial
                </p>

                <p className="mt-2 text-base font-bold leading-snug text-white">
                  {studentName}
                </p>

                {item.detail ? (
                  <p className="mt-1 text-xs leading-relaxed text-white/80">
                    {item.detail}
                  </p>
                ) : null}
              </div>
            </div>
          </>
        )
      ) : (
        <div className="flex h-full flex-col p-6 sm:p-8">
          <span
            aria-hidden="true"
            className="text-[58px] font-semibold leading-[0.72] text-[#267442]"
          >
            “
          </span>

          <blockquote className="mt-9 max-w-[34ch] text-[clamp(20px,1.7vw,27px)] font-medium leading-[1.38] tracking-[-0.03em] text-text-primary">
            {item.text || "Add an approved student quote here."}
          </blockquote>

          <div className="mt-auto pt-8">
            <Person item={item} />
          </div>
        </div>
      )}
    </li>
  );
});

export function Stories({ items }: { items: Testimonial[] }) {
  const trackRef = useRef<HTMLUListElement>(null);

  const syncMarqueeRef = useRef<(() => void) | null>(null);
  const videoActiveRef = useRef(false);
  const manualPauseRef = useRef(false);

  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [manuallyPaused, setManuallyPaused] = useState(false);

  const itemCount = items.length;

  /*
   * Derive the active player from the current items.
   * If a testimonial is removed, this automatically becomes null.
   * No state update inside an effect is needed.
   */
  const activePlayingKey =
    playingKey !== null &&
    items.some(
      (item, index) => getCardKey(item, index) === playingKey
    )
      ? playingKey
      : null;

  const videoPlaying = activePlayingKey !== null;

  const handlePlay = useCallback((cardKey: string) => {
    setPlayingKey(cardKey);
  }, []);

  const handleClose = useCallback((cardKey: string) => {
    setPlayingKey((current) =>
      current === cardKey ? null : current
    );
  }, []);

  // Synchronize the animation with React state using refs.
  useEffect(() => {
    videoActiveRef.current = videoPlaying;
    syncMarqueeRef.current?.();
  }, [videoPlaying]);

  useEffect(() => {
    manualPauseRef.current = manuallyPaused;
    syncMarqueeRef.current?.();
  }, [manuallyPaused]);

  useEffect(() => {
    const track = trackRef.current;

    if (!track) return;

    // A single item does not need a looping animation.
    if (itemCount < 2) {
      utils.set(track, { x: 0 });
      track.dataset.marqueeReady = "false";
      return;
    }

    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
    const desktop = window.matchMedia(DESKTOP_BREAKPOINT);

    let animation: ReturnType<typeof animate> | null = null;
    let scope: ReturnType<typeof createScope> | null = null;

    let loopDistance = 0;
    let frame: number | null = null;

    let pointerOverTrack = false;
    let focusWithinTrack = false;

    const syncMarquee = () => {
      if (!animation) return;

      const shouldPause =
        pointerOverTrack ||
        focusWithinTrack ||
        videoActiveRef.current ||
        manualPauseRef.current ||
        document.hidden;

      if (shouldPause) {
        animation.pause();
      } else {
        animation.play();
      }
    };

    const resetAnimation = () => {
      animation?.pause();
      scope?.revert();

      animation = null;
      scope = null;
      loopDistance = 0;

      utils.set(track, { x: 0 });
      track.dataset.marqueeReady = "false";
    };

    /*
     * Measure from the first card to its matching duplicate.
     * This accounts for the gap and avoids an inaccurate
     * scrollWidth / 2 loop calculation.
     */
    const measureLoopDistance = () => {
      const cards = track.querySelectorAll<HTMLElement>(
        "[data-story-card]"
      );

      const firstCard = cards[0];
      const duplicateStart = cards[itemCount];

      if (!firstCard || !duplicateStart) return 0;

      return (
        duplicateStart.getBoundingClientRect().left -
        firstCard.getBoundingClientRect().left
      );
    };

    const start = (force = false) => {
      // Mobile uses native horizontal scrolling.
      // Reduced-motion users get a static row.
      if (!desktop.matches || reducedMotion.matches) {
        resetAnimation();
        return;
      }

      const distance = measureLoopDistance();

      if (distance <= 0) {
        resetAnimation();
        return;
      }

      // Avoid restarting when the measured distance has not changed.
      if (
        !force &&
        animation &&
        Math.abs(distance - loopDistance) < 1
      ) {
        syncMarquee();
        return;
      }

      resetAnimation();
      loopDistance = distance;

      scope = createScope({ root: track });

      scope.add(() => {
        utils.set(track, { x: 0 });

        animation = animate(track, {
          x: -distance,
          duration: Math.max(36_000, distance * 34),
          ease: "linear",
          loop: true,
          autoplay: true,
        });
      });

      track.dataset.marqueeReady = "true";
      syncMarquee();
    };

    const scheduleStart = () => {
      if (frame !== null) {
        cancelAnimationFrame(frame);
      }

      frame = requestAnimationFrame(() => {
        frame = null;
        start();
      });
    };

    const restart = () => {
      start(true);
    };

    const handlePointerEnter = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      pointerOverTrack = true;
      syncMarquee();
    };

    const handlePointerLeave = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      pointerOverTrack = false;
      syncMarquee();
    };

    const handleFocusIn = () => {
      focusWithinTrack = true;
      syncMarquee();
    };

    const handleFocusOut = (event: FocusEvent) => {
      const nextTarget = event.relatedTarget;

      if (
        nextTarget instanceof Node &&
        track.contains(nextTarget)
      ) {
        return;
      }

      focusWithinTrack = false;
      syncMarquee();
    };

    const handleVisibilityChange = () => {
      syncMarquee();
    };

    syncMarqueeRef.current = syncMarquee;

    track.addEventListener("pointerenter", handlePointerEnter);
    track.addEventListener("pointerleave", handlePointerLeave);
    track.addEventListener("focusin", handleFocusIn);
    track.addEventListener("focusout", handleFocusOut);

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    const observer = new ResizeObserver(scheduleStart);
    observer.observe(track);

    desktop.addEventListener("change", restart);
    reducedMotion.addEventListener("change", restart);

    return () => {
      if (frame !== null) {
        cancelAnimationFrame(frame);
      }

      observer.disconnect();

      desktop.removeEventListener("change", restart);
      reducedMotion.removeEventListener("change", restart);

      track.removeEventListener("pointerenter", handlePointerEnter);
      track.removeEventListener("pointerleave", handlePointerLeave);
      track.removeEventListener("focusin", handleFocusIn);
      track.removeEventListener("focusout", handleFocusOut);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      syncMarqueeRef.current = null;
      resetAnimation();
    };
  }, [itemCount]);

  if (itemCount === 0) return null;

  // Render one list on mobile and two copies for the desktop loop.
  const renderedItems =
    itemCount > 1 ? [...items, ...items] : items;

  return (
    <section
      id="stories"
      role="region"
      aria-labelledby="stories-title"
      aria-roledescription="carousel"
      className="overflow-hidden pb-[clamp(64px,8vw,116px)] pt-[clamp(48px,6vw,84px)]"
    >
      <div className="mx-auto flex w-full max-w-[1850px] flex-col gap-6 px-[clamp(20px,7.8vw,132px)] sm:flex-row sm:items-end sm:justify-between sm:gap-8">
        <div className="max-w-[780px]">
          <h2
            id="stories-title"
            className="t-section text-text-primary"
          >
            Stories worth sharing.
          </h2>

          <p className="t-lead mt-4 max-w-[640px] text-text-secondary">
            Hear from learners about their preparation, the support
            they received and the small milestones that kept them
            moving forward.
          </p>
        </div>

        <div className="hidden shrink-0 md:flex">
          <button
            type="button"
            onClick={() =>
              setManuallyPaused((current) => !current)
            }
            aria-pressed={manuallyPaused}
            aria-label={
              manuallyPaused
                ? "Resume automatic testimonial movement"
                : "Pause automatic testimonial movement"
            }
            className="inline-flex items-center gap-2 rounded-full border border-[#e6e8e4] bg-white px-4 py-2.5 text-xs font-semibold text-text-primary transition-colors hover:bg-[#f7f8f6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#267442]"
          >
            {manuallyPaused ? (
              <RiPlayFill
                aria-hidden="true"
                className="size-4"
              />
            ) : (
              <RiPauseFill
                aria-hidden="true"
                className="size-4"
              />
            )}

            {manuallyPaused ? "Play stories" : "Pause stories"}
          </button>
        </div>
      </div>

      <div className="mt-[clamp(28px,3.2vw,48px)] w-full snap-x snap-mandatory touch-pan-x overscroll-x-contain overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:overflow-hidden">
        <ul
          ref={trackRef}
          aria-label="Student testimonials"
          className="flex w-max gap-5 px-[clamp(20px,7.8vw,132px)] pb-3"
        >
          {renderedItems.map((item, index) => {
            const duplicate = index >= itemCount;
            const sourceIndex = index % itemCount;
            const cardKey = getCardKey(item, sourceIndex);

            return (
              <StoryCard
                key={
                  duplicate
                    ? `duplicate-${cardKey}`
                    : `original-${cardKey}`
                }
                cardKey={cardKey}
                item={item}
                index={sourceIndex}
                total={itemCount}
                playing={
                  !duplicate && activePlayingKey === cardKey
                }
                duplicate={duplicate}
                onPlay={handlePlay}
                onClose={handleClose}
              />
            );
          })}
        </ul>
      </div>

      <p className="mt-1 px-5 text-center text-xs text-text-secondary md:hidden">
        Swipe or drag to explore more stories
      </p>
    </section>
  );
}