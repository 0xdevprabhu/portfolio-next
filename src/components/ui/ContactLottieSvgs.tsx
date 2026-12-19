"use client";

import React from "react";
import styles from "./ContactLottieSvgs.module.css";

/* -------------------------------------------------------------------------- */
/* 1. Paper Airplane Flying Along Curved Dashed Path (Submit State)           */
/* -------------------------------------------------------------------------- */
export function PaperPlaneSendingSvg({
  className = "w-7 h-5 shrink-0",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 24"
      fill="none"
      className={`${className} overflow-visible`}
      aria-hidden="true"
    >
      <path
        d="M2 18C9 18 14 14 19 10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        className={styles.planeDashTrail}
      />
      <g className={styles.planeFlyBob}>
        <path
          d="M14 10L32 3L25 20L20.5 13L14 10Z"
          fill="currentColor"
          fillOpacity="0.95"
        />
        <path
          d="M20.5 13L32 3"
          stroke="rgba(15,23,42,0.35)"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Animated Checkmark Burst (Form Success State)                           */
/* -------------------------------------------------------------------------- */
export function SuccessCheckBurstSvg({
  className = "w-6 h-6 shrink-0",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={`${className} overflow-visible`}
      aria-hidden="true"
    >
      {/* Burst Rays */}
      <g stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" className={styles.burstRay}>
        <line x1="14" y1="0.5" x2="14" y2="3" />
        <line x1="14" y1="25" x2="14" y2="27.5" />
        <line x1="0.5" y1="14" x2="3" y2="14" />
        <line x1="25" y1="14" x2="27.5" y2="14" />
        <line x1="4.5" y1="4.5" x2="6.3" y2="6.3" />
        <line x1="21.7" y1="21.7" x2="23.5" y2="23.5" />
        <line x1="23.5" y1="4.5" x2="21.7" y2="6.3" />
        <line x1="6.3" y1="21.7" x2="4.5" y2="23.5" />
      </g>
      <circle
        cx="14"
        cy="14"
        r="10"
        stroke="#10b981"
        strokeWidth="2"
        className={styles.checkCircleDraw}
      />
      <path
        d="M9.5 14.3L12.6 17.4L18.8 11"
        stroke="#10b981"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={styles.checkTickDraw}
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Location Pin Bounce + Ground Shadow + Radar Ring                        */
/* -------------------------------------------------------------------------- */
export function LocationPinRadarSvg({
  className = "w-5 h-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`${className} overflow-visible`}
      aria-hidden="true"
    >
      {/* Expanding radar ring under pin */}
      <ellipse
        cx="12"
        cy="20"
        rx="5"
        ry="2"
        stroke="currentColor"
        strokeWidth="1.2"
        className={styles.pinRadar}
      />
      {/* Scaling ground shadow */}
      <ellipse
        cx="12"
        cy="20"
        rx="3.8"
        ry="1.2"
        fill="currentColor"
        className={styles.pinShadow}
      />
      {/* Bouncing pin */}
      <g className={styles.pinBounce}>
        <path
          d="M12 2.5C8.4 2.5 5.5 5.4 5.5 9C5.5 13.7 12 19.5 12 19.5C12 19.5 18.5 13.7 18.5 9C18.5 5.4 15.6 2.5 12 2.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          fill="currentColor"
          fillOpacity="0.22"
        />
        <circle cx="12" cy="9" r="2.3" fill="currentColor" />
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Tiny Animated Availability Clock SVG                                    */
/* -------------------------------------------------------------------------- */
export function AvailabilityClockSvg({
  className = "w-4 h-4 shrink-0",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
      <line
        x1="12"
        y1="12"
        x2="12"
        y2="7.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        className={styles.clockHourHand}
      />
      <line
        x1="12"
        y1="12"
        x2="16.2"
        y2="12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className={styles.clockMinuteHand}
      />
    </svg>
  );
}
