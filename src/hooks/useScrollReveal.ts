"use client";

import { useEffect, useRef } from "react";
import { animate, createScope, stagger } from "animejs";

/** Reveal marked content once as it enters the viewport. */
export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scope = createScope({ root });
    let observer: IntersectionObserver | undefined;
    let animationFrame = 0;
    let queuedItems: HTMLElement[] = [];

    const animateQueuedItems = () => {
      animationFrame = 0;
      if (!queuedItems.length) return;

      const targets = queuedItems;
      queuedItems = [];

      scope.add(() => {
        animate(targets, {
          opacity: [0, 1],
          y: [12, 0],
          delay: stagger(45),
          duration: 480,
          ease: "out(3)",
        });
      });
    };

    scope.add(() => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            observer?.unobserve(entry.target);
            queuedItems.push(entry.target as HTMLElement);
          });

          if (queuedItems.length && !animationFrame) {
            animationFrame = window.requestAnimationFrame(animateQueuedItems);
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -28px 0px" },
      );

      root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((item) => {
        observer?.observe(item);
      });
    });

    return () => {
      observer?.disconnect();
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      scope.revert();
    };
  }, []);

  return ref;
}
