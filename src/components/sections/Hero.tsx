"use client";

import { useEffect, useRef } from "react";
import { animate, createScope, stagger } from "animejs";
import Image from "next/image";

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scope = createScope({ root }).add(() => {
      const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-hero-intro]"));
      animate(targets, {
        opacity: [0, 1],
        y: [14, 0],
        delay: stagger(85),
        duration: 680,
        ease: "out(3)",
      });
    });

    return () => scope.revert();
  }, []);

  return (
    <section ref={rootRef} aria-labelledby="hero-title" className="container-panel pb-3 pt-3 sm:pb-4 sm:pt-4">
      <div className="relative isolate flex min-h-[520px] items-end overflow-hidden rounded-card bg-text-primary text-text-white sm:min-h-[560px] lg:min-h-[clamp(560px,calc(100svh-110px),740px)]">
        <Image src="https://acqias.com/public/assets/eguru/images/profile/acq_building.webp" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-text-primary/65" />
        <div className="grid w-full items-end gap-7 px-5 pb-8 pt-24 sm:gap-8 sm:px-8 sm:pb-10 sm:pt-32 lg:grid-cols-[minmax(0,1fr)_auto] lg:px-14 lg:pb-14 lg:pt-36">
          <div>
            <h1 data-hero-intro id="hero-title" className="max-w-3xl t-hero leading-[1.15]!">Prepare with clarity. Progress with purpose.</h1>
            <p data-hero-intro className="mt-5 max-w-[520px] t-hero-lead text-text-white/90 sm:mt-6">
              Focused OCS preparation with experienced faculty, regular practice and guidance for Prelims, Mains and Interview.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
