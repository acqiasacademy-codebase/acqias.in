"use client";
import { RiArrowLeftLine, RiArrowRightLine, RiPlayFill } from "@remixicon/react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Testimonial } from "@/types";

const cardSize = "relative flex min-h-[400px] flex-[0_0_min(84vw,350px)] flex-col overflow-hidden rounded-testimonial snap-start min-[701px]:min-h-[430px] min-[701px]:flex-[0_0_clamp(300px,31vw,390px)]";
const ctl = "grid size-[42px] place-items-center rounded-full border border-text-primary/10 bg-white text-xl text-text-primary outline-none transition duration-200 focus-visible:ring-2 focus-visible:ring-orange enabled:cursor-pointer enabled:hover:[@media(hover:hover)]:-translate-y-0.5 enabled:hover:[@media(hover:hover)]:bg-text-primary enabled:hover:[@media(hover:hover)]:text-white disabled:cursor-not-allowed disabled:opacity-35 motion-reduce:transition-none min-[701px]:size-12";

function Person({ t, light }: { t: Testimonial; light?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden className="grid size-[42px] shrink-0 place-items-center rounded-full bg-orange-soft text-[13px] font-bold text-orange-ink">S</span>
      <span>
        <span className={`block text-sm font-bold ${light ? "text-white" : "text-text-primary"}`}>{t.studentName}</span>
        <span className={`t-label mt-[3px] block ${light ? "text-white/75" : "text-text-secondary"}`}>{t.detail}</span>
      </span>
    </div>
  );
}

function VideoCard({ t }: { t: Testimonial }) {
  const [playing, setPlaying] = useState(false);
  return (
    <li className={`${cardSize} group bg-video-bg text-white`}>
      {playing ? (
        <iframe className="absolute inset-0 z-20 size-full" title={`${t.studentName}`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen
          src={`https://www.youtube-nocookie.com/embed/${t.videoId}?autoplay=1&rel=0`} />
      ) : (
        <>
          <Image src={t.photoUrl} alt="" fill sizes="(min-width:701px) 390px, 84vw" className="object-cover opacity-[.78] transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transition-none" />
          <div aria-hidden className="absolute inset-0 bg-linear-to-b from-black/[.14] to-black/[.82]" />
          <div className="relative z-10 flex flex-1 flex-col items-start justify-between p-7">
            <span />
            <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video testimonial: ${t.studentName}`}
              className="m-auto grid size-[62px] cursor-pointer place-items-center self-center rounded-full bg-white text-text-primary outline-none transition duration-200 hover:scale-[1.07] hover:bg-orange-soft focus-visible:ring-2 focus-visible:ring-orange motion-reduce:transition-none">
              <RiPlayFill aria-hidden className="ml-[3px] size-6" />
            </button>
            <div className="w-full"><Person t={t} light /></div>
          </div>
        </>
      )}
    </li>
  );
}

export function Stories({ items }: { items: Testimonial[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [end, setEnd] = useState({ start: true, last: false });
  const update = () => {
    const el = ref.current;
    if (el) setEnd({ start: el.scrollLeft <= 2, last: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
  };
  const scroll = (d: number) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: d * ((el.querySelector("li")?.offsetWidth ?? 390) + 18), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  let n = 0;
  return (
    <section id="stories" aria-labelledby="stories-title" className="overflow-hidden px-4 pb-20 pt-10 min-[701px]:pb-[clamp(76px,9vw,120px)] min-[701px]:pt-[clamp(40px,5vw,72px)]">
      <div className="mx-auto w-[min(1280px,100%)]">
        <div className="mb-[30px] flex flex-col items-start gap-[22px] min-[701px]:mb-[42px] min-[701px]:flex-row min-[701px]:items-end min-[701px]:justify-between min-[701px]:gap-8">
          <div className="max-w-[760px]">
            <h2 id="stories-title" className="t-feature text-text-primary max-[700px]:text-[clamp(38px,10vw,54px)]">Stories worth sharing.</h2>
            <p className="mt-[18px] max-w-[560px] text-sm leading-[1.6] text-text-secondary min-[701px]:text-base">Hear from learners about their preparation, the support they received and the small milestones that kept them moving forward.</p>
          </div>
          <div className="flex gap-2.5 self-end pb-1 min-[701px]:self-auto">
            <button type="button" className={ctl} aria-label="Previous stories" disabled={end.start} onClick={() => scroll(-1)}><RiArrowLeftLine aria-hidden className="size-5" /></button>
            <button type="button" className={ctl} aria-label="Next stories" disabled={end.last} onClick={() => scroll(1)}><RiArrowRightLine aria-hidden className="size-5" /></button>
          </div>
        </div>
        <div className="-mr-4 overflow-hidden min-[1312px]:mr-[calc((1280px-100vw)/2)]">
          <div ref={ref} onScroll={update} role="region" aria-label="Student stories" tabIndex={0}
            className="snap-x snap-mandatory overflow-x-auto pb-3 outline-none [scrollbar-width:none] focus-visible:rounded-[22px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-orange motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden">
            <ul className="flex w-max gap-[18px]">
              {items.map((t) => t.videoId ? <VideoCard key={t.id} t={t} /> : (
                <li key={t.id} className={`${cardSize} border border-text-primary/[.06] p-[25px] min-[701px]:p-[30px] ${n++ % 2 === 1 ? "bg-mint" : "bg-white"}`}>
                  <span aria-hidden className="text-[44px] font-semibold leading-[.8] text-orange">“</span>
                  <blockquote className="t-quote mt-[34px] text-text-primary">{t.text}</blockquote>
                  <div className="mt-auto pt-[34px]"><Person t={t} /></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
