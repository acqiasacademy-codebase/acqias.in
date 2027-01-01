"use client";

import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import { usePerformanceMode } from "@/components/performance/PerformanceProvider";
import { subscribeMediaQuery } from "@/lib/media-query";
import { RiPlayFill } from "@remixicon/react";

import type { Testimonial } from "@/types";

const cardBase =
  "relative flex h-[clamp(360px,29vw,450px)] w-[min(82vw,370px)] shrink-0 snap-start flex-col overflow-hidden rounded-[22px] border border-[#e6e8e4] bg-white";

const END_OF_VIDEO_DELAY_MS = 1500;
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
  const [posterFailed, setPosterFailed] = useState(false);
  const [youtubeThumbnailFailed, setYoutubeThumbnailFailed] = useState(false);
  const [previewFailed, setPreviewFailed] = useState(false);
  const [previewFrameReady, setPreviewFrameReady] = useState(false);

  const hasVideoSource = Boolean(item.videoUrl || item.videoId);
  const isVideo = item.kind === "video" || hasVideoSource;

  const canPlay = hasVideoSource;
  const posterSrc = item.videoPoster || item.photoUrl;

  const youtubeThumbnail = item.videoId
    ? `https://i.ytimg.com/vi/${encodeURIComponent(
        item.videoId
      )}/hqdefault.jpg`
    : null;
  const visiblePoster = posterSrc && !posterFailed ? posterSrc : null;
  const visibleYoutubeThumbnail =
    youtubeThumbnail && !youtubeThumbnailFailed
      ? youtubeThumbnail
      : null;

  // Muted previews play only while on screen, and never in Lite Mode.
  const { isLiteMode, isMotionPaused } = usePerformanceMode();
  const previewRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = previewRef.current;
    if (!video || typeof IntersectionObserver === "undefined") return;

    let isVisible = false;
    const sync = () => {
      if (isVisible && !isMotionPaused && !document.hidden) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver((entries) => {
      isVisible = Boolean(entries[0]?.isIntersecting);
      sync();
    });

    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [isLiteMode, isMotionPaused, playing, previewFailed]);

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

  // Clean up video reset timers.
  useEffect(() => {
    if (!playing) {
      clearResetTimer();
    }

    return clearResetTimer;
  }, [playing, clearResetTimer]);

  // Manage focus when opening and closing the video.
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
      aria-hidden={duplicate && !playing ? true : undefined}
      className={cardBase}
    >
      {isVideo ? (
        playing ? (
          <div
            className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-[inherit] bg-black"
            role="group"
            aria-label={`Video player for ${studentName}`}
          >
            {item.videoUrl ? (
              <video
                key={item.videoUrl}
                className="absolute inset-0 size-full bg-black object-cover object-center"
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
              <div className="absolute inset-0 overflow-hidden [container-type:size]">
                <iframe
                  className="absolute left-1/2 top-1/2 h-full max-w-none -translate-x-1/2 -translate-y-1/2 border-0"
                  style={{
                    width: "177.78cqh",
                    height: "100%",
                  }}
                  title={`Video testimonial from ${studentName}`}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(
                    item.videoId || ""
                  )}?autoplay=1&rel=0&playsinline=1`}
                />
              </div>
            )}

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
            {/* A real, muted MP4 preview replaces the illustrated placeholder. */}
            {visiblePoster ? (
              <Image
                src={visiblePoster}
                alt=""
                fill
                sizes="(min-width: 451px) 370px, 82vw"
                className="object-cover object-[center_20%]"
                onError={() => setPosterFailed(true)}
              />
            ) : visibleYoutubeThumbnail ? (
              <Image
                src={visibleYoutubeThumbnail}
                alt=""
                fill
                sizes="(min-width: 451px) 370px, 82vw"
                className="object-cover object-[center_20%]"
                onError={() => setYoutubeThumbnailFailed(true)}
              />
            ) : (
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,#384553_0%,#1b2630_48%,#0c1218_100%)]"
              />
            )}

            {item.videoUrl && !previewFailed && !isLiteMode ? (
              <video
                ref={previewRef}
                className={`absolute inset-0 z-[1] size-full bg-[#101820] object-cover object-center transition-opacity duration-300 ${
                  previewFrameReady ? "opacity-100" : "opacity-0"
                }`}
                src={item.videoUrl}
                poster={visiblePoster || undefined}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
                tabIndex={-1}
                disablePictureInPicture
                onPlaying={() => setPreviewFrameReady(true)}
                onError={() => {
                  setPreviewFrameReady(false);
                  setPreviewFailed(true);
                }}
              />
            ) : null}

            {/* Keep the footage slightly dark so the play control and student details stay readable. */}
            <div
              aria-hidden="true"
              className="absolute inset-0 z-[2] bg-black/20"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 z-[3] bg-gradient-to-t from-[#101820]/85 via-[#101820]/5 to-[#101820]/10"
            />

            <div className="relative z-10 flex flex-1 flex-col items-center justify-between p-6 text-white">
              <span aria-hidden="true" />

              {canPlay ? (
                <button
                  ref={playButtonRef}
                  type="button"
                  onClick={openPlayer}
                  tabIndex={duplicate ? -1 : undefined}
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
            {item.text}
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
  const viewportRef = useRef<HTMLDivElement>(null);
  const { isLiteMode, isMotionPaused } = usePerformanceMode();
  const motionPausedRef = useRef(isMotionPaused);

  const animationRef = useRef<Animation | null>(null);
  const loopDistanceRef = useRef(0);
  const dragRef = useRef<{ x: number; time: number; moved: boolean } | null>(null);
  const draggedRef = useRef(false);
  const syncMarqueeRef = useRef<(() => void) | null>(null);
  const videoActiveRef = useRef(false);
  const pointerInsideRef = useRef(false);
  const focusInsideRef = useRef(false);

  const [playingKey, setPlayingKey] = useState<string | null>(null);

  // Never render empty quote/video placeholders as public-facing testimonials.
  const visibleItems = items.filter((item) =>
    item.kind === "video"
      ? Boolean(item.videoUrl || item.videoId)
      : Boolean(item.text?.trim()),
  );
  const itemCount = visibleItems.length;

  // Duplicate the list for continuous mobile and desktop animation.
  const renderedItems =
    itemCount > 1 ? [...visibleItems, ...visibleItems] : visibleItems;

  // Derive active playback from the current testimonial data.
  const activePlayingKey =
    playingKey !== null &&
    renderedItems.some(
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

  const handlePointerEnter = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    pointerInsideRef.current = true;
    syncMarqueeRef.current?.();
  }, []);

  const handlePointerLeave = useCallback(() => {
    pointerInsideRef.current = false;
    syncMarqueeRef.current?.();
  }, []);

  const handleFocus = useCallback((event: FocusEvent<HTMLDivElement>) => {
    if (!event.target.matches(":focus-visible")) return;
    focusInsideRef.current = true;
    syncMarqueeRef.current?.();
  }, []);

  // Drag or swipe by scrubbing the running animation, so the loop never ends.
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    draggedRef.current = false;
    const animation = animationRef.current;
    if (!animation || videoActiveRef.current || event.button !== 0) return;
    dragRef.current = { x: event.clientX, time: Number(animation.currentTime ?? 0), moved: false };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const animation = animationRef.current;
    if (!drag || !animation) return;

    const dx = event.clientX - drag.x;
    if (!drag.moved) {
      if (Math.abs(dx) < 6) return;
      drag.moved = true;
      draggedRef.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      animation.pause();
    }

    const duration = Number(animation.effect?.getTiming().duration);
    const time = drag.time - (dx / loopDistanceRef.current) * duration;
    animation.currentTime = ((time % duration) + duration) % duration;
  };

  const handlePointerEnd = () => {
    if (!dragRef.current) return;
    dragRef.current = null;
    syncMarqueeRef.current?.();
  };

  const handleBlur = useCallback((event: FocusEvent<HTMLDivElement>) => {
    if (
      event.relatedTarget instanceof Node &&
      event.currentTarget.contains(event.relatedTarget)
    ) {
      return;
    }

    focusInsideRef.current = false;
    syncMarqueeRef.current?.();
  }, []);

  // An open video or the page-level pause button holds the marquee.
  useEffect(() => {
    videoActiveRef.current = videoPlaying;
    motionPausedRef.current = isMotionPaused;
    syncMarqueeRef.current?.();
  }, [videoPlaying, isMotionPaused]);

  useEffect(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;

    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
    let animation: Animation | null = null;
    let frame: number | null = null;
    let isVisible = false;

    const syncMarquee = () => {
      if (!animation) return;

      if (
        dragRef.current?.moved ||
        motionPausedRef.current ||
        videoActiveRef.current ||
        pointerInsideRef.current ||
        focusInsideRef.current ||
        document.hidden ||
        !isVisible
      ) {
        animation.pause();
      } else {
        animation.play();
      }
    };

    const resetAnimation = (staticMode = false) => {
      animation?.cancel();
      animation = null;
      animationRef.current = null;
      loopDistanceRef.current = 0;

      viewport.dataset.marqueeStatic = String(staticMode);
      track.dataset.marqueeReady = staticMode ? "static" : "false";
    };

    const measureLoopDistance = () => {
      const cards = track.querySelectorAll<HTMLElement>("[data-story-card]");
      const firstCard = cards[0];
      const duplicateStart = cards[itemCount];

      if (!firstCard || !duplicateStart) return 0;

      return (
        duplicateStart.getBoundingClientRect().left -
        firstCard.getBoundingClientRect().left
      );
    };

    const start = () => {
      if (reducedMotion.matches || isLiteMode || itemCount < 2) {
        resetAnimation(true);
        return;
      }

      // Duplicates must be displayed to be measured.
      viewport.dataset.marqueeStatic = "false";
      const distance = measureLoopDistance();
      if (distance <= 0) {
        resetAnimation(true);
        return;
      }

      if (animation && Math.abs(distance - loopDistanceRef.current) < 1) {
        syncMarquee();
        return;
      }

      resetAnimation(true);
      loopDistanceRef.current = distance;
      viewport.scrollLeft = 0;
      viewport.dataset.marqueeStatic = "false";
      track.dataset.marqueeReady = "true";
      animation = track.animate(
        [{ transform: "translateX(0)" }, { transform: `translateX(${-distance}px)` }],
        { duration: Math.max(36_000, distance * 34), iterations: Infinity },
      );
      animationRef.current = animation;
      syncMarquee();
    };

    const scheduleStart = () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        frame = null;
        start();
      });
    };

    const visibilityObserver =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
              syncMarquee();
            },
            { threshold: 0.05, rootMargin: "120px 0px" },
          );

    visibilityObserver?.observe(viewport);

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(scheduleStart);
    resizeObserver?.observe(track);

    if (!resizeObserver) {
      window.addEventListener("resize", scheduleStart, { passive: true });
    }

    syncMarqueeRef.current = syncMarquee;
    document.addEventListener("visibilitychange", syncMarquee);
    const unsubscribeMotion = subscribeMediaQuery(
      reducedMotion,
      scheduleStart,
    );

    start();

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      visibilityObserver?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", scheduleStart);
      document.removeEventListener("visibilitychange", syncMarquee);
      unsubscribeMotion();
      syncMarqueeRef.current = null;
      resetAnimation(false);
    };
  }, [itemCount, isLiteMode]);

  if (itemCount === 0) return null;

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
      </div>

      {/* Testimonial marquee. */}
      <div
        ref={viewportRef}
        role="group"
        data-marquee-static="true"
        className="story-marquee-viewport select-none data-[marquee-static=false]:cursor-grab data-[marquee-static=false]:touch-pan-y mt-[clamp(28px,3.2vw,48px)] w-full overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-600"
        tabIndex={0}
        aria-label="Student testimonials. Automatic motion pauses while hovered or focused. Drag or swipe to browse."
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          // A drag that ends on a play button must not open the video.
          if (draggedRef.current && event.detail > 0) {
            event.preventDefault();
            event.stopPropagation();
          }
          draggedRef.current = false;
        }}
        onFocus={handleFocus}
        onBlur={handleBlur}
      >
        <ul
          ref={trackRef}
          aria-label="Student testimonials"
          data-marquee-ready="static"
          className="flex w-max gap-5 px-[clamp(20px,7.8vw,132px)] pb-3"
        >
          {renderedItems.map((item, index) => {
            const duplicate = index >= itemCount;
            const sourceIndex = index % itemCount;
            const cardKey = getCardKey(item, index);

            return (
              <StoryCard
                key={`${duplicate ? "duplicate" : "original"}-${cardKey}`}
                cardKey={cardKey}
                item={item}
                index={sourceIndex}
                total={itemCount}
                playing={activePlayingKey === cardKey}
                duplicate={duplicate}
                onPlay={handlePlay}
                onClose={handleClose}
              />
            );
          })}
        </ul>
      </div>
    </section>
  );
}