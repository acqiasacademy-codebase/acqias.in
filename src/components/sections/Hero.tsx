"use client";

import { useEffect, useRef, useState } from "react";
import { animate, createScope, stagger } from "animejs";

type NetworkConnection = EventTarget & {
  effectiveType?: string;
  saveData?: boolean;
};

type NavigatorWithConnection = Navigator & {
  connection?: NetworkConnection;
};

const HERO_POSTER = "/images/about-academy.webp";
const HERO_VIDEO = "https://media.acqias.in/hero/hero-desktop.mp4";

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoEnabled, setVideoEnabled] = useState(false);

  // Animate the hero copy only when the visitor has not requested reduced motion.
  useEffect(() => {
    const root = rootRef.current;

    if (
      !root ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const scope = createScope({ root }).add(() => {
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

    return () => scope.revert();
  }, []);

  // Avoid downloading the background video for reduced-motion or data-saving users.
  useEffect(() => {
    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const connection = (navigator as NavigatorWithConnection).connection;

    const updateVideoPreference = () => {
      const reducedMotion = motionQuery.matches;
      const dataSaverEnabled = Boolean(connection?.saveData);
      const verySlowNetwork = ["slow-2g", "2g"].includes(
        connection?.effectiveType ?? "",
      );

      setVideoEnabled(
        !reducedMotion && !dataSaverEnabled && !verySlowNetwork,
      );
    };

    updateVideoPreference();
    motionQuery.addEventListener("change", updateVideoPreference);
    connection?.addEventListener("change", updateVideoPreference);

    return () => {
      motionQuery.removeEventListener("change", updateVideoPreference);
      connection?.removeEventListener("change", updateVideoPreference);
    };
  }, []);

  // Start the MP4 after the page load so it does not compete with the hero poster and LCP assets.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!videoEnabled) {
      video.pause();
      video.load();
      return;
    }

    let playbackTimer = 0;

    const startPlayback = () => {
      if (document.hidden) return;

      video.load();
      void video.play().catch(() => {
        // Keep the optimized poster visible if autoplay is unavailable.
      });
    };

    const schedulePlayback = () => {
      window.clearTimeout(playbackTimer);
      playbackTimer = window.setTimeout(startPlayback, 800);
    };

    if (document.readyState === "complete") {
      schedulePlayback();
    } else {
      window.addEventListener("load", schedulePlayback, { once: true });
    }

    document.addEventListener("visibilitychange", schedulePlayback);

    return () => {
      window.clearTimeout(playbackTimer);
      window.removeEventListener("load", schedulePlayback);
      document.removeEventListener("visibilitychange", schedulePlayback);
      video.pause();
    };
  }, [videoEnabled]);

  return (
    <>
      <link
        rel="preload"
        as="image"
        href={HERO_POSTER}
        fetchPriority="high"
      />
      <section
        ref={rootRef}
        aria-labelledby="hero-title"
        className="container-panel pb-3 pt-3 sm:pb-4 sm:pt-4"
      >
        <div className="relative isolate flex min-h-[520px] items-end overflow-hidden rounded-card bg-text-primary text-text-white sm:min-h-[560px] lg:min-h-[clamp(560px,calc(100svh-110px),740px)]">
          <video
            ref={videoRef}
            className="pointer-events-none absolute inset-0 -z-20 h-full w-full scale-[1.10] object-cover object-center sm:scale-100"
            muted
            loop
            playsInline
            preload="none"
            poster={HERO_POSTER}
            aria-hidden="true"
            tabIndex={-1}
          >
            {videoEnabled ? (
              <source src={HERO_VIDEO} type="video/mp4" />
            ) : null}
          </video>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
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

          <div className="grid w-full items-end gap-7 px-5 pb-8 pt-24 sm:gap-8 sm:px-8 sm:pb-10 sm:pt-32 lg:grid-cols-[minmax(0,1fr)_auto] lg:px-14 lg:pb-14 lg:pt-36">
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
    </>
  );
}
