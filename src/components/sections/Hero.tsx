"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePerformanceMode } from "@/components/performance/PerformanceProvider";
import { subscribeMediaQuery } from "@/lib/media-query";

const HERO_POSTER = "/images/about-academy.webp";
const HERO_VIDEO = "https://media.acqias.in/hero/hero-desktop.mp4";

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoEnabled, setVideoEnabled] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const { isLiteMode } = usePerformanceMode();

  // Keep the animation library out of the initial bundle and skip it in Lite Mode.
  useEffect(() => {
    const root = rootRef.current;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    if (!root || isLiteMode || reducedMotion.matches) return;

    let disposed = false;
    let scope: { revert: () => void } | undefined;
    const unsubscribeMotion = subscribeMediaQuery(
      reducedMotion,
      (event) => {
        if (event.matches) {
          disposed = true;
          scope?.revert();
        }
      },
    );

    void import("animejs")
      .then(({ animate, createScope, stagger }) => {
        if (disposed) return;

        scope = createScope({ root }).add(() => {
          const targets = Array.from(
            root.querySelectorAll<HTMLElement>("[data-hero-intro]"),
          );

          animate(targets, {
            opacity: [0, 1],
            y: [14, 0],
            delay: stagger(85),
            duration: 680,
            ease: "out(3)",
          });
        });
      })
      .catch(() => {
        // The hero remains fully visible if the optional animation chunk fails.
      });

    return () => {
      disposed = true;
      unsubscribeMotion();
      scope?.revert();
    };
  }, [isLiteMode]);

  // Use a poster instead of a decorative background video on small/slow devices.
  useEffect(() => {
    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const smallScreenQuery = window.matchMedia("(max-width: 639px)");

    const updateVideoPreference = () => {
      setVideoEnabled(
        !isLiteMode &&
          !motionQuery.matches &&
          !smallScreenQuery.matches &&
          typeof IntersectionObserver !== "undefined",
      );
    };

    updateVideoPreference();
    const unsubscribeMotion = subscribeMediaQuery(
      motionQuery,
      updateVideoPreference,
    );
    const unsubscribeScreen = subscribeMediaQuery(
      smallScreenQuery,
      updateVideoPreference,
    );

    return () => {
      unsubscribeMotion();
      unsubscribeScreen();
    };
  }, [isLiteMode]);

  // Request the decorative video only after load, and pause it when the hero
  // leaves the viewport or the browser tab is hidden.
  useEffect(() => {
    const video = videoRef.current;
    const root = rootRef.current;
    if (!video || !root) return;

    if (!videoEnabled || isLiteMode) {
      video.pause();
      video.load();
      return;
    }

    let playbackTimer = 0;
    let isVisible = false;

    const startPlayback = () => {
      if (document.hidden || !isVisible) return;

      video.load();
      void video.play().catch(() => {
        // The optimized poster remains visible if autoplay is unavailable.
      });
    };

    const schedulePlayback = () => {
      window.clearTimeout(playbackTimer);
      if (!document.hidden && isVisible) {
        playbackTimer = window.setTimeout(startPlayback, 800);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        window.clearTimeout(playbackTimer);
        video.pause();
        return;
      }

      schedulePlayback();
    };

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
              if (isVisible) schedulePlayback();
              else {
                window.clearTimeout(playbackTimer);
                video.pause();
              }
            },
            { threshold: 0.05 },
          );

    observer?.observe(root);

    if (isVisible && document.readyState === "complete") {
      schedulePlayback();
    } else if (isVisible) {
      window.addEventListener("load", schedulePlayback, { once: true });
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.clearTimeout(playbackTimer);
      window.removeEventListener("load", schedulePlayback);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      observer?.disconnect();
      video.pause();
    };
  }, [videoEnabled, isLiteMode]);

  return (
    <section
      ref={rootRef}
      aria-labelledby="hero-title"
      className="container-panel pb-3 pt-3 sm:pb-4 sm:pt-4"
    >
      <div className="relative isolate flex min-h-[520px] items-end overflow-hidden rounded-card bg-text-primary text-text-white sm:min-h-[560px] lg:min-h-[clamp(560px,calc(100svh-110px),740px)]">
        <Image
          src={HERO_POSTER}
          alt=""
          fill
          preload
          sizes="100vw"
          aria-hidden="true"
          className="absolute inset-0 z-0 object-cover object-center"
        />

        <video
          ref={videoRef}
          onPlaying={() => setVideoPlaying(true)}
          onPause={() => setVideoPlaying(false)}
          className={`pointer-events-none absolute inset-0 z-[1] h-full w-full scale-[1.10] object-cover object-center transition-opacity duration-500 motion-reduce:transition-none sm:scale-100 ${videoPlaying ? "opacity-100" : "opacity-0"}`}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        >
          {videoEnabled && !isLiteMode ? (
            <source src={HERO_VIDEO} type="video/mp4" />
          ) : null}
        </video>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background: `
              linear-gradient(
                90deg,
                rgba(5, 14, 28, 0.58) 0%,
                rgba(5, 14, 28, 0.40) 38%,
                rgba(5, 14, 28, 0.16) 72%,
                rgba(5, 14, 28, 0.08) 100%
              ),
              linear-gradient(
                0deg,
                rgba(5, 14, 28, 0.35) 0%,
                rgba(5, 14, 28, 0.12) 52%,
                rgba(5, 14, 28, 0.03) 100%
              )
            `,
          }}
        />

        <div className="relative z-20 grid w-full items-end gap-7 px-5 pb-8 pt-24 sm:gap-8 sm:px-8 sm:pb-10 sm:pt-32 lg:grid-cols-[minmax(0,1fr)_auto] lg:px-14 lg:pb-14 lg:pt-36">
          <div>
            <h1
              data-hero-intro
              id="hero-title"
              className="max-w-3xl t-hero leading-[1.15]!"
            >
              Prepare with clarity. Progress with purpose.
            </h1>

            <p
              data-hero-intro
              className="mt-5 max-w-[520px] t-hero-lead text-text-white/90 sm:mt-6"
            >
              Focused OCS preparation with experienced faculty, regular
              practice and guidance for Prelims, Mains and Interview.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
