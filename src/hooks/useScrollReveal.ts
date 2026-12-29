"use client";

import { useEffect, useRef } from "react";
import { usePerformanceMode } from "@/components/performance/PerformanceProvider";
import { subscribeMediaQuery } from "@/lib/media-query";

/** Reveal marked content once as it enters the viewport when motion is appropriate. */
export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { isLiteMode } = usePerformanceMode();

  useEffect(() => {
    const root = ref.current;
    if (
      !root ||
      isLiteMode ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    if (reducedMotion.matches) return;

    let disposed = false;
    let animationFrame = 0;
    let queuedItems: HTMLElement[] = [];
    let observer: IntersectionObserver | undefined;
    let scope:
      | {
          add: (callback: () => void) => unknown;
          revert: () => void;
        }
      | undefined;
    const handledItems = new WeakSet<Element>();

    const observePendingItems = () => {
      root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((item) => {
        if (!handledItems.has(item)) observer?.observe(item);
      });
    };

    const animateQueuedItems = async () => {
      animationFrame = 0;
      if (!queuedItems.length || disposed || reducedMotion.matches) return;

      const targets = queuedItems;
      queuedItems = [];

      try {
        const { animate, createScope, stagger } = await import("animejs");
        if (disposed || reducedMotion.matches) return;

        const animationScope = scope ?? createScope({ root });
        scope = animationScope;
        animationScope.add(() => {
          animate(targets, {
            opacity: [0, 1],
            y: [12, 0],
            delay: stagger(45),
            duration: 480,
            ease: "out(3)",
          });
        });
      } catch {
        // Content remains visible without the optional reveal animation.
      }
    };

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || handledItems.has(entry.target)) return;
          observer?.unobserve(entry.target);
          handledItems.add(entry.target);
          queuedItems.push(entry.target as HTMLElement);
        });

        if (queuedItems.length && !animationFrame) {
          animationFrame = window.requestAnimationFrame(() => {
            void animateQueuedItems();
          });
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -28px 0px" },
    );

    observePendingItems();

    const unsubscribeMotion = subscribeMediaQuery(
      reducedMotion,
      (event) => {
        if (event.matches) {
          observer?.disconnect();
          queuedItems = [];
          if (animationFrame) window.cancelAnimationFrame(animationFrame);
          animationFrame = 0;
          scope?.revert();
          scope = undefined;
        } else {
          observePendingItems();
        }
      },
    );

    return () => {
      disposed = true;
      observer?.disconnect();
      unsubscribeMotion();
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      scope?.revert();
    };
  }, [isLiteMode]);

  return ref;
}
