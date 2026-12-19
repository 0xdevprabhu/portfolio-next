"use client";

import React from "react";
import { motion } from "framer-motion";
import styles from "./AboutLottieSvgs.module.css";

/* -------------------------------------------------------------------------- */
/* 1. Dev Mode: Animated Coder Desk / Scrolling Code + Coffee Steam SVG       */
/* -------------------------------------------------------------------------- */
export function CoderDeskCoffeeSvg({
  primaryColor,
  accentColor,
  compact = false,
}: {
  primaryColor: string;
  accentColor: string;
  compact?: boolean;
}) {
  return (
    <div
      className={
        compact
          ? "relative w-full max-w-[230px] mx-auto pointer-events-none select-none"
          : "relative mx-auto -mt-4 z-20 hidden sm:flex flex-col items-center pointer-events-none select-none w-full max-w-[360px]"
      }
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 320 120"
        fill="none"
        className="w-full h-auto drop-shadow-[0_14px_24px_rgba(15,23,42,0.18)]"
      >
        <defs>
          <clipPath id={compact ? "coderScreenClipCompact" : "coderScreenClip"}>
            <rect x="64" y="24" width="114" height="62" rx="6" />
          </clipPath>
          <linearGradient
            id={compact ? "deskShelfGradCompact" : "deskShelfGrad"}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor={primaryColor} stopOpacity="0.18" />
            <stop offset="50%" stopColor="#94a3b8" stopOpacity="0.45" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0.18" />
          </linearGradient>
        </defs>

        {/* Soft Desk Shelf Platform */}
        <ellipse
          cx="160"
          cy="104"
          rx="136"
          ry="9"
          fill={
            compact
              ? "url(#deskShelfGradCompact)"
              : "url(#deskShelfGrad)"
          }
        />
        <rect
          x="28"
          y="96"
          width="264"
          height="6"
          rx="3"
          fill="#cbd5e1"
          fillOpacity="0.45"
        />

        {/* Subtle ambient glow behind laptop */}
        <ellipse
          cx="121"
          cy="56"
          rx="62"
          ry="34"
          fill={accentColor}
          className={styles.screenGlowPulse}
        />

        {/* Laptop Frame */}
        <g>
          <rect
            x="58"
            y="18"
            width="126"
            height="74"
            rx="10"
            fill="#0f172a"
            stroke="#475569"
            strokeWidth="2"
          />
          <rect x="64" y="24" width="114" height="62" rx="6" fill="#090e1f" />

          {/* Tiny window dots */}
          <circle cx="72" cy="30" r="1.8" fill="#fb7185" />
          <circle cx="78" cy="30" r="1.8" fill="#fbbf24" />
          <circle cx="84" cy="30" r="1.8" fill="#34d399" />

          {/* Scrolling code lines inside clipped screen */}
          <g
            clipPath={
              compact
                ? "url(#coderScreenClipCompact)"
                : "url(#coderScreenClip)"
            }
          >
            <g className={styles.codeScrollTrack}>
              {[0, 24].map((offsetY) => (
                <g key={offsetY} transform={`translate(0, ${offsetY})`}>
                  <rect x="72" y="38" width="22" height="3.2" rx="1.6" fill={accentColor} />
                  <rect x="98" y="38" width="44" height="3.2" rx="1.6" fill="#64748b" />
                  <rect x="78" y="45" width="34" height="3.2" rx="1.6" fill={primaryColor} />
                  <rect x="116" y="45" width="28" height="3.2" rx="1.6" fill="#34d399" />
                  <rect x="78" y="52" width="52" height="3.2" rx="1.6" fill="#94a3b8" fillOpacity="0.8" />
                  <rect x="72" y="59" width="26" height="3.2" rx="1.6" fill="#fbbf24" />
                  <rect x="102" y="59" width="36" height="3.2" rx="1.6" fill={accentColor} fillOpacity="0.7" />
                  <rect x="78" y="66" width="42" height="3.2" rx="1.6" fill="#64748b" />
                  <rect x="72" y="73" width="18" height="3.2" rx="1.6" fill={primaryColor} />
                </g>
              ))}
            </g>

            {/* Blinking terminal cursor */}
            <rect
              x="126"
              y="72"
              width="3"
              height="6"
              rx="1"
              fill={accentColor}
              className={styles.deskCursorBlink}
            />
          </g>

          {/* Laptop Base */}
          <path
            d="M44 92H198L190 98H52L44 92Z"
            fill="#64748b"
          />
          <rect x="106" y="92" width="30" height="2.6" rx="1.3" fill="#cbd5e1" />
        </g>

        {/* Ceramic Coffee Cup + Curling Wavy Steam */}
        <g transform="translate(206, 0)">
          {/* Curling wavy steam paths */}
          <path
            d="M12 52C8 46 16 41 12 34C9 29 14 25 12 20"
            stroke={accentColor}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            className={styles.steamWaveA}
          />
          <path
            d="M21 50C17 43 25 38 21 30C18 24 23 20 21 15"
            stroke={primaryColor}
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
            className={styles.steamWaveB}
          />
          <path
            d="M30 52C27 46 33 41 29 35C27 30 31 26 29 22"
            stroke="#94a3b8"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
            className={styles.steamWaveC}
          />

          {/* Cup Handle */}
          <path
            d="M38 64H42C46.4 64 49 67 49 71.5C49 76 46.4 79 42 79H38"
            stroke="#94a3b8"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />

          {/* Cup Body */}
          <path
            d="M5 58H39L36.5 87C36.1 91.5 32.5 95 28 95H16C11.5 95 7.9 91.5 7.5 87L5 58Z"
            fill="#f8fafc"
            stroke="#94a3b8"
            strokeWidth="1.6"
          />
          <ellipse cx="22" cy="58" rx="17" ry="3.2" fill="#78350f" />
          <ellipse cx="22" cy="58" rx="12" ry="1.6" fill="#92400e" />

          {/* </> Emblem on mug */}
          <text
            x="22"
            y="79.5"
            textAnchor="middle"
            fill="#334155"
            fontSize="9"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            &lt;/&gt;
          </text>
        </g>

        {/* Cute Desk Succulent Plant */}
        <g transform="translate(264, 0)">
          <g className={styles.plantSway}>
            <ellipse
              cx="12"
              cy="66"
              rx="4.2"
              ry="10"
              transform="rotate(-24 12 66)"
              fill="#10b981"
            />
            <ellipse cx="18" cy="63" rx="4.4" ry="11.5" fill="#059669" />
            <ellipse
              cx="24"
              cy="66"
              rx="4.2"
              ry="10"
              transform="rotate(24 24 66)"
              fill="#34d399"
            />
          </g>
          <path
            d="M7 73H29L26 95H10L7 73Z"
            fill="#cbd5e1"
            stroke="#94a3b8"
            strokeWidth="1.4"
          />
          <rect x="6" y="72" width="24" height="4.5" rx="2" fill="#e2e8f0" />
        </g>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Human Mode: Camera Shutter / Aperture + Creative Spark Orbit SVG        */
/* -------------------------------------------------------------------------- */
export function CameraApertureSvg({
  primaryColor,
  accentColor,
  size = 64,
}: {
  primaryColor: string;
  accentColor: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className="shrink-0 overflow-visible"
      aria-hidden="true"
    >
      {/* Orbiting creative spark */}
      <g className={styles.sparkOrbit}>
        <circle
          cx="32"
          cy="32"
          r="27"
          stroke={accentColor}
          strokeOpacity="0.32"
          strokeWidth="1.2"
          strokeDasharray="3 5"
        />
        <path
          d="M32 1L33.2 4.3L36.5 5.5L33.2 6.7L32 10L30.8 6.7L27.5 5.5L30.8 4.3L32 1Z"
          fill="#fbbf24"
        />
        <circle cx="57" cy="40" r="2.2" fill={accentColor} />
      </g>

      {/* Camera Lens Outer Bezel */}
      <circle
        cx="32"
        cy="32"
        r="20"
        fill="#0f172a"
        stroke={primaryColor}
        strokeWidth="2.2"
      />
      <circle
        cx="32"
        cy="32"
        r="16"
        fill="#1e293b"
        stroke="#475569"
        strokeWidth="1.2"
      />

      {/* Animated Shutter Blades */}
      <g className={styles.apertureBlades}>
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <path
            key={angle}
            d="M32 18L42 25L35 31L27 25Z"
            fill={angle % 120 === 0 ? primaryColor : accentColor}
            fillOpacity={angle % 120 === 0 ? "0.78" : "0.52"}
            stroke="#0f172a"
            strokeWidth="0.9"
            transform={`rotate(${angle} 32 32)`}
          />
        ))}
      </g>

      {/* Inner Lens Core */}
      <circle cx="32" cy="32" r="6" fill="#090e1f" stroke="#94a3b8" strokeWidth="1" />
      <circle cx="29.8" cy="29.8" r="1.8" fill="#ffffff" opacity="0.7" />

      {/* Subtle Flash Glint */}
      <path
        d="M44 12L45.6 16.4L50 18L45.6 19.6L44 24L42.4 19.6L38 18L42.4 16.4L44 12Z"
        fill="#ffffff"
        className={styles.shutterFlash}
      />
    </svg>
  );
}

/* Tiny Steaming Coffee Icon for Human Mode Fuel Card */
export function SteamingCoffeeSvg({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M11 11C9.5 9 12.5 7.5 11 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        className={styles.steamWaveA}
      />
      <path
        d="M16 10C14.5 8 17.5 6.5 16 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        className={styles.steamWaveB}
      />
      <path
        d="M21 11C19.5 9 22.5 7.5 21 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        className={styles.steamWaveC}
      />
      <path
        d="M6 14H22V21C22 24.31 19.31 27 16 27H12C8.69 27 6 24.31 6 21V14Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M22 16H24.5C26.43 16 28 17.57 28 19.5C28 21.43 26.43 23 24.5 23H22"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M5 29H23"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Section Corner Doodle: Hand-Drawn Arrow ("Try typing help")             */
/*    Draws itself on scroll via Framer Motion pathLength                     */
/* -------------------------------------------------------------------------- */
export function TerminalHintDoodle({
  primaryColor,
  compact = false,
}: {
  primaryColor: string;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <div
        className="flex items-center justify-end gap-1.5 px-4 pt-2 pb-1 pointer-events-none select-none"
        aria-hidden="true"
      >
        <span
          className="text-[11px] font-mono italic font-bold tracking-tight"
          style={{ color: primaryColor }}
        >
          Try typing &quot;help&quot;
        </span>
        <svg width="36" height="24" viewBox="0 0 36 24" fill="none">
          <motion.path
            d="M2 8C14 4 24 8 28 20"
            stroke={primaryColor}
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.9 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
          />
          <motion.path
            d="M22 17L28 20L32 14"
            stroke={primaryColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.9 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.35, delay: 0.72, ease: "easeOut" }}
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`pointer-events-none select-none hidden lg:flex items-end gap-1.5 ${styles.doodleHintFloat}`}
      aria-hidden="true"
    >
      <div className="px-2.5 py-1 rounded-full bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 shadow-sm -rotate-3">
        <span
          className="font-mono text-[11px] font-bold italic whitespace-nowrap"
          style={{ color: primaryColor }}
        >
          Try typing &quot;help&quot;
        </span>
      </div>
      <svg width="56" height="40" viewBox="0 0 56 40" fill="none" className="-mb-2">
        <motion.path
          d="M4 10C18 4 38 8 46 34"
          stroke={primaryColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="1 0"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.9 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.95, ease: "easeOut" }}
        />
        <motion.path
          d="M38 29L46 35L52 26"
          stroke={primaryColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.9 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35, delay: 0.82, ease: "easeOut" }}
        />
      </svg>
    </div>
  );
}
