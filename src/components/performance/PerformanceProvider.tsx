"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type NetworkConnection = EventTarget & {
  effectiveType?: string;
  saveData?: boolean;
  downlink?: number;
  rtt?: number;
};

type NavigatorWithPerformanceHints = Navigator & {
  connection?: NetworkConnection;
  deviceMemory?: number;
  hardwareConcurrency?: number;
};

type PerformanceContextValue = {
  isLiteMode: boolean;
  isMotionPaused: boolean;
  toggleMotion: () => void;
};

const PerformanceContext = createContext<PerformanceContextValue>({
  isLiteMode: true,
  isMotionPaused: false,
  toggleMotion: () => {},
});

function shouldUseLiteMode(): boolean {
  const nav = navigator as NavigatorWithPerformanceHints;
  const connection = nav.connection;
  const slowConnection = ["slow-2g", "2g", "3g"].includes(
    connection?.effectiveType ?? "",
  );
  const limitedBandwidth =
    (typeof connection?.downlink === "number" && connection.downlink <= 1.2) ||
    (typeof connection?.rtt === "number" && connection.rtt >= 500);
  // Use conservative thresholds: four-core / 4 GB devices are common and should
  // not automatically lose the full experience based on those hints alone.
  const limitedMemory =
    typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2;
  const limitedCpu =
    typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  return Boolean(
    connection?.saveData ||
      slowConnection ||
      limitedBandwidth ||
      limitedMemory ||
      limitedCpu ||
      reducedMotion,
  );
}

export function PerformanceProvider({ children }: { children: ReactNode }) {
  const [isLiteMode, setIsLiteMode] = useState(true);

  const [isMotionPaused, setIsMotionPaused] = useState(false);
  const toggleMotion = useCallback(() => setIsMotionPaused((v) => !v), []);

  useEffect(() => {
    document.documentElement.dataset.motionPaused = String(isMotionPaused);
  }, [isMotionPaused]);

  useEffect(() => {
    const nav = navigator as NavigatorWithPerformanceHints;
    const connection = nav.connection;
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const syncAutomaticMode = () => {
      const nextLiteMode = shouldUseLiteMode();
      setIsLiteMode(nextLiteMode);
      document.documentElement.dataset.liteMode = String(nextLiteMode);
    };

    syncAutomaticMode();

    // Speed estimates drift during a visit (often because our own videos are
    // downloading), so after load only an explicit Data Saver switch counts.
    const handleConnectionChange = () => {
      if (connection?.saveData) syncAutomaticMode();
    };
    connection?.addEventListener("change", handleConnectionChange);
    // Safari versions before 14 use addListener/removeListener.
    if (typeof motionPreference.addEventListener === "function") {
      motionPreference.addEventListener("change", syncAutomaticMode);
    } else {
      motionPreference.addListener(syncAutomaticMode);
    }

    return () => {
      connection?.removeEventListener("change", handleConnectionChange);
      if (typeof motionPreference.removeEventListener === "function") {
        motionPreference.removeEventListener("change", syncAutomaticMode);
      } else {
        motionPreference.removeListener(syncAutomaticMode);
      }
    };
  }, []);

  const value = useMemo(
    () => ({ isLiteMode, isMotionPaused, toggleMotion }),
    [isLiteMode, isMotionPaused, toggleMotion],
  );

  return (
    <PerformanceContext.Provider value={value}>
      {children}
    </PerformanceContext.Provider>
  );
}

export function usePerformanceMode() {
  return useContext(PerformanceContext);
}