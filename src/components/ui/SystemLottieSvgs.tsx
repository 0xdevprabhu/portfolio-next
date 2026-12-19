import React from "react";
import styles from "./SystemLottieSvgs.module.css";

/* -------------------------------------------------------------------------- */
/* 1. 404 Page: Floating Lost Astronaut SVG                                   */
/* -------------------------------------------------------------------------- */
export function LostAstronautSvg({
  className = "w-48 h-44 mx-auto",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 180"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Drifting stars */}
      <circle cx="34" cy="40" r="2.2" fill="#38bdf8" className={styles.starDriftA} />
      <circle cx="182" cy="36" r="2.6" fill="#a78bfa" className={styles.starDriftB} />
      <circle cx="192" cy="118" r="2" fill="#34d399" className={styles.starDriftC} />
      <circle cx="28" cy="128" r="2.4" fill="#fbbf24" className={styles.starDriftB} />
      <path
        d="M54 22L55.3 26.2L59.5 27.5L55.3 28.8L54 33L52.7 28.8L48.5 27.5L52.7 26.2L54 22Z"
        fill="#fbbf24"
        className={styles.starDriftA}
      />
      <path
        d="M168 142L169.2 145.6L172.8 146.8L169.2 148L168 151.6L166.8 148L163.2 146.8L166.8 145.6L168 142Z"
        fill="#38bdf8"
        className={styles.starDriftC}
      />

      {/* Tether cable */}
      <path
        d="M0 148C34 156 58 122 86 112"
        stroke="#64748b"
        strokeWidth="2"
        strokeDasharray="5 5"
        strokeLinecap="round"
        opacity="0.6"
      />

      {/* Floating Astronaut */}
      <g className={styles.astroFloat}>
        {/* Backpack */}
        <rect
          x="82"
          y="78"
          width="18"
          height="36"
          rx="6"
          fill="#64748b"
          stroke="#94a3b8"
          strokeWidth="1.5"
        />
        {/* Body suit */}
        <rect
          x="90"
          y="74"
          width="42"
          height="46"
          rx="14"
          fill="#f8fafc"
          stroke="#cbd5e1"
          strokeWidth="2"
        />
        {/* Chest badge */}
        <rect x="102" y="88" width="18" height="12" rx="3" fill="#0f172a" />
        <circle cx="107" cy="94" r="2" fill="#38bdf8" />
        <rect x="112" y="92.5" width="5" height="3" rx="1" fill="#34d399" />

        {/* Arms */}
        <rect
          x="74"
          y="80"
          width="18"
          height="11"
          rx="5.5"
          transform="rotate(-24 74 80)"
          fill="#f8fafc"
          stroke="#cbd5e1"
          strokeWidth="1.8"
        />
        <rect
          x="128"
          y="76"
          width="20"
          height="11"
          rx="5.5"
          transform="rotate(28 128 76)"
          fill="#f8fafc"
          stroke="#cbd5e1"
          strokeWidth="1.8"
        />

        {/* Legs */}
        <rect
          x="92"
          y="114"
          width="13"
          height="24"
          rx="6"
          transform="rotate(14 92 114)"
          fill="#e2e8f0"
          stroke="#cbd5e1"
          strokeWidth="1.6"
        />
        <rect
          x="116"
          y="114"
          width="13"
          height="24"
          rx="6"
          transform="rotate(-12 116 114)"
          fill="#e2e8f0"
          stroke="#cbd5e1"
          strokeWidth="1.6"
        />

        {/* Helmet */}
        <circle
          cx="111"
          cy="56"
          r="24"
          fill="#f8fafc"
          stroke="#cbd5e1"
          strokeWidth="2.2"
        />
        {/* Visor */}
        <rect x="94" y="42" width="34" height="24" rx="12" fill="#0f172a" />
        {/* Visor shine */}
        <path
          d="M100 48C104 45 110 45 114 47"
          stroke="#38bdf8"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.8"
        />
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Error Page: Disconnected Plug SVG                                       */
/* -------------------------------------------------------------------------- */
export function BrokenPlugSvg({
  className = "w-48 h-28 mx-auto",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 110"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Left cord & plug */}
      <g className={styles.plugBobLeft}>
        <path
          d="M0 55H56"
          stroke="#64748b"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <rect x="52" y="38" width="28" height="34" rx="7" fill="#334155" />
        <rect x="80" y="45" width="14" height="5" rx="2" fill="#cbd5e1" />
        <rect x="80" y="60" width="14" height="5" rx="2" fill="#cbd5e1" />
      </g>

      {/* Center electric spark */}
      <g className={styles.zapSpark}>
        <path
          d="M111 33L105 51H112L108 72L118 49H110L111 33Z"
          fill="#fbbf24"
        />
        <line x1="103" y1="26" x2="100" y2="19" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        <line x1="118" y1="26" x2="122" y2="19" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Right socket & cord */}
      <g className={styles.plugBobRight}>
        <rect x="140" y="38" width="28" height="34" rx="7" fill="#334155" />
        <rect x="128" y="43" width="12" height="24" rx="4" fill="#475569" />
        <path
          d="M168 55H220"
          stroke="#64748b"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Reusable Animated Download Arrow -> Checkmark Tick SVG                  */
/* -------------------------------------------------------------------------- */
export function DownloadMorphCheckSvg({
  downloaded,
  className = "w-4 h-4 shrink-0",
}: {
  downloaded: boolean;
  className?: string;
}) {
  if (downloaded) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M5 12.5L10 17.5L19 7.5"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={styles.checkDraw}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <g className={styles.arrowDrop}>
        <path
          d="M12 4V15M12 15L7.5 10.5M12 15L16.5 10.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <path
        d="M5 19.5H19"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
