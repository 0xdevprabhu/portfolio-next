"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { profileData } from "@/data/profile";
import { useTheme } from "../theme/ThemeProvider";
import { navigateToSection, subscribeScrollMetrics } from "@/lib/scrollSpy";
import { WhatsAppIcon } from "../ui/BrandIcons";
import wordmarkStyles from "./FooterWordmark.module.css";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Send,
  Sparkles,
  Youtube,
} from "lucide-react";

const QUICK_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Me" },
  { href: "#skills", label: "Skills & GitHub" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];

const SOCIAL_TILES = [
  {
    name: "GitHub",
    handle: "@0xdevprabhu",
    href: "https://github.com/0xdevprabhu",
    Icon: Github,
    accentClass: "group-hover:text-slate-900 dark:group-hover:text-white",
  },
  {
    name: "LinkedIn",
    handle: "in/0xdevprabhu",
    href: "https://www.linkedin.com/in/0xdevprabhu",
    Icon: Linkedin,
    accentClass: "group-hover:text-[#0A66C2]",
  },
  {
    name: "WhatsApp",
    handle: "Quick Chat",
    href: "https://wa.me/919344095995",
    Icon: WhatsAppIcon,
    accentClass: "group-hover:text-[#25D366]",
  },
  {
    name: "Instagram",
    handle: "@in__prabhu",
    href: "https://www.instagram.com/in__prabhu/?hl=en",
    Icon: Instagram,
    accentClass: "group-hover:text-pink-500",
  },
  {
    name: "YouTube",
    handle: "@PrabhuP-s9l",
    href: "https://www.youtube.com/@PrabhuP-s9l",
    Icon: Youtube,
    accentClass: "group-hover:text-red-500",
  },
  {
    name: "Email",
    handle: "Direct Mail",
    href: "mailto:0xdevprabhu@gmail.com",
    Icon: Mail,
    accentClass: "group-hover:text-sky-500",
  },
];

const CURATED_TRIADS: Record<
  string,
  { light: [string, string, string]; dark: [string, string, string] }
> = {
  "ocean-blue": {
    light: ["#0284c7", "#4f46e5", "#0d9488"],
    dark: ["#38bdf8", "#818cf8", "#2dd4bf"],
  },
  "royal-purple": {
    light: ["#7e22ce", "#db2777", "#2563eb"],
    dark: ["#c084fc", "#f472b6", "#60a5fa"],
  },
  "emerald-green": {
    light: ["#059669", "#0284c7", "#d97706"],
    dark: ["#34d399", "#38bdf8", "#fbbf24"],
  },
  "sunset-orange": {
    light: ["#ea580c", "#e11d48", "#7c3aed"],
    dark: ["#fb923c", "#fb7185", "#a78bfa"],
  },
  "rose-pink": {
    light: ["#e11d48", "#7e22ce", "#ea580c"],
    dark: ["#fb7185", "#c084fc", "#fb923c"],
  },
  midnight: {
    light: ["#4f46e5", "#0284c7", "#c026d3"],
    dark: ["#818cf8", "#38bdf8", "#e879f9"],
  },
  monochrome: {
    light: ["#334155", "#0284c7", "#059669"],
    dark: ["#cbd5e1", "#38bdf8", "#34d399"],
  },
  "cyber-teal": {
    light: ["#0d9488", "#2563eb", "#7c3aed"],
    dark: ["#2dd4bf", "#60a5fa", "#c084fc"],
  },
};

function hexToHue(hex: string): number | null {
  const clean = hex.replace("#", "").trim();
  if (!/^[0-9a-f]{6}$/i.test(clean)) return null;
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  if (d === 0) return 205;
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
  else if (max === g) h = ((b - r) / d + 2) * 60;
  else h = ((r - g) / d + 4) * 60;
  return Math.round(h);
}

function getWordmarkTriad(
  themeId: string,
  primaryHex: string,
  isDarkMode: boolean
): [string, string, string] {
  const preset = CURATED_TRIADS[themeId];
  if (preset) {
    return isDarkMode ? preset.dark : preset.light;
  }

  const baseHue = hexToHue(primaryHex) ?? 205;
  const lum = isDarkMode ? 64 : 43;
  const sat = isDarkMode ? 88 : 82;
  return [
    `hsl(${baseHue}, ${sat}%, ${lum}%)`,
    `hsl(${(baseHue + 46) % 360}, ${sat}%, ${lum}%)`,
    `hsl(${(baseHue + 185) % 360}, ${sat}%, ${lum}%)`,
  ];
}

function BackToTopRingButton({
  primaryColor,
  accentColor,
  onClick,
}: {
  primaryColor: string;
  accentColor: string;
  onClick: () => void;
}) {
  const radius = 15;
  const circumference = 2 * Math.PI * radius;
  const circleRef = useRef<SVGCircleElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const lastPctRef = useRef<number>(-1);

  useEffect(() => {
    const unsub = subscribeScrollMetrics(({ progress }) => {
      const clamped = Math.min(100, Math.max(0, progress));
      if (circleRef.current) {
        const dashOffset = circumference - (clamped / 100) * circumference;
        circleRef.current.style.strokeDashoffset = `${dashOffset}`;
      }
      const rounded = Math.round(clamped);
      if (textRef.current && rounded !== lastPctRef.current) {
        lastPctRef.current = rounded;
        textRef.current.textContent = `${rounded}% explored`;
      }
    });
    return unsub;
  }, [circumference]);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Scroll back to top"
      className="group w-fit sm:w-auto inline-flex items-center justify-center gap-3 pl-2.5 pr-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200/85 dark:border-slate-700/80 shadow-[0_12px_30px_-8px_rgba(15,23,42,0.16)] hover:-translate-y-0.5 active:scale-[0.98] transition-transform duration-200"
    >
      <span className="relative w-9 h-9 flex items-center justify-center shrink-0">
        <svg className="w-9 h-9 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
          <circle
            cx="18"
            cy="18"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className="text-slate-200 dark:text-slate-700"
          />
          <circle
            ref={circleRef}
            cx="18"
            cy="18"
            r={radius}
            fill="none"
            stroke={primaryColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
          />
        </svg>
        <span
          className="absolute inset-1.5 rounded-full flex items-center justify-center text-white transition-transform duration-200 group-hover:-translate-y-0.5"
          style={{
            background: `linear-gradient(135deg, ${accentColor}, ${primaryColor})`,
          }}
        >
          <ArrowUp className="w-3.5 h-3.5" />
        </span>
      </span>

      <span className="flex flex-col items-start text-left leading-tight">
        <span className="text-xs font-bold text-slate-900 dark:text-white">
          Back to Top
        </span>
        <span
          ref={textRef}
          className="text-[10px] font-mono text-slate-500 dark:text-slate-400"
        >
          0% explored
        </span>
      </span>
    </button>
  );
}

interface FooterProps {
  onOpenPhotoPreview?: () => void;
}

export function Footer({ onOpenPhotoPreview }: FooterProps = {}) {
  const { currentColorTheme, isDarkMode } = useTheme();
  const currentYear = new Date().getFullYear();

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [istStatus, setIstStatus] = useState<{
    time: string;
    isAwake: boolean;
  }>({ time: "", isAwake: true });

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(now);

        const hour24Str = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          hour12: false,
        }).format(now);
        const hour24 = parseInt(hour24Str, 10);
        const isAwake = Number.isNaN(hour24) ? true : hour24 >= 8 && hour24 < 23;

        setIstStatus({ time: formatted, isAwake });
      } catch {
        setIstStatus({ time: "IST", isAwake: true });
      }
    };

    updateClock();
    const clockInterval = setInterval(updateClock, 30000);
    return () => clearInterval(clockInterval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    navigateToSection(href, false);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  const [c1, c2, c3] = getWordmarkTriad(
    currentColorTheme.id,
    currentColorTheme.primary,
    isDarkMode
  );

  return (
    <footer className="contain-section relative pt-14 pb-28 lg:pb-12 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80 dark:border-slate-800/80 bg-gradient-to-b from-white via-[#f8faff] to-[#eef2ff]/60 dark:from-slate-950 dark:via-slate-950 dark:to-[#030712] text-slate-600 dark:text-slate-400 w-full max-w-full overflow-hidden">
      {/* Subtle Top Ambient Glow (Bottom area kept spotless for Kinetic Wordmark) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-24 left-1/4 w-[420px] h-[240px] rounded-full opacity-15 dark:opacity-20"
          style={{
            background: `radial-gradient(circle, ${currentColorTheme.accent} 0%, transparent 70%)`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-10">
        {/* Top Studio CTA Banner */}
        <div className="relative overflow-hidden rounded-[2rem] bg-white/95 dark:bg-slate-900/95 border border-slate-200/70 dark:border-slate-800 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.1)] p-6 sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-15"
            style={{
              background: `radial-gradient(circle, ${currentColorTheme.primary} 0%, transparent 70%)`,
            }}
          />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>Open for Freelance Projects &amp; Full-Stack Roles</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                Have a project in mind?{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: `linear-gradient(110deg, ${currentColorTheme.primary}, ${currentColorTheme.accent})`,
                  }}
                >
                  Let&apos;s build it together.
                </span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Custom business websites, scalable LAMP &amp; Next.js SaaS platforms, and
                AI-driven web applications from Sivakasi to anywhere worldwide.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, "#contact")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                style={{
                  background: `linear-gradient(135deg, ${currentColorTheme.accent}, ${currentColorTheme.primary}, ${currentColorTheme.dark})`,
                  boxShadow: `0 12px 24px -6px ${currentColorTheme.glow}`,
                }}
              >
                <span>Start a Conversation</span>
                <Send className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-slate-100/90 dark:bg-slate-800/90 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 border border-slate-200/80 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">
                      Email Copied!
                    </span>
                  </>
                ) : (
                  <>
                    <Copy
                      className="w-4 h-4"
                      style={{ color: currentColorTheme.primary }}
                    />
                    <span>{profileData.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Middle Bento Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          {/* Identity & Live Sivakasi Local Time Status */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              {/* Real Profile Avatar instead of generic 'P' box */}
              <div className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenPhotoPreview?.()}
                  aria-label={`View ${profileData.name} full-size portrait`}
                  title="Tap to view portrait"
                  className="block w-12 h-12 rounded-2xl p-[2px] shadow-md cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  style={{
                    background: `linear-gradient(135deg, ${currentColorTheme.accent}, ${currentColorTheme.primary})`,
                  }}
                >
                  <div className="relative w-full h-full rounded-[14px] overflow-hidden bg-white dark:bg-slate-900">
                    <Image
                      src={profileData.avatar}
                      alt={profileData.name}
                      fill
                      sizes="48px"
                      className="object-cover object-top"
                    />
                    <span aria-hidden="true" className="shine-sweep-soft pointer-events-none" />
                  </div>
                </button>
                <span
                  className={`absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-slate-950 ${
                    istStatus.isAwake ? "bg-emerald-500" : "bg-amber-400"
                  }`}
                  title={istStatus.isAwake ? "Available in IST" : "Sleeping in IST"}
                />
              </div>

              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                    Prabhu P.
                  </span>
                  <span
                    className="font-mono text-xs px-2 py-0.5 rounded-full font-semibold"
                    style={{
                      backgroundColor: `${currentColorTheme.primary}15`,
                      color: currentColorTheme.primary,
                    }}
                  >
                    @0xdevprabhu
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Full Stack Developer @ {profileData.company}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-md">
              Certified LAMP Stack Specialist &amp; Freelance Web Architect crafting secure,
              fast, modern digital experiences engineered for real-world scale.
            </p>

            {/* Location + Live IST Available/Sleeping Indicator */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 shadow-sm">
                <MapPin className="w-3.5 h-3.5" style={{ color: currentColorTheme.primary }} />
                <span>Sivakasi, TN, India</span>
              </span>

              {istStatus.time && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 shadow-sm">
                  {istStatus.isAwake ? (
                    <>
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                      </span>
                      <Clock className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{istStatus.time} IST</span>
                      <span className="text-emerald-600 dark:text-emerald-400">
                        &bull; Available
                      </span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-amber-500" />
                      <span>{istStatus.time} IST</span>
                      <span className="text-amber-600 dark:text-amber-400">
                        &bull; Sleeping
                      </span>
                    </>
                  )}
                </span>
              )}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-1.5">
              <Sparkles
                className="w-3.5 h-3.5"
                style={{ color: currentColorTheme.primary }}
              />
              <span>Navigate</span>
            </h4>

            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Connect Everywhere
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 gap-2.5">
              {SOCIAL_TILES.map(({ name, handle, href, Icon, accentClass }) => (
                <a
                  key={name}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  aria-label={name}
                  className="group flex items-center gap-2.5 p-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 min-w-0"
                >
                  <span className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 transition-colors">
                    <Icon
                      className={`w-4 h-4 text-slate-600 dark:text-slate-300 transition-colors ${accentClass}`}
                    />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                      {name}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                      {handle}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Architectural Bar + Progress Back-to-Top Capsule */}
        <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1 text-xs text-slate-500 dark:text-slate-400">
            <p className="font-medium text-slate-700 dark:text-slate-300">
              &copy; {currentYear} Prabhu P. All rights reserved.
            </p>
            <p>
              Crafted with Next.js, TypeScript &amp; Tailwind CSS in Sivakasi, India.
            </p>
          </div>

          <BackToTopRingButton
            primaryColor={currentColorTheme.primary}
            accentColor={currentColorTheme.accent}
            onClick={scrollToTop}
          />
        </div>

        {/* Oversized Studio Kinetic Wordmark (3-Color Theme-Synced Outline Trace + Micro Dot Grid) */}
        <div
          className="relative py-4 sm:py-6 select-none pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          {/* Subtle Architectural Micro Dot-Grid (Zero hard box edges) */}
          <div
            className={`${wordmarkStyles.blueprintBackdrop} absolute inset-0`}
            style={
              {
                "--dot-color": isDarkMode
                  ? "rgba(248, 250, 252, 0.22)"
                  : "rgba(15, 23, 42, 0.16)",
              } as React.CSSProperties
            }
          />

          <svg
            viewBox="0 0 1200 155"
            className="relative z-10 w-full h-auto max-w-6xl mx-auto overflow-visible"
          >
            <defs>
              <linearGradient id="wordmarkFillA" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={c1} stopOpacity={isDarkMode ? 0.56 : 0.52} />
                <stop offset="100%" stopColor={c1} stopOpacity={isDarkMode ? 0.28 : 0.25} />
              </linearGradient>
              <linearGradient id="wordmarkFillB" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={c2} stopOpacity={isDarkMode ? 0.56 : 0.52} />
                <stop offset="100%" stopColor={c2} stopOpacity={isDarkMode ? 0.28 : 0.25} />
              </linearGradient>
              <linearGradient id="wordmarkFillC" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={c3} stopOpacity={isDarkMode ? 0.56 : 0.52} />
                <stop offset="100%" stopColor={c3} stopOpacity={isDarkMode ? 0.28 : 0.25} />
              </linearGradient>
            </defs>

            {/* Layer 1: Bold Gradient Interior + Crisp 3-Color Base Outlines */}
            <text
              x="50%"
              y="55%"
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="116"
              fontWeight="900"
              letterSpacing="14"
              fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
              strokeWidth="1.9"
            >
              <tspan
                fill="url(#wordmarkFillA)"
                stroke={c1}
                strokeOpacity={isDarkMode ? 0.72 : 0.65}
              >
                0X
              </tspan>
              <tspan
                fill="url(#wordmarkFillB)"
                stroke={c2}
                strokeOpacity={isDarkMode ? 0.72 : 0.65}
              >
                DEV
              </tspan>
              <tspan
                fill="url(#wordmarkFillC)"
                stroke={c3}
                strokeOpacity={isDarkMode ? 0.72 : 0.65}
              >
                PRABHU
              </tspan>
            </text>

            {/* Layer 2: Soft Neon Halo Tracing Each Segment */}
            <text
              x="50%"
              y="55%"
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="116"
              fontWeight="900"
              letterSpacing="14"
              fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
              fill="none"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={isDarkMode ? 0.45 : 0.36}
              className={wordmarkStyles.traceBeamA}
            >
              <tspan stroke={c1}>0X</tspan>
              <tspan stroke={c2}>DEV</tspan>
              <tspan stroke={c3}>PRABHU</tspan>
            </text>

            {/* Layer 3: Sharp Luminous Running Laser Beams */}
            <text
              x="50%"
              y="55%"
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="116"
              fontWeight="900"
              letterSpacing="14"
              fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
              fill="none"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={wordmarkStyles.traceBeamA}
            >
              <tspan stroke={c1}>0X</tspan>
              <tspan stroke={c2}>DEV</tspan>
              <tspan stroke={c3}>PRABHU</tspan>
            </text>
          </svg>
        </div>
      </div>
    </footer>
  );
}
