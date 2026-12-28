"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, createScope, utils } from "animejs";
import { RiPlayFill } from "@remixicon/react";
import { ProfilePlaceholder } from "@/components/illustrations/ProfilePlaceholder";
import type { Testimonial } from "@/types";

const cardBase = "relative flex h-[clamp(360px,29vw,450px)] w-[min(82vw,370px)] shrink-0 snap-start flex-col overflow-hidden rounded-[22px] border border-[#e6e8e4] bg-white";

function Person({ item }: { item: Testimonial }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-[#e8f4eb] text-sm font-bold text-[#267442]">
        {item.studentName.trim().charAt(0).toUpperCase() || "S"}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-bold text-text-primary">{item.studentName}</span>
        <span className="mt-0.5 block truncate text-xs text-text-secondary">{item.detail}</span>
      </span>
    </div>
  );
}

function StoryCard({
  item,
  index,
  duplicate = false,
  onPlaybackChange,
}: {
  item: Testimonial;
  index: number;
  duplicate?: boolean;
  onPlaybackChange: (playing: boolean) => void;
}) {
  const isVideo = item.kind === "video" || Boolean(item.videoId || item.videoUrl);
  const [playing, setPlaying] = useState(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closePlayer = () => {
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = null;
    setPlaying(false);
    onPlaybackChange(false);
  };

  const openPlayer = () => {
    if (!item.videoUrl && !item.videoId) return;
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = null;
    setPlaying(true);
    onPlaybackChange(true);
  };

  const handleVideoEnded = () => {
    // Briefly retain the final frame, then restore the original student card.
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(closePlayer, 1500);
  };

  useEffect(() => () => {
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    onPlaybackChange(false);
    // The callback only updates stable refs/state in the parent.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <li
      data-story-card
      className={`${cardBase} ${duplicate ? "hidden md:flex" : ""}`}
      aria-label={isVideo ? `Video testimonial from ${item.studentName}` : `Written testimonial from ${item.studentName}`}
    >
      {isVideo ? (
        playing ? (
          <div className="absolute inset-0 flex items-center justify-center bg-black">
            {item.videoUrl ? (
              <video
                key={item.videoUrl}
                className="h-full w-full bg-black object-contain"
                src={item.videoUrl}
                poster={item.videoPoster || item.photoUrl}
                controls
                autoPlay
                playsInline
                preload="metadata"
                aria-label={`Video testimonial from ${item.studentName}`}
                onEnded={handleVideoEnded}
                onError={closePlayer}
              />
            ) : (
              <>
                <iframe
                  className="h-full w-full bg-black"
                  title={`Video testimonial from ${item.studentName}`}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.videoId || "")}?autoplay=1&rel=0`}
                />
                <button
                  type="button"
                  onClick={closePlayer}
                  aria-label="Return to testimonial details"
                  className="absolute right-3 top-3 z-20 grid size-9 place-items-center rounded-full border border-white/25 bg-black/55 text-xl leading-none text-white backdrop-blur-sm transition-colors hover:bg-black/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  ×
                </button>
              </>
            )}
          </div>
        ) : (
          <>
            {item.videoPoster || item.photoUrl ? (
              <Image
                src={item.videoPoster || item.photoUrl || ""}
                alt=""
                fill
                sizes="(min-width: 700px) 370px, 82vw"
                className="object-cover"
              />
            ) : (
              <div aria-hidden className="absolute inset-0">
                <ProfilePlaceholder variant="student" index={index + 1} className="size-full" />
              </div>
            )}
            {/* A restrained dark tint keeps the play control and student details readable. */}
            <div aria-hidden="true" className="absolute inset-0 bg-[#07111c]/25" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#101820]/85 via-transparent to-[#101820]/10" />
            <div className="relative z-10 flex flex-1 flex-col items-center justify-between p-6 text-white">
              <span />
              <button
                type="button"
                disabled={!item.videoUrl && !item.videoId}
                onClick={openPlayer}
                aria-label={`Play video testimonial from ${item.studentName}`}
                className="grid size-16 place-items-center rounded-full bg-white/95 text-[#17212b] shadow-[0_8px_28px_rgba(0,0,0,0.22)] transition duration-200 hover:scale-105 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-default"
              >
                <RiPlayFill aria-hidden className="ml-0.5 size-7" />
              </button>
              <div className="w-full text-left">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75">Student testimonial</p>
                <p className="mt-2 text-base font-bold leading-snug text-white">{item.studentName}</p>
                <p className="mt-1 text-xs leading-relaxed text-white/80">{item.detail}</p>
              </div>
            </div>
          </>
        )
      ) : (
        <div className="flex h-full flex-col p-6 sm:p-8">
          <span aria-hidden className="text-[58px] font-semibold leading-[0.72] text-yellow-500">“</span>
          <blockquote className="mt-9 max-w-[34ch] text-[clamp(20px,1.7vw,27px)] font-medium leading-[1.38] tracking-[-0.03em] text-text-primary">{item.text || "Add an approved student quote here."}</blockquote>
          <div className="mt-auto pt-8"><Person item={item} /></div>
        </div>
      )}
    </li>
  );
}

export function Stories({ items }: { items: Testimonial[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const scopeRef = useRef<ReturnType<typeof createScope> | null>(null);
  const videoActiveRef = useRef(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const syncMarqueeRef = useRef<(() => void) | null>(null);

  const handlePlaybackChange = (playing: boolean) => {
    videoActiveRef.current = playing;
    setVideoPlaying(playing);
    syncMarqueeRef.current?.();
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track || items.length < 2) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 768px)");
    let animation: ReturnType<typeof animate> | null = null;
    let pointerOnCard = false;
    let focusWithinTrack = false;

    const syncMarquee = () => {
      if (!animation) return;
      if (pointerOnCard || focusWithinTrack || videoActiveRef.current) animation.pause();
      else animation.play();
    };

    const isStoryCard = (target: EventTarget | null) =>
      target instanceof Element && Boolean(target.closest("[data-story-card]"));

    const handlePointerOver = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !isStoryCard(event.target)) return;
      pointerOnCard = true;
      syncMarquee();
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (event.pointerType === "touch" || isStoryCard(event.relatedTarget)) return;
      pointerOnCard = false;
      syncMarquee();
    };

    const handleFocusIn = (event: FocusEvent) => {
      // Pause for keyboard navigation, but do not trap the marquee after a mouse click.
      focusWithinTrack = event.target instanceof HTMLElement && event.target.matches(":focus-visible");
      syncMarquee();
    };

    const handleFocusOut = (event: FocusEvent) => {
      if (track.contains(event.relatedTarget as Node | null)) return;
      focusWithinTrack = false;
      syncMarquee();
    };

    const start = () => {
      animation = null;
      scopeRef.current?.revert();
      scopeRef.current = null;

      // Touch devices use native horizontal scrolling instead of an auto-moving marquee.
      if (!desktop.matches || reducedMotion.matches) {
        utils.set(track, { x: 0 });
        track.dataset.marqueeReady = "false";
        return;
      }

      const distance = track.scrollWidth / 2;
      if (!distance) return;

      scopeRef.current = createScope({ root: track }).add(() => {
        utils.set(track, { x: 0 });
        animation = animate(track, {
          x: -distance,
          duration: Math.max(36000, distance * 34),
          ease: "linear",
          loop: true,
          autoplay: true,
        });
        track.dataset.marqueeReady = "true";
        syncMarquee();
      });
    };

    syncMarqueeRef.current = syncMarquee;
    track.addEventListener("pointerover", handlePointerOver);
    track.addEventListener("pointerout", handlePointerOut);
    track.addEventListener("focusin", handleFocusIn);
    track.addEventListener("focusout", handleFocusOut);

    start();
    const observer = new ResizeObserver(start);
    observer.observe(track);
    desktop.addEventListener("change", start);
    reducedMotion.addEventListener("change", start);

    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", start);
      reducedMotion.removeEventListener("change", start);
      track.removeEventListener("pointerover", handlePointerOver);
      track.removeEventListener("pointerout", handlePointerOut);
      track.removeEventListener("focusin", handleFocusIn);
      track.removeEventListener("focusout", handleFocusOut);
      syncMarqueeRef.current = null;
      scopeRef.current?.revert();
      scopeRef.current = null;
    };
  }, [items.length]);

  if (!items.length) return null;
  const duplicated = [...items, ...items];

  return (
    <section id="stories" aria-labelledby="stories-title" className="overflow-hidden pb-[clamp(64px,8vw,116px)] pt-[clamp(48px,6vw,84px)]">
      <div className="mx-auto flex w-full max-w-[1850px] flex-col gap-6 px-[clamp(20px,7.8vw,132px)] sm:flex-row sm:items-end sm:justify-between sm:gap-8">
        <div className="max-w-[780px]">
          <h2 id="stories-title" className="t-section text-text-primary">Stories worth sharing.</h2>
          <p className="t-lead mt-4 max-w-[640px] text-text-secondary">Hear from learners about their preparation, the support they received and the small milestones that kept them moving forward.</p>
        </div>
      </div>
      <div className={`mt-[clamp(28px,3.2vw,48px)] w-full snap-x snap-mandatory touch-pan-x overscroll-x-contain scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:overflow-hidden ${videoPlaying ? "overflow-hidden" : "overflow-x-auto"}`}>
        <ul
          ref={trackRef}
          aria-label="Student testimonials. Swipe or drag to explore on mobile; animation pauses while a video is playing."
          className="flex w-max gap-5 px-[clamp(20px,7.8vw,132px)] pb-3"
        >
          {duplicated.map((item, index) => (
            <StoryCard
              key={`${item.id}-${index}`}
              item={item}
              index={index % items.length}
              duplicate={index >= items.length}
              onPlaybackChange={handlePlaybackChange}
            />
          ))}
        </ul>
      </div>
      <p className="mt-1 px-5 text-center text-xs text-text-secondary md:hidden">Swipe or drag to explore more stories</p>
    </section>
  );
}