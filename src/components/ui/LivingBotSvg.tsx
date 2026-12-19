"use client";

import React from "react";
import styles from "./LivingBotSvg.module.css";

/* -------------------------------------------------------------------------- */
/* Living Mini-Bot Mascot SVG (Blinking eyes + Hover Nod + Antenna Glow)      */
/* -------------------------------------------------------------------------- */
export function LivingBotSvg({
  className = "w-7 h-7",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={`${className} ${styles.botWrap} overflow-visible`}
      aria-hidden="true"
    >
      {/* Antenna stem */}
      <line
        x1="18"
        y1="10"
        x2="18"
        y2="5.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      {/* Glowing antenna tip */}
      <circle
        cx="18"
        cy="4.2"
        r="2.6"
        fill="#a7f3d0"
        className={styles.antennaTip}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      />

      {/* Side ears */}
      <rect x="3.5" y="16" width="3.5" height="7" rx="1.75" fill="currentColor" opacity="0.85" />
      <rect x="29" y="16" width="3.5" height="7" rx="1.75" fill="currentColor" opacity="0.85" />

      {/* Bot head shell */}
      <rect
        x="7"
        y="10"
        width="22"
        height="19"
        rx="7.5"
        fill="currentColor"
      />

      {/* Dark visor screen */}
      <rect
        x="10.2"
        y="13.8"
        width="15.6"
        height="10.4"
        rx="4.2"
        fill="#0f172a"
      />

      {/* Blinking eyes */}
      <g fill="#38bdf8">
        <ellipse
          cx="14.6"
          cy="18.7"
          rx="1.9"
          ry="2.5"
          className={styles.botEye}
        />
        <ellipse
          cx="21.4"
          cy="18.7"
          rx="1.9"
          ry="2.5"
          className={styles.botEye}
        />
      </g>

      {/* Subtle cute smile arc */}
      <path
        d="M15.8 22.1C17 22.9 19 22.9 20.2 22.1"
        stroke="#a7f3d0"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 3-Dot SVG Thinking Bounce (Chatbot Loading State)                          */
/* -------------------------------------------------------------------------- */
export function ThinkingDotsSvg({
  color = "currentColor",
  className = "w-9 h-4",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 14"
      fill="none"
      className={className}
      aria-label="Assistant is thinking"
    >
      <circle cx="6" cy="8" r="3" fill={color} className={styles.dotA} />
      <circle cx="18" cy="8" r="3" fill={color} className={styles.dotB} />
      <circle cx="30" cy="8" r="3" fill={color} className={styles.dotC} />
    </svg>
  );
}
