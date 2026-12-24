"use client";
import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";

/** Reveals [data-reveal] children once. Content stays visible without JS or with reduced motion. */
export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    items.forEach((el) => (el.style.opacity = "0"));
    let animation: ReturnType<typeof animate> | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      animation = animate(items, { opacity: [0, 1], translateY: [16, 0], delay: stagger(80), duration: 550, ease: "outCubic" });
    }, { threshold: 0.1 });
    observer.observe(root);
    return () => {
      observer.disconnect();
      animation?.revert();
      items.forEach((el) => el.style.removeProperty("opacity"));
    };
  }, []);
  return ref;
}
