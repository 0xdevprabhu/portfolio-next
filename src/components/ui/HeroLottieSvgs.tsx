"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navigateToSection } from "@/lib/scrollSpy";
import styles from "../sections/HeroStage.module.css";

export type HeroPersonaId = "fullstack" | "lamp" | "ai";

/* -------------------------------------------------------------------------- */
/* 1. Available-for-Hire Subtle Radar-Wave SVG Ring                           */
/* -------------------------------------------------------------------------- */
export function AvailabilityRadarDot({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className="shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="5"
        stroke="#10b981"
        strokeWidth="1.8"
        className={styles.radarRingA}
      />
      <circle
        cx="12"
        cy="12"
        r="5"
        stroke="#34d399"
        strokeWidth="1.4"
        className={styles.radarRingB}
      />
      <circle cx="12" cy="12" r="4" fill="#10b981" />
      <circle cx="10.8" cy="10.8" r="1.2" fill="#d1fae5" opacity="0.85" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Morphing Persona Mini-Scene SVGs (Desktop + Mobile responsive)          */
/* -------------------------------------------------------------------------- */
function FullStackSceneSvg({
  primary,
  accent,
}: {
  primary: string;
  accent: string;
}) {
  return (
    <svg
      viewBox="0 0 132 88"
      fill="none"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Floating browser window */}
      <g className={styles.sceneFloatSlow}>
        <rect
          x="10"
          y="10"
          width="112"
          height="68"
          rx="9"
          fill="#0f172a"
          fillOpacity="0.94"
          stroke={primary}
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        {/* Browser top bar */}
        <path
          d="M10 19C10 14.03 14.03 10 19 10H113C117.97 10 122 14.03 122 19V25H10V19Z"
          fill="#1e293b"
        />
        <circle cx="20" cy="17.5" r="2.2" fill="#fb7185" />
        <circle cx="27.5" cy="17.5" r="2.2" fill="#fbbf24" />
        <circle cx="35" cy="17.5" r="2.2" fill="#34d399" />
        <rect
          x="45"
          y="14.5"
          width="52"
          height="6"
          rx="3"
          fill="#334155"
        />

        {/* UI blocks animating in */}
        <rect
          x="19"
          y="33"
          width="34"
          height="14"
          rx="3.5"
          fill={accent}
          fillOpacity="0.28"
          stroke={accent}
          strokeOpacity="0.7"
          strokeWidth="1"
          className={styles.uiBlockPulseA}
        />
        <rect
          x="19"
          y="52"
          width="34"
          height="17"
          rx="3.5"
          fill={primary}
          fillOpacity="0.22"
          stroke={primary}
          strokeOpacity="0.5"
          strokeWidth="1"
          className={styles.uiBlockPulseB}
        />

        {/* Code typing lines */}
        <rect
          x="61"
          y="34"
          width="36"
          height="4.5"
          rx="2.25"
          fill="#94a3b8"
          fillOpacity="0.8"
          className={styles.codeLineA}
        />
        <rect
          x="61"
          y="43"
          width="48"
          height="4.5"
          rx="2.25"
          fill={accent}
          className={styles.codeLineB}
        />
        <rect
          x="61"
          y="52"
          width="28"
          height="4.5"
          rx="2.25"
          fill="#cbd5e1"
          fillOpacity="0.7"
          className={styles.codeLineC}
        />

        {/* Blinking cursor */}
        <rect
          x="92"
          y="51"
          width="2.5"
          height="6.5"
          rx="1"
          fill={accent}
          className={styles.cursorBlink}
        />

        {/* Pulsing < /> badge */}
        <g className={styles.bracketPulse}>
          <rect
            x="61"
            y="61"
            width="28"
            height="10"
            rx="5"
            fill={primary}
            fillOpacity="0.24"
          />
          <text
            x="75"
            y="68.5"
            textAnchor="middle"
            fill={accent}
            fontSize="7.5"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            &lt;/&gt;
          </text>
        </g>
      </g>

      {/* Corner floating sparkle */}
      <path
        d="M119 6L120.4 10.6L125 12L120.4 13.4L119 18L117.6 13.4L113 12L117.6 10.6L119 6Z"
        fill={accent}
        className={styles.sparkleTwinkleA}
      />
    </svg>
  );
}

function LampArchitectSceneSvg({
  primary,
  accent,
}: {
  primary: string;
  accent: string;
}) {
  return (
    <svg
      viewBox="0 0 132 88"
      fill="none"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Left: Stacked Server Racks */}
      <g>
        {/* Rack 1 */}
        <rect
          x="10"
          y="16"
          width="52"
          height="15"
          rx="4"
          fill="#0f172a"
          stroke={primary}
          strokeOpacity="0.6"
          strokeWidth="1.4"
        />
        <rect x="17" y="21.5" width="20" height="4" rx="2" fill="#334155" />
        <circle cx="46" cy="23.5" r="2.2" fill="#34d399" className={styles.ledBlinkA} />
        <circle cx="53.5" cy="23.5" r="2.2" fill={accent} className={styles.ledBlinkB} />

        {/* Rack 2 */}
        <rect
          x="10"
          y="36"
          width="52"
          height="15"
          rx="4"
          fill="#0f172a"
          stroke={primary}
          strokeOpacity="0.6"
          strokeWidth="1.4"
        />
        <rect x="17" y="41.5" width="20" height="4" rx="2" fill="#334155" />
        <circle cx="46" cy="43.5" r="2.2" fill="#fbbf24" className={styles.ledBlinkC} />
        <circle cx="53.5" cy="43.5" r="2.2" fill="#34d399" className={styles.ledBlinkA} />

        {/* Rack 3 */}
        <rect
          x="10"
          y="56"
          width="52"
          height="15"
          rx="4"
          fill="#0f172a"
          stroke={primary}
          strokeOpacity="0.6"
          strokeWidth="1.4"
        />
        <rect x="17" y="61.5" width="20" height="4" rx="2" fill="#334155" />
        <circle cx="46" cy="63.5" r="2.2" fill={accent} className={styles.ledBlinkB} />
        <circle cx="53.5" cy="63.5" r="2.2" fill="#34d399" className={styles.ledBlinkC} />
      </g>

      {/* Flowing data packet paths (stroke-dashoffset) */}
      <path
        d="M62 23.5C75 23.5 76 43 87 43"
        stroke={accent}
        strokeWidth="1.8"
        strokeDasharray="4 4"
        strokeLinecap="round"
        className={styles.packetFlowA}
      />
      <path
        d="M62 43.5H87"
        stroke="#34d399"
        strokeWidth="1.8"
        strokeDasharray="4 4"
        strokeLinecap="round"
        className={styles.packetFlowB}
      />
      <path
        d="M62 63.5C75 63.5 76 45 87 45"
        stroke={primary}
        strokeWidth="1.8"
        strokeDasharray="4 4"
        strokeLinecap="round"
        className={styles.packetFlowA}
      />

      {/* Right: Glowing MySQL Cylinder */}
      <g className={styles.dbPulse}>
        <ellipse
          cx="105"
          cy="64"
          rx="18"
          ry="7"
          fill={primary}
          fillOpacity="0.24"
        />
        <path
          d="M87 28V61C87 64.87 95.06 68 105 68C114.94 68 123 64.87 123 61V28"
          fill="#0f172a"
          stroke={accent}
          strokeWidth="1.6"
        />
        <path
          d="M87 41C87 44.87 95.06 48 105 48C114.94 48 123 44.87 123 41"
          stroke={primary}
          strokeOpacity="0.7"
          strokeWidth="1.3"
        />
        <path
          d="M87 52C87 55.87 95.06 59 105 59C114.94 59 123 55.87 123 52"
          stroke={primary}
          strokeOpacity="0.55"
          strokeWidth="1.3"
        />
        <ellipse
          cx="105"
          cy="28"
          rx="18"
          ry="7"
          fill="#1e293b"
          stroke={accent}
          strokeWidth="1.6"
        />
        <ellipse
          cx="105"
          cy="28"
          rx="9"
          ry="3"
          fill={accent}
          fillOpacity="0.45"
        />
        <text
          x="105"
          y="78.5"
          textAnchor="middle"
          fill={accent}
          fontSize="6.5"
          fontWeight="800"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        >
          MySQL
        </text>
      </g>
    </svg>
  );
}

function AiBuilderSceneSvg({
  primary,
  accent,
}: {
  primary: string;
  accent: string;
}) {
  return (
    <svg
      viewBox="0 0 132 88"
      fill="none"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Background plate */}
      <rect
        x="10"
        y="10"
        width="112"
        height="68"
        rx="12"
        fill="#0f172a"
        fillOpacity="0.94"
        stroke={primary}
        strokeOpacity="0.45"
        strokeWidth="1.4"
      />

      {/* Glowing neural energy lines */}
      <g strokeLinecap="round" strokeWidth="1.5">
        <path
          d="M32 30L66 44M32 58L66 44M32 30L66 24M32 58L66 64M66 24L100 32M66 44L100 32M66 44L100 56M66 64L100 56"
          stroke="#334155"
        />
        <path
          d="M32 30L66 44L100 32"
          stroke={accent}
          strokeDasharray="6 6"
          className={styles.neuralPulseA}
        />
        <path
          d="M32 58L66 44L100 56"
          stroke={primary}
          strokeDasharray="6 6"
          className={styles.neuralPulseB}
        />
        <path
          d="M32 30L66 24L100 32"
          stroke="#34d399"
          strokeDasharray="5 7"
          className={styles.neuralPulseB}
        />
      </g>

      {/* Outer nodes */}
      <circle cx="32" cy="30" r="4.5" fill={accent} className={styles.nodePulseA} />
      <circle cx="32" cy="58" r="4.5" fill={primary} className={styles.nodePulseB} />
      <circle cx="66" cy="24" r="3.5" fill="#34d399" className={styles.nodePulseB} />
      <circle cx="66" cy="64" r="3.5" fill={accent} className={styles.nodePulseA} />
      <circle cx="100" cy="32" r="4.5" fill={primary} className={styles.nodePulseA} />
      <circle cx="100" cy="56" r="4.5" fill={accent} className={styles.nodePulseB} />

      {/* Central AI Core Node */}
      <g className={styles.sceneFloatSlow}>
        <circle cx="66" cy="44" r="11" fill={primary} fillOpacity="0.22" />
        <circle cx="66" cy="44" r="7.5" fill="#1e293b" stroke={accent} strokeWidth="1.6" />
        <path
          d="M66 38.5L67.4 42.6L71.5 44L67.4 45.4L66 49.5L64.6 45.4L60.5 44L64.6 42.6L66 38.5Z"
          fill={accent}
          className={styles.sparkleTwinkleA}
        />
      </g>

      {/* Corner pulsing sparkles */}
      <path
        d="M111 19L112 22L115 23L112 24L111 27L110 24L107 23L110 22L111 19Z"
        fill="#fbbf24"
        className={styles.sparkleTwinkleB}
      />
      <path
        d="M21 63L21.9 65.6L24.5 66.5L21.9 67.4L21 70L20.1 67.4L17.5 66.5L20.1 65.6L21 63Z"
        fill="#34d399"
        className={styles.sparkleTwinkleA}
      />
    </svg>
  );
}

export function PersonaMiniScene({
  personaId,
  primaryColor,
  accentColor,
  compact = false,
}: {
  personaId: HeroPersonaId;
  primaryColor: string;
  accentColor: string;
  compact?: boolean;
}) {
  return (
    <div
      className={
        compact
          ? "relative w-[96px] h-[64px] shrink-0 rounded-2xl bg-slate-900/5 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 p-1 shadow-sm overflow-hidden"
          : "relative w-[150px] h-[100px] rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/85 dark:border-slate-700/75 p-1.5 shadow-[0_18px_36px_-10px_rgba(15,23,42,0.28)] overflow-hidden"
      }
      aria-hidden="true"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={personaId}
          initial={{ opacity: 0, scale: 0.9, y: 4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: -4 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="w-full h-full"
        >
          {personaId === "fullstack" && (
            <FullStackSceneSvg primary={primaryColor} accent={accentColor} />
          )}
          {personaId === "lamp" && (
            <LampArchitectSceneSvg primary={primaryColor} accent={accentColor} />
          )}
          {personaId === "ai" && (
            <AiBuilderSceneSvg primary={primaryColor} accent={accentColor} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Scroll-Down Indicator (Mouse on Desktop, Chevron on Mobile)             */
/* -------------------------------------------------------------------------- */
export function HeroScrollIndicator({ primaryColor }: { primaryColor: string }) {
  const handleScroll = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    navigateToSection("#about", true);
  };

  return (
    <div className="mt-5 sm:mt-6 flex justify-center">
      <button
        type="button"
        onClick={handleScroll}
        aria-label="Scroll down to About section"
        className="group inline-flex flex-col items-center gap-1.5 text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full px-3 py-1"
      >
        {/* Desktop: Animated Mouse SVG */}
        <svg
          width="24"
          height="36"
          viewBox="0 0 24 36"
          fill="none"
          className="hidden lg:block"
          aria-hidden="true"
        >
          <rect
            x="2"
            y="2"
            width="20"
            height="32"
            rx="10"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle
            cx="12"
            cy="11"
            r="2.4"
            fill={primaryColor}
            className={styles.scrollWheelDot}
          />
        </svg>

        {/* Both Desktop trailing arrow & Mobile primary swipe chevron */}
        <svg
          width="20"
          height="16"
          viewBox="0 0 20 16"
          fill="none"
          className={styles.scrollArrowBounce}
          aria-hidden="true"
        >
          <path
            d="M4 3L10 9L16 3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.55"
          />
          <path
            d="M4 8.5L10 14L16 8.5"
            stroke={primaryColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <span className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-75 group-hover:opacity-100">
          Scroll
        </span>
      </button>
    </div>
  );
}
