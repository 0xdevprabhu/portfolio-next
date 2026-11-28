"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "../theme/ThemeProvider";
import { subscribeScrollMetrics } from "@/lib/scrollSpy";

/**
 * Pure GPU-composited scroll progress badge.
 * Updates DOM transform and text directly inside rAF without triggering React re-renders.
 */
export function ScrollProgress() {
  const { currentColorTheme } = useTheme();

  const containerRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastPctRef = useRef<number>(-1);

  useEffect(() => {
    let hasScrolledOnce = false;

    const unsubscribe = subscribeScrollMetrics(({ progress, scrollY }) => {
      const container = containerRef.current;
      const label = labelRef.current;
      if (!container || !label) return;

      const pct = Math.round(progress);
      if (pct !== lastPctRef.current) {
        lastPctRef.current = pct;
        label.textContent = `${pct}%`;
      }

      const travel = Math.max(0, window.innerHeight - 36);
      const yPos = 18 + travel * (progress / 100);
      container.style.transform = `translate3d(0, ${yPos}px, 0) translateY(-50%)`;

      if (!hasScrolledOnce && scrollY === 0) {
        hasScrolledOnce = true;
        return;
      }
      hasScrolledOnce = true;

      container.style.opacity = "1";
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
      hideTimeoutRef.current = setTimeout(() => {
        if (containerRef.current) {
          containerRef.current.style.opacity = "0";
        }
      }, 900);
    });

    return () => {
      unsubscribe();
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed top-0 right-0 z-[60] flex items-center gap-1.5 pointer-events-none select-none transition-opacity duration-300 ease-out will-change-transform"
      style={{
        opacity: 0,
        transform: "translate3d(0, 18px, 0) translateY(-50%)",
      }}
    >
      {/* Small Circle Percentage Badge */}
      <div
        className="w-[30px] h-[30px] rounded-full flex items-center justify-center bg-white/95 dark:bg-slate-900/95 border shadow-md"
        style={{
          borderColor: `${currentColorTheme.primary}40`,
        }}
      >
        <span
          ref={labelRef}
          className="font-mono text-[9px] font-bold tabular-nums leading-none"
          style={{ color: currentColorTheme.primary }}
        >
          0%
        </span>
      </div>

      {/* Single 5px Height Theme-Colored Edge Marker */}
      <div
        className="w-[4px] h-[5px] rounded-l-full shrink-0"
        style={{
          backgroundColor: currentColorTheme.primary,
          boxShadow: `0 0 8px ${currentColorTheme.glow}`,
        }}
      />
    </div>
  );
}
