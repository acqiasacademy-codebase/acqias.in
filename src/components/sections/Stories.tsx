
"use client";

import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
} from "react";
import Image from "next/image";
import { animate, createScope, utils } from "animejs";
import { RiPlayFill } from "@remixicon/react";

import { ProfilePlaceholder } from "@/components/illustrations/ProfilePlaceholder";
import type { Testimonial } from "@/types";

const cardBase =
  "relative flex h-[clamp(360px,29vw,450px)] w-[min(82vw,370px)] shrink-0 snap-start flex-col overflow-hidden rounded-[22px] border border-[#e6e8e4] bg-white";

const END_OF_VIDEO_DELAY_MS = 1500;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type NetworkConnection = EventTarget & {
  effectiveType?: string;
  saveData?: boolean;
};

type NavigatorWithConnection = Navigator & {
  connection?: NetworkConnection;
};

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

/**
 * Muted inline preview for MP4 testimonial videos.
 *
 * Preview playback starts only when the card is visible.
 * It stops when the card leaves the viewport, another video
 * opens, or the browser tab becomes hidden.
 */
const VideoPreview = memo(function VideoPreview({
  src,
  poster,
  paused,
}: {
  src: string;
  poster?: string;
  paused: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (!video || videoFailed) return;

    const motionQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    const connection = (navigator as NavigatorWithConnection).connection;
    let isVisible = false;

    const canPlayMotion = () => {
      const dataSaverEnabled = Boolean(connection?.saveData);
      const verySlowNetwork = ["slow-2g", "2g"].includes(
        connection?.effectiveType ?? "",
      );

      return !motionQuery.matches && !dataSaverEnabled && !verySlowNetwork;
    };

    const syncPlayback = () => {
      if (paused || !isVisible || document.hidden || !canPlayMotion()) {
        video.pause();
        return;
      }

      video.play().catch(() => {
        // Keep the poster visible if autoplay is unavailable.
      });
    };

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries: IntersectionObserverEntry[]) => {
              const entry = entries[0];

              if (!entry) return;

              isVisible = entry.isIntersecting;
              syncPlayback();
            },
            {
              threshold: 0.05,
              rootMargin: "80px",
            },
          );

    if (observer) {
      observer.observe(video);
    } else {
      // Older browsers still get a poster and a usable play button.
      isVisible = false;
    }

    const handlePreferenceChange = () => {
      syncPlayback();
    };

    const handleVisibilityChange = () => {
      syncPlayback();
    };

    motionQuery.addEventListener("change", handlePreferenceChange);
    connection?.addEventListener("change", handlePreferenceChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      observer?.disconnect();
      motionQuery.removeEventListener("change", handlePreferenceChange);
      connection?.removeEventListener("change", handlePreferenceChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      video.pause();
    };
  }, [paused, src, videoFailed]);

  if (videoFailed) return null;

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster || undefined}
      onPlaying={() => setVideoPlaying(true)}
      onPause={() => setVideoPlaying(false)}
      onError={() => {
        setVideoFailed(true);
        setVideoPlaying(false);
      }}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className={`pointer-events-none absolute inset-0 size-full object-cover object-[center_20%] transition-opacity duration-300 motion-reduce:transition-none ${videoPlaying ? "opacity-100" : "opacity-0"}`}
    />
  );
});

type StoryCardProps = {
  item: Testimonial;
  index: number;
  total: number;
  cardKey: string;
  playing: boolean;
  previewPaused: boolean;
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
  previewPaused,
  duplicate = false,
  onPlay,
  onClose,
}: StoryCardProps) {
  const studentName = item.studentName?.trim() || "Student";
  const [posterFailed, setPosterFailed] = useState(false);
  const [youtubeThumbnailFailed, setYoutubeThumbnailFailed] = useState(false);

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
            {/* Poster or student image. */}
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
                className="absolute inset-0 bg-[#111]"
              >
                <ProfilePlaceholder
                  variant="student"
                  index={index + 1}
                  className="size-full"
                />
              </div>
            )}

            {/* Actual MP4 preview. */}
            {item.videoUrl ? (
              <VideoPreview
                src={item.videoUrl}
                poster={visiblePoster || visibleYoutubeThumbnail || undefined}
                paused={previewPaused}
              />
            ) : null}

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
  const pointerInsideRef = useRef(false);
  const focusInsideRef = useRef(false);

  const [playingKey, setPlayingKey] = useState<string | null>(null);

  const itemCount = items.length;

  // Duplicate the list for continuous mobile and desktop animation.
  const renderedItems =
    itemCount > 1 ? [...items, ...items] : items;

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

  const handlePointerEnter = useCallback(() => {
    pointerInsideRef.current = true;
    syncMarqueeRef.current?.();
  }, []);

  const handlePointerLeave = useCallback(() => {
    pointerInsideRef.current = false;
    syncMarqueeRef.current?.();
  }, []);

  const handleFocus = useCallback(() => {
    focusInsideRef.current = true;
    syncMarqueeRef.current?.();
  }, []);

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

  // Pause the marquee while a full testimonial video is open.
  useEffect(() => {
    videoActiveRef.current = videoPlaying;
    syncMarqueeRef.current?.();
  }, [videoPlaying]);

  useEffect(() => {
    const track = trackRef.current;

    if (!track) return;

    // One testimonial does not need a looping animation.
    if (itemCount < 2) {
      utils.set(track, { x: 0 });
      track.dataset.marqueeReady = "false";
      return;
    }

    const reducedMotion = window.matchMedia(
      REDUCED_MOTION_QUERY
    );

    let animation: ReturnType<typeof animate> | null = null;
    let scope: ReturnType<typeof createScope> | null = null;

    let loopDistance = 0;
    let frame: number | null = null;

    const syncMarquee = () => {
      if (!animation) return;

      if (
        videoActiveRef.current ||
        pointerInsideRef.current ||
        focusInsideRef.current ||
        document.hidden
      ) {
        animation.pause();
      } else {
        animation.play();
      }
    };

    const resetAnimation = (staticMode = false) => {
      animation?.pause();
      scope?.revert();

      animation = null;
      scope = null;
      loopDistance = 0;

      utils.set(track, { x: 0 });
      track.dataset.marqueeReady = staticMode ? "static" : "false";
    };

    // Measure the exact distance between original and duplicated cards.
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
      // Respect the operating system's reduced-motion preference.
      if (reducedMotion.matches) {
        resetAnimation(true);
        return;
      }

      const distance = measureLoopDistance();

      if (distance <= 0) {
        resetAnimation(true);
        return;
      }

      // Do not unnecessarily restart an unchanged animation.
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

    const handleVisibilityChange = () => {
      syncMarquee();
    };

    syncMarqueeRef.current = syncMarquee;

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    const observer =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(scheduleStart);

    observer?.observe(track);

    if (!observer) {
      window.addEventListener("resize", scheduleStart, { passive: true });
      scheduleStart();
    }

    reducedMotion.addEventListener("change", restart);

    return () => {
      if (frame !== null) {
        cancelAnimationFrame(frame);
      }

      observer?.disconnect();
      window.removeEventListener("resize", scheduleStart);

      reducedMotion.removeEventListener("change", restart);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      syncMarqueeRef.current = null;
      resetAnimation();
    };
  }, [itemCount]);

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

      {/* Continuous marquee on mobile, tablet and desktop. */}
      <div
        className="story-marquee-viewport mt-[clamp(28px,3.2vw,48px)] w-full overflow-hidden touch-pan-y focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-600"
        tabIndex={0}
        aria-label="Student testimonials. Automatic motion pauses while hovered or focused. Scroll horizontally when automatic motion is unavailable."
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
      >
        <ul
          ref={trackRef}
          aria-label="Student testimonials"
          data-marquee-ready="false"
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
                previewPaused={videoPlaying}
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