"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { profileData } from "@/data/profile";

interface LoadingScreenProps {
  minDuration?: number;
}

type IntroPhase = "wordmark" | "merging" | "avatar";

const HANDLE_REST = ["x", "d", "e", "v", "p", "r", "a", "b", "h", "u"];
const SESSION_KEY = "prabhu_intro_seen";

interface TechBubble {
  id: string;
  label: string;
  angleDeg: number;
  distance: number;
  size: number;
  duration: number;
  delay: number;
  tint: string;
  renderIcon: () => React.ReactNode;
}

const TECH_BUBBLES: TechBubble[] = [
  {
    id: "php",
    label: "PHP",
    angleDeg: -90,
    distance: 128,
    size: 42,
    duration: 2.0,
    delay: 0.0,
    tint: "border-indigo-400/45 bg-indigo-50 dark:bg-indigo-950/90",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-6 h-6" aria-hidden="true">
        <ellipse cx="16" cy="16" rx="14" ry="8.5" fill="#777BB4" />
        <text
          x="16"
          y="19"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="9"
          fontWeight="800"
          fontFamily="monospace"
        >
          PHP
        </text>
      </svg>
    ),
  },
  {
    id: "firebase",
    label: "Firebase",
    angleDeg: -45,
    distance: 136,
    size: 40,
    duration: 2.1,
    delay: 0.14,
    tint: "border-amber-400/45 bg-amber-50 dark:bg-amber-950/90",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-5 h-5" aria-hidden="true">
        <path
          d="M7.5 23.5L10.3 6.2c.2-1 1.5-1.2 2-.3l3.1 5.8 3.6-3.7c.6-.7 1.8-.3 1.9.6l3.6 15-8.5 4.8a2 2 0 01-2 0l-6.5-4.9z"
          fill="#FFA000"
        />
        <path
          d="M15.4 11.7L7.5 23.5l8.5 4.8a2 2 0 002 0l6.5-4.8-3.6-15c-.1-.9-1.3-1.3-1.9-.6l-3.6 3.8z"
          fill="#FFCA28"
          opacity="0.9"
        />
      </svg>
    ),
  },
  {
    id: "html5",
    label: "HTML5",
    angleDeg: 0,
    distance: 132,
    size: 40,
    duration: 1.95,
    delay: 0.28,
    tint: "border-orange-400/45 bg-orange-50 dark:bg-orange-950/90",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-5 h-5" aria-hidden="true">
        <path d="M5 4l2 22 9 2.5 9-2.5 2-22H5z" fill="#E34F26" />
        <path d="M16 6v20.6l7.3-2 1.7-18.6H16z" fill="#EF652A" />
        <path
          d="M10 10.5h12l-.4 3h-8.3l.3 3h7.7l-.7 7.5-4.6 1.3-4.6-1.3-.3-3.5h2.9l.2 1.7 1.8.5 1.8-.5.3-2.9H10.7L10 10.5z"
          fill="#ffffff"
        />
      </svg>
    ),
  },
  {
    id: "css3",
    label: "CSS3",
    angleDeg: 45,
    distance: 134,
    size: 40,
    duration: 2.1,
    delay: 0.42,
    tint: "border-sky-400/45 bg-sky-50 dark:bg-sky-950/90",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-5 h-5" aria-hidden="true">
        <path d="M5 4l2 22 9 2.5 9-2.5 2-22H5z" fill="#1572B6" />
        <path d="M16 6v20.6l7.3-2 1.7-18.6H16z" fill="#33A9DC" />
        <path
          d="M10.2 10.5h11.6l-.4 3H14l.2 2.5h7l-.7 7.7-4.5 1.3-4.5-1.3-.3-3.4h2.8l.2 1.6 1.8.5 1.8-.5.3-3H11.2l-.4-2.9h8.1l.2-2.5h-8.6l-.3-3z"
          fill="#ffffff"
        />
      </svg>
    ),
  },
  {
    id: "react",
    label: "React",
    angleDeg: 90,
    distance: 128,
    size: 42,
    duration: 2.05,
    delay: 0.56,
    tint: "border-cyan-400/45 bg-cyan-50 dark:bg-cyan-950/90",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-6 h-6" aria-hidden="true">
        <circle cx="16" cy="16" r="2.4" fill="#00D8FF" />
        <g stroke="#00D8FF" strokeWidth="1.5" fill="none">
          <ellipse cx="16" cy="16" rx="11.5" ry="4.6" />
          <ellipse cx="16" cy="16" rx="11.5" ry="4.6" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="11.5" ry="4.6" transform="rotate(120 16 16)" />
        </g>
      </svg>
    ),
  },
  {
    id: "nextjs",
    label: "Next.js",
    angleDeg: 135,
    distance: 132,
    size: 40,
    duration: 2.0,
    delay: 0.7,
    tint: "border-slate-400/45 bg-slate-100 dark:bg-slate-800",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-5 h-5" aria-hidden="true">
        <circle cx="16" cy="16" r="12" className="fill-slate-900 dark:fill-white" />
        <path
          d="M11.5 21V11l10.2 12.6M20.5 11v7.2"
          className="stroke-white dark:stroke-slate-900"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    ),
  },
  {
    id: "js",
    label: "JavaScript",
    angleDeg: 180,
    distance: 132,
    size: 40,
    duration: 2.15,
    delay: 0.84,
    tint: "border-yellow-400/50 bg-yellow-50 dark:bg-yellow-950/90",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-5 h-5" aria-hidden="true">
        <rect x="4" y="4" width="24" height="24" rx="4" fill="#F7DF1E" />
        <text
          x="21.5"
          y="24"
          textAnchor="end"
          fill="#1E293B"
          fontSize="12"
          fontWeight="900"
          fontFamily="sans-serif"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    id: "mysql",
    label: "MySQL",
    angleDeg: -135,
    distance: 130,
    size: 40,
    duration: 2.0,
    delay: 0.98,
    tint: "border-blue-400/45 bg-blue-50 dark:bg-blue-950/90",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-5 h-5" aria-hidden="true">
        <ellipse cx="16" cy="9.5" rx="9" ry="3.8" fill="#00758F" />
        <path d="M7 9.5v13c0 2.1 4 3.8 9 3.8s9-1.7 9-3.8v-13" fill="none" stroke="#00758F" strokeWidth="2" />
        <path d="M7 16c0 2.1 4 3.8 9 3.8s9-1.7 9-3.8" fill="none" stroke="#F29111" strokeWidth="2" />
      </svg>
    ),
  },
];

// Preload only above-the-fold hero visuals so cellular users don't download all 49 images before first paint
function buildCriticalAssetList(): string[] {
  return [
    profileData.avatar,
    "/assets/images/react.svg",
    "/assets/images/nextjs.svg",
    "/assets/images/typescript.svg",
    "/assets/images/tailwindcss.svg",
    "/assets/images/mysql.svg",
  ];
}

function preloadAndDecodeImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve();
      return;
    }
    const img = new window.Image();
    img.decoding = "async";
    const done = () => resolve();
    img.onload = () => {
      if (typeof img.decode === "function") {
        img.decode().then(done, done);
      } else {
        done();
      }
    };
    img.onerror = done;
    img.src = src;
  });
}

export function LoadingScreen({ minDuration = 1700 }: LoadingScreenProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [phase, setPhase] = useState<IntroPhase>("wordmark");
  const [isSlowWaiting, setIsSlowWaiting] = useState(false);

  useEffect(() => {
    // Skip intro cleanly if already seen in this browser session
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {}

    if (alreadySeen) {
      document.documentElement.dataset.introSeen = "1";
      setIsVisible(false);
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let assetsReady = false;
    let minElapsed = false;
    let hasExited = false;

    const triggerExit = () => {
      if (hasExited) return;
      hasExited = true;
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {}
      setIsExiting(true);
      setTimeout(() => {
        document.documentElement.dataset.introSeen = "1";
        setIsVisible(false);
        document.body.style.overflow = originalOverflow;
      }, 220);
    };

    // Actively preload & GPU-decode all portfolio images while the intro plays
    const assetUrls = buildCriticalAssetList();
    const preloadPromise = Promise.allSettled(
      assetUrls.map((url) => preloadAndDecodeImage(url))
    );
    const maxPreloadCap = new Promise<void>((resolve) =>
      setTimeout(resolve, 1400)
    );

    Promise.race([preloadPromise, maxPreloadCap]).then(() => {
      assetsReady = true;
      if (minElapsed) {
        triggerExit();
      }
    });

    const mergeTimer = setTimeout(() => {
      setPhase("merging");
    }, 320);

    const avatarTimer = setTimeout(() => {
      setPhase("avatar");
    }, 640);

    const minTimer = setTimeout(() => {
      minElapsed = true;
      if (assetsReady) {
        triggerExit();
      } else {
        setIsSlowWaiting(true);
      }
    }, minDuration);

    const safetyTimer = setTimeout(() => {
      triggerExit();
    }, 2600);

    return () => {
      clearTimeout(mergeTimer);
      clearTimeout(avatarTimer);
      clearTimeout(minTimer);
      clearTimeout(safetyTimer);
      document.body.style.overflow = originalOverflow;
    };
  }, [minDuration]);

  if (!isVisible) return null;

  const isCircle = phase === "merging" || phase === "avatar";
  const showAvatarAndBubbles = phase === "avatar";

  const skipIntro = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {}
    document.documentElement.dataset.introSeen = "1";
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = "";
    }, 180);
  };

  return (
    <div
      id="portfolio-loading-screen"
      aria-label="Loading portfolio"
      role="status"
      onClick={skipIntro}
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center px-4 select-none overflow-hidden bg-slate-50 dark:bg-[#030712] cursor-pointer transition-opacity duration-200 ease-out ${
        isExiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Zero-blur CSS Radial Ambient Glow */}
      <div
        className="absolute w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-full opacity-25 dark:opacity-30 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, var(--primary) 0%, transparent 70%)",
        }}
      />

      {/* Stage Center Wrapper */}
      <div className="relative flex items-center justify-center w-full max-w-md h-80">
        {/* Pulse Waves & Tech Stack Bubbles BEHIND the circular profile image (z-10) */}
        {showAvatarAndBubbles && (
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
            aria-hidden="true"
          >
            {[0, 0.75].map((ringDelay, idx) => (
              <motion.span
                key={`pulse-${idx}`}
                className="absolute w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-primary/45 will-change-transform"
                initial={{ scale: 0.9, opacity: 0.65 }}
                animate={{ scale: 2.25, opacity: 0 }}
                transition={{
                  duration: 1.9,
                  delay: ringDelay,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            ))}

            {/* GPU-composited Tech Stack Bubbles (no backdrop-blur for 120fps on low-end phones) */}
            {TECH_BUBBLES.map((bubble) => {
              const rad = (bubble.angleDeg * Math.PI) / 180;
              const tx = Math.cos(rad) * bubble.distance;
              const ty = Math.sin(rad) * bubble.distance;

              return (
                <motion.div
                  key={bubble.id}
                  title={bubble.label}
                  className={`absolute flex items-center justify-center rounded-full border shadow-md will-change-transform ${bubble.tint}`}
                  style={{
                    width: bubble.size,
                    height: bubble.size,
                  }}
                  initial={{ x: 0, y: 0, scale: 0.25, opacity: 0 }}
                  animate={{
                    x: [0, tx * 0.7, tx],
                    y: [0, ty * 0.7, ty],
                    scale: [0.25, 1.05, 0.82],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: bubble.duration,
                    delay: bubble.delay,
                    repeat: Infinity,
                    ease: "easeOut",
                    times: [0, 0.55, 1],
                  }}
                >
                  {bubble.renderIcon()}
                </motion.div>
              );
            })}
          </div>
        )}

        {/* GPU-only Foreground Row: "0" + "xdevprabhu" -> translates smoothly to center -> avatar */}
        <motion.div
          initial={false}
          animate={{ x: isCircle ? 0 : -86 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 flex items-center justify-center will-change-transform"
        >
          {/* Fixed 120x120 Host Container (only transform scales — ZERO width/height layout thrashing) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.28 }}
            animate={{
              opacity: 1,
              scale: isCircle ? 1 : 0.36,
            }}
            transition={{
              opacity: { duration: 0.22 },
              scale: { duration: 0.44, ease: [0.22, 1, 0.36, 1] },
            }}
            className="relative w-[120px] h-[120px] flex items-center justify-center shrink-0 will-change-transform"
          >
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-0 w-full h-full overflow-visible"
              aria-hidden="true"
            >
              <rect
                x="4"
                y="4"
                width="112"
                height="112"
                rx="56"
                fill="none"
                stroke="currentColor"
                strokeWidth={isCircle ? 4 : 9}
                className="text-primary transition-[stroke-width] duration-300"
              />
              <line
                x1="40"
                y1="82"
                x2="80"
                y2="38"
                stroke="currentColor"
                strokeWidth="7"
                strokeLinecap="round"
                className="text-primary transition-opacity duration-200"
                style={{ opacity: isCircle ? 0 : 0.85 }}
              />
            </svg>

            {/* Circular Profile Image inside the "O" */}
            <motion.div
              initial={{ opacity: 0, scale: 0.4 }}
              animate={
                showAvatarAndBubbles
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.4 }
              }
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[108px] h-[108px] rounded-full overflow-hidden bg-slate-900/20 shadow-[0_0_28px_var(--shadow-glow)] will-change-transform"
            >
              <Image
                src="/profile.webp"
                alt="Prabhu P"
                fill
                sizes="112px"
                priority
                className="object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Remaining letters "xdevprabhu" positioned cleanly next to scaled "0" -> merge inward via transform */}
          <motion.div
            initial={{ opacity: 1, x: -32 }}
            animate={
              isCircle
                ? { x: -95, opacity: 0, scale: 0.4 }
                : { x: -32, opacity: 1, scale: 1 }
            }
            transition={{
              duration: 0.36,
              ease: [0.65, 0, 0.35, 1],
            }}
            className="absolute left-[118px] flex items-center whitespace-nowrap will-change-transform"
            aria-label="0xdevprabhu"
          >
            <div className="flex items-center font-mono font-extrabold tracking-tight text-[26px] sm:text-[34px] text-slate-900 dark:text-white leading-none">
              {HANDLE_REST.map((char, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, y: 6 }}
                  animate={
                    isCircle
                      ? { x: -(idx + 1) * 12, opacity: 0, scale: 0.4 }
                      : { x: 0, y: 0, opacity: 1, scale: 1 }
                  }
                  transition={{
                    duration: 0.28,
                    delay: isCircle ? idx * 0.012 : idx * 0.02,
                    ease: "easeOut",
                  }}
                  className={idx === 0 ? "text-primary inline-block" : "inline-block"}
                >
                  {char}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {isSlowWaiting && (
        <p className="mt-2 text-[11px] font-mono tracking-[0.22em] uppercase text-slate-500 dark:text-slate-400">
          Syncing experience...
        </p>
      )}
    </div>
  );
}
