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

function StoryCard({ item, index }: { item: Testimonial; index: number }) {
  const isVideo = item.kind === "video" || Boolean(item.videoId || item.videoUrl);
  const [playing, setPlaying] = useState(false);

  if (isVideo && playing && item.videoUrl) {
    return (
      <li data-story-card className={cardBase}>
        <video
          className="absolute inset-0 z-20 size-full bg-black object-contain"
          src={item.videoUrl}
          poster={item.videoPoster || item.photoUrl}
          controls
          autoPlay
          playsInline
          preload="metadata"
          aria-label={`Video testimonial from ${item.studentName}`}
          onEnded={() => setPlaying(false)}
        />
      </li>
    );
  }

  if (isVideo && playing && item.videoId) {
    return (
      <li data-story-card className={cardBase}>
        <iframe
          className="absolute inset-0 z-20 size-full"
          title={`Video testimonial from ${item.studentName}`}
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.videoId)}?autoplay=1&rel=0`}
        />
      </li>
    );
  }

  return (
    <li data-story-card className={cardBase}>
      {isVideo ? (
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
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#101820]/90 via-[#101820]/15 to-transparent" />
          <div className="relative z-10 flex flex-1 flex-col items-center justify-between p-6 text-white">
            <span />
            <button
              type="button"
              disabled={!item.videoUrl && !item.videoId}
              onClick={() => setPlaying(true)}
              aria-label={`Play video testimonial from ${item.studentName}`}
              className="grid size-16 place-items-center rounded-full bg-white text-[#17212b] transition-colors hover:bg-[#eef2ef] disabled:cursor-default"
            >
              <RiPlayFill aria-hidden className="ml-0.5 size-7" />
            </button>
            <div className="w-full">
              <p className="text-sm font-bold">Student video testimonial</p>
              <p className="mt-1 text-xs text-white/85">{item.studentName} · {item.detail}</p>
            </div>
          </div>
        </>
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

  useEffect(() => {
    const track = trackRef.current;
    if (!track || items.length < 2) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let distance = 0;
    let animation: ReturnType<typeof animate> | null = null;
    const pause = () => animation?.pause();
    const resume = () => animation?.play();
    const focusOut = (event: FocusEvent) => {
      if (!track.contains(event.relatedTarget as Node | null)) resume();
    };
    const start = () => {
      track.removeEventListener("mouseenter", pause);
      track.removeEventListener("mouseleave", resume);
      track.removeEventListener("focusin", pause);
      track.removeEventListener("focusout", focusOut);
      animation = null;
      scopeRef.current?.revert();
      scopeRef.current = null;
      if (media.matches) { utils.set(track, { x: 0 }); return; }
      distance = track.scrollWidth / 2;
      if (!distance) return;
      scopeRef.current = createScope({ root: track }).add(() => {
        utils.set(track, { x: 0 });
        animation = animate(track, { x: -distance, duration: Math.max(36000, distance * 34), ease: "linear", loop: true, autoplay: true });
        track.dataset.marqueeReady = "true";
        track.addEventListener("mouseenter", pause);
        track.addEventListener("mouseleave", resume);
        track.addEventListener("focusin", pause);
        track.addEventListener("focusout", focusOut);
      });
    };
    start();
    const observer = new ResizeObserver(() => start());
    observer.observe(track);
    media.addEventListener("change", start);
    return () => { observer.disconnect(); media.removeEventListener("change", start); track.removeEventListener("mouseenter", pause); track.removeEventListener("mouseleave", resume); track.removeEventListener("focusin", pause); track.removeEventListener("focusout", focusOut); scopeRef.current?.revert(); scopeRef.current = null; };
  }, [items.length]);

  if (!items.length) return null;
  const duplicated = [...items, ...items];
  return (
    <section id="stories" aria-labelledby="stories-title" className="overflow-hidden pb-[clamp(64px,8vw,116px)] pt-[clamp(48px,6vw,84px)]">
      <div className="mx-auto flex w-full max-w-[1850px] flex-col gap-6 px-[clamp(20px,7.8vw,132px)] sm:flex-row sm:items-end sm:justify-between sm:gap-8">
        <div className="max-w-[780px]"><h2 id="stories-title" className="t-section text-text-primary">Stories worth sharing.</h2><p className="t-lead mt-4 max-w-[640px] text-text-secondary">Hear from learners about their preparation, the support they received and the small milestones that kept them moving forward.</p></div>
      </div>
      <div className="mt-[clamp(28px,3.2vw,48px)] w-full overflow-hidden">
        <ul ref={trackRef} aria-label="Student testimonials; animation pauses when hovered or focused" className="flex w-max gap-5 px-[clamp(20px,7.8vw,132px)] pb-3">
          {duplicated.map((item, index) => <StoryCard key={`${item.id}-${index}`} item={item} index={index % items.length} />)}
        </ul>
      </div>
    </section>
  );
}