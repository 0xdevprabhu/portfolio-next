"use client";

import React from "react";
import styles from "./SkillsLottieSvgs.module.css";

export type SkillCategoryKey = "frontend" | "backend" | "ai" | "devops";

/* -------------------------------------------------------------------------- */
/* 1. Category Mini-Badge Loops (Frontend, Backend, AI & LLM, DevOps)         */
/* -------------------------------------------------------------------------- */
export function SkillCategoryLottieIcon({
  category,
  className = "w-4 h-4 shrink-0",
}: {
  category: SkillCategoryKey;
  className?: string;
}) {
  if (category === "frontend") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 3L3 7.5L12 12L21 7.5L12 3Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
          className={styles.layerTop}
        />
        <path
          d="M3 12L12 16.5L21 12"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3 16.5L12 21L21 16.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
          className={styles.layerBottom}
        />
      </svg>
    );
  }

  if (category === "backend") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        {/* Database cylinder */}
        <ellipse cx="9" cy="6.5" rx="5.5" ry="2.2" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M3.5 6.5V16.5C3.5 17.7 5.96 18.7 9 18.7C11.1 18.7 12.9 18.2 13.8 17.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M3.5 11.5C3.5 12.7 5.96 13.7 9 13.7"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className={styles.dbRingPulse}
        />
        {/* Rotating mini gear */}
        <g className={styles.gearSpin}>
          <circle cx="17.5" cy="15.5" r="2.6" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M17.5 11.3V12.5M17.5 18.5V19.7M13.3 15.5H14.5M20.5 15.5H21.7M14.6 12.6L15.4 13.4M19.6 17.6L20.4 18.4M20.4 12.6L19.6 13.4M15.4 17.6L14.6 18.4"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  if (category === "ai") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M10.5 3.5L12 8.2L16.7 9.7L12 11.2L10.5 15.9L9 11.2L4.3 9.7L9 8.2L10.5 3.5Z"
          fill="currentColor"
          className={styles.starTwinkleA}
        />
        <path
          d="M18.5 13.5L19.3 15.8L21.6 16.6L19.3 17.4L18.5 19.7L17.7 17.4L15.4 16.6L17.7 15.8L18.5 13.5Z"
          fill="currentColor"
          opacity="0.85"
          className={styles.starTwinkleB}
        />
        <path
          d="M6.5 15.5L7.1 17.2L8.8 17.8L7.1 18.4L6.5 20.1L5.9 18.4L4.2 17.8L5.9 17.2L6.5 15.5Z"
          fill="currentColor"
          opacity="0.7"
          className={styles.starTwinkleC}
        />
      </svg>
    );
  }

  // DevOps: Infinity loop with continuous traveling comet
  const infinityPath =
    "M7.2 15.8C4.8 15.8 3 14.1 3 12C3 9.9 4.8 8.2 7.2 8.2C9.8 8.2 11.1 10.7 12 12C12.9 13.3 14.2 15.8 16.8 15.8C19.2 15.8 21 14.1 21 12C21 9.9 19.2 8.2 16.8 8.2C14.2 8.2 12.9 10.7 12 12C11.1 13.3 9.8 15.8 7.2 15.8Z";

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d={infinityPath}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.38"
      />
      <path
        d={infinityPath}
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={styles.infinityComet}
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Live Data-Flow Connector SVG Hub (Desktop + Mobile responsive)          */
/* -------------------------------------------------------------------------- */
const HUB_NODES: {
  id: SkillCategoryKey;
  label: string;
  x: number;
  path: string;
}[] = [
  { id: "frontend", label: "Frontend", x: 110, path: "M340 24 C250 24 205 56 110 64" },
  { id: "backend", label: "Backend", x: 263, path: "M340 24 C308 32 288 48 263 64" },
  { id: "ai", label: "AI & LLM", x: 417, path: "M340 24 C372 32 392 48 417 64" },
  { id: "devops", label: "DevOps", x: 570, path: "M340 24 C430 24 475 56 570 64" },
];

export function SkillsDataFlowHub({
  activeCategory,
  primaryColor,
  accentColor,
  onSelectCategory,
}: {
  activeCategory: "all" | SkillCategoryKey;
  primaryColor: string;
  accentColor: string;
  onSelectCategory: (cat: SkillCategoryKey) => void;
}) {
  return (
    <div className="w-full max-w-2xl mx-auto mb-3 sm:mb-4 select-none">
      <svg
        viewBox="0 0 680 86"
        fill="none"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Core skill hub connecting to Frontend, Backend, AI and DevOps categories"
      >
        {/* Connector paths from Center Hub to each category */}
        {HUB_NODES.map((node) => {
          const isActive =
            activeCategory === "all" || activeCategory === node.id;
          return (
            <g key={node.id}>
              {/* Base subtle wire */}
              <path
                d={node.path}
                stroke={isActive ? primaryColor : "#94a3b8"}
                strokeOpacity={isActive ? 0.3 : 0.22}
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Animated dotted energy flow */}
              <path
                d={node.path}
                stroke={isActive ? (activeCategory === node.id ? accentColor : primaryColor) : "#64748b"}
                strokeWidth={activeCategory === node.id ? "2.6" : "2"}
                strokeLinecap="round"
                className={
                  isActive ? styles.energyFlowActive : styles.energyFlowIdle
                }
              />
              {/* Clickable destination terminal node */}
              <g
                transform={`translate(${node.x}, 64)`}
                className="cursor-pointer"
                onClick={() => onSelectCategory(node.id)}
              >
                <circle
                  r={activeCategory === node.id ? 9 : 6.5}
                  fill={isActive ? primaryColor : "#334155"}
                  fillOpacity={activeCategory === node.id ? 0.24 : 0.14}
                />
                <circle
                  r={activeCategory === node.id ? 4.8 : 3.5}
                  fill={isActive ? accentColor : "#94a3b8"}
                />
                <text
                  y="19"
                  textAnchor="middle"
                  fill={isActive ? primaryColor : "#64748b"}
                  fontSize="10.5"
                  fontWeight={activeCategory === node.id ? "800" : "600"}
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {node.label}
                </text>
              </g>
            </g>
          );
        })}

        {/* Center Core Hub Node */}
        <g transform="translate(340, 24)">
          <circle
            r="22"
            fill={primaryColor}
            fillOpacity="0.22"
            className={styles.hubCorePulse}
          />
          <circle
            r="16"
            fill="#0f172a"
            stroke={accentColor}
            strokeWidth="2"
          />
          <text
            y="3.5"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="9"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            &lt;/&gt;
          </text>
        </g>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. GitHub Card Active Streak Flickering Flame SVG (2-path scale/skew)      */
/* -------------------------------------------------------------------------- */
export function StreakFlameSvg({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Outer flame path */}
      <path
        d="M12.3 2.2C12.8 6 10.2 7.6 9.3 10.2C8.4 12.7 9.9 14.2 9.9 14.2C8.5 13.7 7.6 12.2 7.6 10.4C5.4 12.2 4.5 14.7 5.2 17.2C6 19.9 8.6 21.8 12 21.8C15.9 21.8 19 18.8 19 14.9C19 11.2 16.4 8.3 14.5 5.8C13.7 4.7 12.9 3.6 12.3 2.2Z"
        fill="#f97316"
        className={styles.flameOuter}
      />
      {/* Inner hot core path */}
      <path
        d="M12.1 10.3C12.5 12.6 10.5 13.8 10.1 15.6C9.6 17.6 10.6 19.3 12.2 19.3C13.9 19.3 15.1 17.9 15.1 16C15.1 13.8 13.4 12.2 12.1 10.3Z"
        fill="#fde047"
        className={styles.flameInner}
      />
    </svg>
  );
}
