"use client";

import { useEffect, useRef } from "react";
import { usePerformanceMode } from "@/components/performance/PerformanceProvider";

/** Reveal marked content once. Only items still below the fold are ever hidden. */
export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { isLiteMode } = usePerformanceMode();

  useEffect(() => {
    const root = ref.current;
    if (!root || isLiteMode || typeof IntersectionObserver === "undefined") return;

    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"))
      .filter((item) => item.getBoundingClientRect().top >= window.innerHeight);

    const observer = new IntersectionObserver((entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, index) => {
          const item = entry.target as HTMLElement;
          item.style.transitionDelay = `${index * 45}ms`;
          item.dataset.revealState = "shown";
          observer.unobserve(item);
        });
    }, { threshold: 0.12 });

    items.forEach((item) => {
      item.dataset.revealState = "pending";
      observer.observe(item);
    });

    return () => {
      observer.disconnect();
      items.forEach((item) => {
        delete item.dataset.revealState;
        item.style.transitionDelay = "";
      });
    };
  }, [isLiteMode]);

  return ref;
}
