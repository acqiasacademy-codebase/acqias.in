"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { RiArrowLeftLine, RiArrowRightLine, RiPlayFill } from "@remixicon/react";
import { ProfilePlaceholder } from "@/components/illustrations/ProfilePlaceholder";
import type { Testimonial } from "@/types";

const cardBase =
  "relative flex h-[clamp(390px,28.5vw,462px)] w-[min(84vw,370px)] shrink-0 snap-start flex-col overflow-hidden rounded-[22px] border border-[#e6e8e4] min-[701px]:w-[clamp(320px,25.4vw,420px)]";

function Person({ item }: { item: Testimonial }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span
        aria-hidden
        className="grid size-11 shrink-0 place-items-center rounded-full bg-[#fce9dc] text-sm font-bold text-[#8d4a22]"
      >
        {item.studentName.trim().charAt(0).toUpperCase() || "S"}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-bold text-text-primary">{item.studentName}</span>
        <span className="mt-0.5 block truncate text-xs text-text-secondary">{item.detail}</span>
      </span>
    </div>
  );
}

function VideoCard({ item, index }: { item: Testimonial; index: number }) {
  const [playing, setPlaying] = useState(false);

  return (
    <li data-story-card className={`${cardBase} bg-[#23313d] text-white`}>
      {playing && item.videoId ? (
        <iframe
          className="absolute inset-0 z-20 size-full"
          title={`Video testimonial from ${item.studentName}`}
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.videoId)}?autoplay=1&rel=0`}
        />
      ) : (
        <>
          {item.photoUrl ? (
            <Image
              src={item.photoUrl}
              alt=""
              fill
              sizes="(min-width: 701px) 420px, 84vw"
              className="object-cover"
            />
          ) : (
            <div aria-hidden className="absolute inset-0">
              <ProfilePlaceholder variant="student" index={index + 1} className="h-full w-full opacity-85" />
            </div>
          )}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0c141c]/90 via-[#142331]/15 to-[#142331]/10" />

          <div className="relative z-10 flex flex-1 flex-col items-center justify-between p-5 sm:p-7">
            <div className="h-2 w-full" />
            {item.videoId ? (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label={`Play video testimonial from ${item.studentName}`}
                className="grid size-[68px] place-items-center rounded-full bg-white text-text-primary outline-none transition-colors hover:bg-[#f2f3ef] focus-ring"
              >
                <RiPlayFill aria-hidden className="ml-0.5 size-7" />
              </button>
            ) : (
              <span aria-hidden className="grid size-[68px] place-items-center rounded-full bg-white text-text-primary">
                <RiPlayFill className="ml-0.5 size-7" />
              </span>
            )}
            <div className="w-full text-white">
              <p className="text-sm font-bold">Student video testimonial</p>
              <p className="mt-1 text-xs leading-relaxed text-white/80">
                {item.studentName} · {item.detail}
              </p>
            </div>
          </div>
        </>
      )}
    </li>
  );
}

function QuoteCard({ item, quoteIndex }: { item: Testimonial; quoteIndex: number }) {
  return (
    <li
      data-story-card
      className={`${cardBase} ${quoteIndex % 2 === 0 ? "bg-white" : "bg-[#dff1e4]"} p-[25px] min-[701px]:p-[clamp(28px,2.1vw,36px)]`}
    >
      <span aria-hidden className="text-[48px] font-semibold leading-[0.72] text-[#ef7d32]">
        “
      </span>
      <blockquote className="mt-[clamp(28px,2.4vw,40px)] max-w-[34ch] text-[clamp(21px,1.75vw,28px)] font-medium leading-[1.34] tracking-[-0.035em] text-text-primary">
        {item.text || "Add an approved student quote here."}
      </blockquote>
      <div className="mt-auto pt-8">
        <Person item={item} />
      </div>
    </li>
  );
}

export function Stories({ items }: { items: Testimonial[] }) {
  const railRef = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
    const start = rail.scrollLeft <= 2;
    const end = maxScroll <= 2 || rail.scrollLeft >= maxScroll - 2;

    setEdge((current) =>
      current.start === start && current.end === end ? current : { start, end },
    );
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    updateEdges();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(updateEdges);
    observer?.observe(rail);
    window.addEventListener("resize", updateEdges, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateEdges);
    };
  }, [updateEdges, items.length]);

  const scroll = (direction: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const firstCard = rail.querySelector<HTMLElement>("li[data-story-card]");
    const gap = Number.parseFloat(window.getComputedStyle(rail).columnGap) || 20;
    const amount = (firstCard?.getBoundingClientRect().width ?? 370) + gap;
    rail.scrollBy({
      left: direction * amount,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  if (!items.length) return null;

  return (
    <section
      id="stories"
      aria-labelledby="stories-title"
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
            Hear from learners about their preparation, the support they received and the small milestones that kept them moving forward.
          </p>
        </div>

        <div className="flex shrink-0 gap-2 self-end pb-1 sm:self-auto">
          <button
            type="button"
            aria-label="Previous testimonials"
            disabled={edge.start}
            onClick={() => scroll(-1)}
            className="grid size-11 place-items-center rounded-full border border-[#e3e5e1] bg-white text-text-primary outline-none transition-colors hover:bg-[#f0f1ed] focus-ring disabled:cursor-not-allowed disabled:opacity-35 sm:size-12"
          >
            <RiArrowLeftLine aria-hidden className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next testimonials"
            disabled={edge.end}
            onClick={() => scroll(1)}
            className="grid size-11 place-items-center rounded-full border border-[#e3e5e1] bg-white text-text-primary outline-none transition-colors hover:bg-[#f0f1ed] focus-ring disabled:cursor-not-allowed disabled:opacity-35 sm:size-12"
          >
            <RiArrowRightLine aria-hidden className="size-5" />
          </button>
        </div>
      </div>

      <div className="relative mt-[clamp(28px,3.2vw,48px)] w-full overflow-hidden">
        <ul
          ref={railRef}
          onScroll={updateEdges}
          aria-label="Student testimonials"
          aria-roledescription="carousel"
          tabIndex={0}
          className="flex w-full min-w-0 snap-x snap-mandatory gap-5 overflow-x-auto pl-[clamp(20px,7.8vw,132px)] pr-5 pb-3 [scrollbar-width:none] focus-ring focus-visible:rounded-[22px] motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, index) => {
            const quoteIndex = items
              .slice(0, index)
              .filter((previous) => previous.kind === "quote" && !previous.videoId).length;

            return item.videoId || item.kind === "video" ? (
              <VideoCard key={item.id} item={item} index={index} />
            ) : (
              <QuoteCard key={item.id} item={item} quoteIndex={quoteIndex} />
            );
          })}
        </ul>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#f5f5f3] to-transparent sm:w-12"
        />
      </div>

      <div className="mx-auto mt-3 w-full max-w-[1850px] px-[clamp(20px,7.8vw,132px)]">
        <p className="text-xs text-text-secondary">
          Testimonials and video profiles shown here are placeholders until approved student stories are supplied.
        </p>
      </div>
    </section>
  );
}
