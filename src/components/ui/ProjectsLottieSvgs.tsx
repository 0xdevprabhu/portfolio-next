"use client";

import React from "react";
import styles from "./ProjectsLottieSvgs.module.css";

/* -------------------------------------------------------------------------- */
/* 1. AI Project Badge: Tiny Orbiting Sparkle SVG                             */
/* -------------------------------------------------------------------------- */
export function AiSparkleOrbitBadge({
  className = "w-3.5 h-3.5 shrink-0",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      className={`${className} overflow-visible`}
      aria-hidden="true"
    >
      {/* Orbiting sparkle dot */}
      <g className={styles.aiOrbitRing}>
        <circle
          cx="9"
          cy="9"
          r="7"
          stroke="currentColor"
          strokeOpacity="0.4"
          strokeWidth="0.9"
          strokeDasharray="2 3"
        />
        <circle cx="9" cy="2" r="1.5" fill="#fde047" />
      </g>
      {/* Pulsing center 4-point sparkle */}
      <path
        d="M9 4.4L10.1 7.9L13.6 9L10.1 10.1L9 13.6L7.9 10.1L4.4 9L7.9 7.9L9 4.4Z"
        fill="currentColor"
        className={styles.aiCorePulse}
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Minimal Self-Drawing Wireframe Sketch SVG (Image Loading Placeholder)   */
/* -------------------------------------------------------------------------- */
export function WireframeLoadingSvg({
  primaryColor,
  compact = false,
}: {
  primaryColor: string;
  compact?: boolean;
}) {
  return (
    <div
      className="w-full h-full flex items-center justify-center bg-slate-100/90 dark:bg-slate-900/90 p-3"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 160 96"
        fill="none"
        className={compact ? "w-24 h-14 opacity-70" : "w-36 h-22 opacity-75"}
      >
        {/* Outer browser frame drawing itself */}
        <rect
          x="6"
          y="6"
          width="148"
          height="84"
          rx="8"
          stroke={primaryColor}
          strokeWidth="1.6"
          className={styles.wireDraw}
        />
        {/* Header bar */}
        <line
          x1="6"
          y1="22"
          x2="154"
          y2="22"
          stroke={primaryColor}
          strokeWidth="1.3"
          opacity="0.6"
        />
        <circle cx="16" cy="14" r="2.2" fill="#94a3b8" />
        <circle cx="24" cy="14" r="2.2" fill="#94a3b8" />
        <circle cx="32" cy="14" r="2.2" fill="#94a3b8" />

        {/* Left card wireframe */}
        <rect
          x="16"
          y="32"
          width="52"
          height="46"
          rx="5"
          stroke="#64748b"
          strokeWidth="1.4"
          className={styles.wireDrawDelayed}
        />
        {/* Right lines */}
        <rect
          x="78"
          y="34"
          width="62"
          height="8"
          rx="4"
          stroke={primaryColor}
          strokeWidth="1.3"
          className={styles.wireDrawDelayed}
        />
        <rect
          x="78"
          y="50"
          width="48"
          height="6"
          rx="3"
          stroke="#64748b"
          strokeWidth="1.2"
          className={styles.wireDrawDelayed}
        />
        <rect
          x="78"
          y="64"
          width="36"
          height="12"
          rx="4"
          stroke={primaryColor}
          strokeWidth="1.3"
          className={styles.wireDrawDelayed}
        />
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Animated Pipeline Blueprint SVG Track (Dashed Line + Tiny Rocket Pulse) */
/* -------------------------------------------------------------------------- */
export function PipelineBlueprintTrack({
  primaryColor,
  accentColor,
}: {
  primaryColor: string;
  accentColor: string;
}) {
  return (
    <div
      className="pointer-events-none select-none absolute left-[10%] right-[10%] top-[19px] sm:top-[25px] h-5 z-0 overflow-visible"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 500 20"
        preserveAspectRatio="none"
        fill="none"
        className="w-full h-full overflow-visible"
      >
        {/* Base dashed blueprint track */}
        <line
          x1="0"
          y1="10"
          x2="500"
          y2="10"
          stroke="#94a3b8"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        {/* Animated flowing energy dashes */}
        <line
          x1="0"
          y1="10"
          x2="500"
          y2="10"
          stroke={primaryColor}
          strokeWidth="2"
          strokeOpacity="0.65"
          className={styles.pipelineDashFlow}
        />
        {/* Tiny travelling rocket + thruster glow */}
        <g className={styles.rocketTravel}>
          <ellipse
            cx="-4"
            cy="10"
            rx="7"
            ry="3"
            fill={accentColor}
            className={styles.rocketThruster}
          />
          <circle cx="8" cy="10" r="3" fill={primaryColor} opacity="0.28" />
          <path
            d="M2 6.5L14 10L2 13.5L4.8 10L2 6.5Z"
            fill={accentColor}
            stroke="#ffffff"
            strokeWidth="0.8"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}
