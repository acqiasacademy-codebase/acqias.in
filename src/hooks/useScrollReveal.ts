"use client";

import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";

/** Reveal section content once when it enters the viewport. Card hover/focus
 * movement is intentionally not part of this hook so surfaces stay static. */
export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const pendingAnimations: ReturnType<typeof animate>[] = [];
    const revealItems = Array.from(
      root.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    let queuedItems: HTMLElement[] = [];
    let frame = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          queuedItems.push(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        });

        if (!queuedItems.length || frame) return;
        frame = window.requestAnimationFrame(() => {
          const targets = queuedItems;
          queuedItems = [];
          frame = 0;
          pendingAnimations.push(
            animate(targets, {
              opacity: [0, 1],
              y: [14, 0],
              duration: 500,
              delay: stagger(55),
              ease: "out(3)",
            }),
          );
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      pendingAnimations.forEach((animation) => animation.revert());
    };
  }, []);

  return ref;
}
