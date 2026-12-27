"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { RiArrowLeftLine, RiArrowRightLine, RiPlayFill } from "@remixicon/react";
import { ProfilePlaceholder } from "@/components/illustrations/ProfilePlaceholder";
import { SectionHeader } from "@/components/ui";
import type { Testimonial } from "@/types";

const cardBase =
  "relative flex min-h-[400px] w-[min(84vw,350px)] shrink-0 snap-start flex-col overflow-hidden rounded-testimonial border border-separator-border sm:min-h-[400px] min-[701px]:w-[clamp(300px,31vw,390px)] min-[701px]:min-h-[430px]";

function Person({ item, light = false }: { item: Testimonial; light?: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span aria-hidden className={`grid size-11 shrink-0 place-items-center rounded-full text-sm font-bold ${light ? "bg-white/15 text-white" : "bg-background-secondary-default text-text-primary"}`}>
        {item.studentName.trim().charAt(0).toUpperCase() || "S"}
      </span>
      <span className="min-w-0">
        <span className={`block truncate text-sm font-bold ${light ? "text-white" : "text-text-primary"}`}>
          {item.studentName}
        </span>
        <span className={`mt-0.5 block truncate text-xs ${light ? "text-white/75" : "text-text-secondary"}`}>
          {item.detail}
        </span>
      </span>
    </div>
  );
}

function VideoCard({ item }: { item: Testimonial }) {
  const [playing, setPlaying] = useState(false);

  return (
    <li
      data-story-card
      className={`${cardBase} bg-[#263746] text-white`}
    >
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
            <Image src={item.photoUrl} alt="" fill sizes="(min-width: 701px) 390px, 84vw" className="object-cover opacity-65" />
          ) : (
            <div aria-hidden className="absolute inset-0">
              <ProfilePlaceholder variant="student" index={1} className="h-full w-full opacity-35" />
            </div>
          )}
          <div aria-hidden className="absolute inset-0 bg-[#17232e]/70" />
          <div className="relative z-10 flex flex-1 flex-col items-center justify-between p-5 sm:p-7">
            <div className="h-2 w-full" />
            {item.videoId ? (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label={`Play video testimonial from ${item.studentName}`}
                className="grid size-14 place-items-center rounded-full bg-white text-text-primary outline-none focus-ring sm:size-16"
              >
                <RiPlayFill aria-hidden className="ml-0.5 size-6" />
              </button>
            ) : (
              <div className="max-w-[220px] text-center">
                <span aria-hidden className="mx-auto mb-4 grid size-12 place-items-center rounded-full border border-white/40 text-white"><RiPlayFill className="ml-0.5 size-5" /></span>
                <p className="text-base font-semibold text-white">Video testimonial</p>
                <p className="mt-1 text-xs leading-relaxed text-white/75">Add an approved student video before launch.</p>
              </div>
            )}
            <div className="w-full">
              <Person item={item} light />
            </div>
          </div>
        </>
      )}
    </li>
  );
}

function QuoteCard({ item, index }: { item: Testimonial; index: number }) {
  return (
    <li
      data-story-card
      className={`${cardBase} ${index % 2 === 0 ? "bg-white" : "bg-background-secondary-default"} p-[25px] min-[701px]:p-[30px]`}
    >
      <span aria-hidden className="text-[44px] font-semibold leading-[0.8] text-accent-600">“</span>
      <p className="mt-7 text-xs font-medium text-text-secondary">Placeholder testimonial</p>
      <blockquote className="mt-3 text-[20px] font-medium leading-[1.4] tracking-[-0.025em] text-text-primary sm:text-[23px]">
        {item.text || "Add the student's approved feedback here."}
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
    const maxScroll = rail.scrollWidth - rail.clientWidth;
    setEdge({ start: rail.scrollLeft <= 2, end: maxScroll <= 2 || rail.scrollLeft >= maxScroll - 2 });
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
    const gap = Number.parseFloat(window.getComputedStyle(rail).columnGap) || 18;
    const amount = (firstCard?.getBoundingClientRect().width ?? 350) + gap;
    rail.scrollBy({
      left: direction * amount,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  if (!items.length) return null;

  return (
    <section id="stories" aria-labelledby="stories-title" className="overflow-hidden pb-20 pt-10 min-[701px]:pb-[clamp(76px,9vw,120px)] min-[701px]:pt-[clamp(40px,5vw,72px)]">
      <div className="container-content">
        <SectionHeader
          titleId="stories-title"
          title="Stories worth sharing"
          intro="Student experiences and reflections from their OCS preparation journey."
          action={
            <div className="flex shrink-0 gap-2 pb-1">
              <button
                type="button"
                aria-label="Previous testimonials"
                disabled={edge.start}
                onClick={() => scroll(-1)}
                className="grid size-10 place-items-center rounded-full border border-separator-border bg-white text-text-primary outline-none focus-ring disabled:cursor-not-allowed disabled:opacity-35 sm:size-12"
              >
                <RiArrowLeftLine aria-hidden className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next testimonials"
                disabled={edge.end}
                onClick={() => scroll(1)}
                className="grid size-10 place-items-center rounded-full border border-separator-border bg-white text-text-primary outline-none focus-ring disabled:cursor-not-allowed disabled:opacity-35 sm:size-12"
              >
                <RiArrowRightLine aria-hidden className="size-5" />
              </button>
            </div>
          }
        />
      </div>

      <div className="container-content mt-7 overflow-hidden sm:mt-9">
        <div className="relative">
          <ul
            ref={railRef}
            onScroll={updateEdges}
            aria-label="Student testimonials"
            aria-roledescription="carousel"
            tabIndex={0}
            className="flex w-full min-w-0 snap-x snap-mandatory gap-[18px] overflow-x-auto pb-3 [scrollbar-width:none] focus-ring focus-visible:rounded-[22px] motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item, index) => (
              item.videoId || item.kind === "video" ? (
                <VideoCard key={item.id} item={item} />
              ) : (
                <QuoteCard key={item.id} item={item} index={index} />
              )
            ))}
          </ul>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#f5f5f3] to-transparent sm:w-12"
          />
        </div>
      </div>
      <div className="container-content mt-3">
        <p className="text-xs text-text-secondary">
          Testimonials and video profiles shown here are placeholders until approved student stories are supplied.
        </p>
      </div>
    </section>
  );
}
