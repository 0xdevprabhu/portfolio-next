"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { PortfolioImage } from "../ui/PortfolioImage";
import { navigateToSection } from "@/lib/scrollSpy";
import { Mobile3DTechCarousel } from "./Mobile3DTechCarousel";
import {
  AvailabilityRadarDot,
  HeroConnectedHudStage,
  HeroLiveWaveform,
  HeroPersonaBackdrop,
  HeroScrollIndicator,
  HeroSignatureUnderline,
  PersonaMiniScene,
} from "../ui/HeroLottieSvgs";
import styles from "./HeroStage.module.css";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Cpu,
  Download,
  Eye,
  FolderKanban,
  Github,
  Layers,
  Linkedin,
  MapPin,
  Server,
  Sparkles,
  Star,
  Trophy,
  Zap,
} from "lucide-react";
import { profileData } from "@/data/profile";
import { projectsData } from "@/data/projects";
import { useTheme } from "../theme/ThemeProvider";

interface HeroSectionProps {
  onOpenResumePreview: () => void;
  onOpenPhotoPreview?: () => void;
  onOpenChatbot?: () => void;
}

interface TechPreviewItem {
  name: string;
  iconSrc?: string;
  monoBadge?: string;
}

type PersonaId = "fullstack" | "lamp" | "ai";

interface RolePersona {
  id: PersonaId;
  chipLabel: string;
  mobileChipLabel: string;
  hudTag: string;
  rolePrefix: string;
  roleAccent: string;
  mantra: string;
  summary: string;
  highlightKpiIdx: number;
  stack: TechPreviewItem[];
  Icon: React.ComponentType<{ className?: string }>;
}

const ROLE_PERSONAS: RolePersona[] = [
  {
    id: "fullstack",
    chipLabel: "Full Stack",
    mobileChipLabel: "Full Stack",
    hudTag: "MODE // FULLSTACK",
    rolePrefix: "Full Stack ",
    roleAccent: "Developer",
    mantra: "Build. Innovate. Grow.",
    summary:
      "Crafting fast Next.js interfaces, commercial e-commerce stores, and scalable end-to-end web products from Sivakasi to anywhere.",
    highlightKpiIdx: 0,
    Icon: Layers,
    stack: [
      { name: "React.js", iconSrc: "/assets/images/react.svg" },
      { name: "Next.js", iconSrc: "/assets/images/nextjs.svg" },
      { name: "TypeScript", iconSrc: "/assets/images/typescript.svg" },
      { name: "Tailwind CSS", iconSrc: "/assets/images/tailwindcss.svg" },
      { name: "MySQL", iconSrc: "/assets/images/mysql.svg" },
    ],
  },
  {
    id: "lamp",
    chipLabel: "LAMP Architect",
    mobileChipLabel: "LAMP",
    hudTag: "MODE // LAMP_CORE",
    rolePrefix: "LAMP Stack ",
    roleAccent: "Architect",
    mantra: "Query. Harden. Scale.",
    summary:
      "Engineering secure PHP 8, Laravel & normalized MySQL enterprise portals, B2B wholesale catalogs, and hardened Linux backends.",
    highlightKpiIdx: 1,
    Icon: Server,
    stack: [
      { name: "PHP 8", iconSrc: "/assets/images/php.svg" },
      { name: "Laravel", iconSrc: "/assets/images/laravel.webp" },
      { name: "MySQL", iconSrc: "/assets/images/mysql.svg" },
      { name: "Apache", iconSrc: "/assets/images/apache.svg" },
      { name: "Linux", iconSrc: "/assets/images/linux.webp" },
    ],
  },
  {
    id: "ai",
    chipLabel: "AI Builder",
    mobileChipLabel: "AI Builder",
    hudTag: "MODE // AI_LAB",
    rolePrefix: "AI Integration ",
    roleAccent: "Engineer",
    mantra: "Prompt. Pipe. Automate.",
    summary:
      "Shipping Gemini AI assistants, Stockfish tactical engines, and automated GitHub Actions pipelines integrated into modern SaaS apps.",
    highlightKpiIdx: 2,
    Icon: Cpu,
    stack: [
      { name: "Gemini AI", iconSrc: "/assets/images/gemini.svg" },
      { name: "Claude AI", iconSrc: "/assets/images/claude-ai.svg" },
      { name: "Python", iconSrc: "/assets/images/python.svg" },
      { name: "FastAPI", iconSrc: "/assets/images/fastapi.svg" },
      { name: "Next.js", iconSrc: "/assets/images/nextjs.svg" },
    ],
  },
];

const MOBILE_MARQUEE_STACK: TechPreviewItem[] = [
  { name: "React.js", iconSrc: "/assets/images/react.svg" },
  { name: "Next.js", iconSrc: "/assets/images/nextjs.svg" },
  { name: "TypeScript", iconSrc: "/assets/images/typescript.svg" },
  { name: "Tailwind CSS", iconSrc: "/assets/images/tailwindcss.svg" },
  { name: "Laravel", iconSrc: "/assets/images/laravel.webp" },
  { name: "PHP", iconSrc: "/assets/images/php.svg" },
  { name: "MySQL", iconSrc: "/assets/images/mysql.svg" },
  { name: "Python", iconSrc: "/assets/images/python.svg" },
  { name: "Gemini AI", iconSrc: "/assets/images/gemini.svg" },
  { name: "Linux", iconSrc: "/assets/images/linux.webp" },
];

const KPI_META = [
  {
    Icon: FolderKanban,
    tintFrom: "#6366f1",
    tintTo: "#4f46e5",
    href: "#projects",
    actionLabel: "View Projects",
  },
  {
    Icon: Trophy,
    tintFrom: "#8b5cf6",
    tintTo: "#7c3aed",
    href: "#certifications",
    actionLabel: "Inspect Vault",
  },
  {
    Icon: Star,
    tintFrom: "#3b82f6",
    tintTo: "#2563eb",
    href: "#skills",
    actionLabel: "See Skills & GitHub",
  },
  {
    Icon: Zap,
    tintFrom: "#0ea5e9",
    tintTo: "#0284c7",
    href: "#experience",
    actionLabel: "Explore Journey",
  },
];

export function HeroSection({
  onOpenResumePreview,
  onOpenPhotoPreview,
  onOpenChatbot,
}: HeroSectionProps) {
  const { currentColorTheme, isFastTrack, isDarkMode } = useTheme();
  const [activePersonaId, setActivePersonaId] = useState<PersonaId>("fullstack");
  const [istTime, setIstTime] = useState<string>("");
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const activePersona =
    ROLE_PERSONAS.find((p) => p.id === activePersonaId) ?? ROLE_PERSONAS[0];

  const nameEndStop = isDarkMode ? "#f8fafc" : "#0f172a";
  const shippedCount = projectsData.length;

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--bx", `${xPct.toFixed(1)}%`);
    el.style.setProperty("--by", `${yPct.toFixed(1)}%`);
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1 to 1

    el.style.setProperty("--mx", nx.toFixed(3));
    el.style.setProperty("--my", ny.toFixed(3));
    el.style.setProperty("--ry", `${(nx * 6.5).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-ny * 5.5).toFixed(2)}deg`);
  };

  const handleStageMouseLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--mx", "0");
    el.style.setProperty("--my", "0");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  const handleSectionLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    navigateToSection(href, true);
  };

  return (
    <section
      ref={heroRef}
      id="home"
      onMouseMove={handleHeroMouseMove}
      style={
        {
          "--hero-primary": currentColorTheme.primary,
          "--hero-accent": currentColorTheme.accent,
        } as React.CSSProperties
      }
      className={`${styles.heroRoot} contain-section relative w-full max-w-full overflow-x-clip pt-20 pb-8 lg:pt-6 lg:pb-12 bg-gradient-to-b from-white via-[#f8faff] to-[#f8faff] dark:from-slate-950 dark:via-slate-950 dark:to-slate-950`}
    >
      {/* Persona-Reactive SVG Backdrop + Zero-CPU Cursor Spotlight */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white to-transparent dark:from-[#030712] z-[2]" />

        <div
          className="absolute -top-28 -left-24 w-[440px] h-[440px] sm:w-[640px] sm:h-[640px] rounded-full opacity-20 dark:opacity-28 transition-colors duration-500"
          style={{
            background: `radial-gradient(circle, ${currentColorTheme.accent} 0%, transparent 68%)`,
          }}
        />
        <div
          className="absolute top-[8%] -right-24 w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] rounded-full opacity-18 dark:opacity-25 transition-colors duration-500"
          style={{
            background: `radial-gradient(circle, ${currentColorTheme.primary} 0%, transparent 68%)`,
          }}
        />

        {/* Reactive Blueprint Grid / PCB Circuit / Neural Constellation SVG */}
        <HeroPersonaBackdrop
          personaId={activePersona.id}
          primaryColor={currentColorTheme.primary}
          accentColor={currentColorTheme.accent}
        />

        {/* Delicate Bottom Wave */}
        <svg
          className="absolute bottom-0 left-0 w-full h-20 sm:h-32 lg:h-40 opacity-50 dark:opacity-20"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="heroWaveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={currentColorTheme.accent} stopOpacity="0.14" />
              <stop offset="55%" stopColor={currentColorTheme.primary} stopOpacity="0.1" />
              <stop offset="100%" stopColor={currentColorTheme.accent} stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path
            fill="url(#heroWaveGradient)"
            d="M0,130 C320,185 680,45 1080,105 C1260,132 1365,112 1440,85 L1440,200 L0,200 Z"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        {isFastTrack && (
          <div className="mb-4 lg:mb-6 w-full max-w-2xl mx-auto lg:mx-0 flex items-center gap-2.5 px-4 py-2 rounded-full bg-amber-50/95 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/60 text-amber-800 dark:text-amber-200 text-xs sm:text-sm font-medium shadow-sm">
            <Zap className="w-4 h-4 text-amber-500 flex-shrink-0" />
            <span>
              <strong className="font-semibold">Fast-Track Recruiter View:</strong> Verified projects, live stats &amp; resume prioritized above the fold.
            </span>
          </div>
        )}

        {/* ================= MOBILE-FIRST OPEN EDITORIAL HERO (< lg) ================= */}
        <div className="lg:hidden space-y-5 pt-1">
          {/* Open Identity Row (no heavy outer box) */}
          <div className="flex items-center gap-4">
            {/* Avatar with Spinning Dashed SVG Orbit Ring */}
            <div className="relative shrink-0 w-[82px] h-[82px] sm:w-[92px] sm:h-[92px] flex items-center justify-center">
              <svg
                className={`${styles.mobileAvatarRing} absolute inset-0 w-full h-full pointer-events-none`}
                viewBox="0 0 92 92"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="mobileRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={currentColorTheme.accent} />
                    <stop offset="100%" stopColor={currentColorTheme.primary} stopOpacity="0.25" />
                  </linearGradient>
                </defs>
                <circle
                  cx="46"
                  cy="46"
                  r="43"
                  stroke="url(#mobileRingGrad)"
                  strokeWidth="2"
                  strokeDasharray="18 8 42 8"
                  strokeLinecap="round"
                />
              </svg>

              <button
                type="button"
                onClick={() => onOpenPhotoPreview?.()}
                aria-label={`View ${profileData.name} full-size portrait`}
                title="Tap to view portrait"
                className="block group relative w-[68px] h-[68px] sm:w-[76px] sm:h-[76px] rounded-full p-0.5 bg-white dark:bg-slate-900 shadow-lg ring-1 ring-slate-200/80 dark:ring-slate-700 cursor-pointer transition-transform duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <PortfolioImage
                    src={profileData.avatar}
                    alt={`${profileData.name} - Full Stack Developer`}
                    fill
                    priority
                    sizes="80px"
                    className="object-cover object-top scale-105 transition-transform duration-300 group-hover:scale-110"
                  />
                  <span aria-hidden="true" className="shine-sweep-soft pointer-events-none" />
                </div>
              </button>

              <span className="absolute bottom-1 right-1 flex h-3.5 w-3.5 pointer-events-none">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white dark:border-slate-950" />
              </span>
            </div>

            <div className="min-w-0 flex-1 space-y-1">
              <div className="inline-flex items-center gap-1.5 pl-1 pr-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10.5px] font-bold text-emerald-700 dark:text-emerald-300">
                <AvailabilityRadarDot size={14} />
                <span>Open to Work</span>
                <Activity className="w-3 h-3" />
              </div>

              <h1 className="text-[1.75rem] sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.08]">
                <span className="block text-sm sm:text-base font-bold text-slate-500 dark:text-slate-400">
                  Hello, I&apos;m
                </span>
                <span className="relative inline-block pb-1.5">
                  <span
                    className="bg-clip-text text-transparent"
                    style={{
                      backgroundImage: `linear-gradient(100deg, ${currentColorTheme.accent} 0%, ${currentColorTheme.primary} 55%, ${nameEndStop} 100%)`,
                    }}
                  >
                    Prabhu P.
                  </span>
                </span>
              </h1>

              <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                @0xdevprabhu &bull; {profileData.company}
              </p>
            </div>
          </div>

          {/* 1-Tap Role Chips (Mobile) */}
          <div
            role="tablist"
            aria-label="Select Role Focus"
            className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-white/85 dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800 shadow-sm"
          >
            {ROLE_PERSONAS.map((persona) => {
              const isSelected = activePersonaId === persona.id;
              const Icon = persona.Icon;
              return (
                <button
                  key={persona.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePersonaId(persona.id)}
                  className={`relative z-10 flex items-center justify-center gap-1 py-2 px-2 rounded-xl text-[11px] font-bold transition-colors ${
                    isSelected
                      ? "text-white"
                      : "text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="hero-mobile-role-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl -z-10 shadow-sm"
                      style={{ backgroundColor: currentColorTheme.primary }}
                    />
                  )}
                  <Icon className="w-3 h-3 shrink-0" />
                  <span className="truncate">{persona.mobileChipLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Role Headline + Concise Pitch + Morphing Mini SVG Scene */}
          <div className="flex items-center gap-3 px-0.5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`mobile-pitch-${activePersona.id}`}
                initial={{ opacity: 0, y: 6, clipPath: "inset(0 0 100% 0)" }}
                animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                exit={{ opacity: 0, y: -4, clipPath: "inset(100% 0 0 0)" }}
                transition={{ duration: 0.2 }}
                className="min-w-0 flex-1 space-y-1"
              >
                <p className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                  {activePersona.rolePrefix}
                  <span style={{ color: currentColorTheme.primary }}>
                    {activePersona.roleAccent}
                  </span>
                </p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activePersona.summary}
                </p>
              </motion.div>
            </AnimatePresence>
            <PersonaMiniScene
              personaId={activePersona.id}
              primaryColor={currentColorTheme.primary}
              accentColor={currentColorTheme.accent}
              compact
            />
          </div>

          {/* Primary Border-Beam CTA + CV Split + Socials */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              className={`${styles.ctaBeamContainer} flex-1 min-w-[144px] shadow-md`}
              style={{ boxShadow: `0 10px 24px -8px ${currentColorTheme.glow}` }}
            >
              <span className={styles.ctaBeamSpinner} aria-hidden="true" />
              <a
                href="#projects"
                onClick={(e) => handleSectionLink(e, "#projects")}
                className="relative z-10 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-xs sm:text-sm font-bold text-white active:scale-[0.98] transition-transform"
                style={{
                  background: `linear-gradient(135deg, ${currentColorTheme.accent}, ${currentColorTheme.primary}, ${currentColorTheme.dark})`,
                }}
              >
                <span>View Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div
              className="inline-flex items-center rounded-full bg-white/95 dark:bg-slate-900/95 border-[1.5px] overflow-hidden shadow-sm"
              style={{ borderColor: `${currentColorTheme.primary}85` }}
            >
              <a
                href={profileData.resumePath}
                download="Prabhu_P_FullStack_Resume.pdf"
                className="inline-flex items-center gap-1.5 pl-3.5 pr-2.5 py-2.5 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100"
              >
                <Download
                  className="w-3.5 h-3.5"
                  style={{ color: currentColorTheme.primary }}
                />
                <span>CV</span>
              </a>
              <span className="w-px h-4 bg-slate-200 dark:bg-slate-700" />
              <button
                type="button"
                onClick={onOpenResumePreview}
                aria-label="Preview Resume"
                className="pl-2 pr-3 py-2.5 text-slate-500 dark:text-slate-300"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              {[
                {
                  social: profileData.socials.find((s) => s.icon === "linkedin"),
                  Icon: Linkedin,
                  colorClass: "text-[#0A66C2]",
                  label: "LinkedIn Profile",
                },
                {
                  social: profileData.socials.find((s) => s.icon === "github"),
                  Icon: Github,
                  colorClass: "text-slate-800 dark:text-slate-100",
                  label: "GitHub Profile",
                },
              ]
                .filter((item) => item.social?.url)
                .map(({ social, Icon, colorClass, label }) => (
                  <a
                    key={label}
                    href={social!.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`w-10 h-10 rounded-full bg-white/95 dark:bg-slate-900/95 border border-slate-200/80 dark:border-slate-800 flex items-center justify-center shadow-sm ${colorClass}`}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
            </div>
          </div>

          {/* Mobile Proof Pulse Strip */}
          <div className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-2xl bg-white/80 dark:bg-slate-900/75 border border-slate-200/75 dark:border-slate-800/80 text-[11px]">
            <div className="flex items-center gap-2 min-w-0 font-mono text-slate-600 dark:text-slate-300 truncate">
              <HeroLiveWaveform color={currentColorTheme.primary} />
              <span className="truncate">
                {istTime ? `${istTime} IST` : "Sivakasi"} &bull; {shippedCount} Builds
              </span>
            </div>
            {onOpenChatbot && (
              <button
                type="button"
                onClick={onOpenChatbot}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-bold text-white shrink-0 active:scale-95 transition-transform"
                style={{ backgroundColor: currentColorTheme.primary }}
              >
                <Bot className="w-3 h-3" />
                <span>Ask AI</span>
              </button>
            )}
          </div>

          {/* Mobile 3D Orbital Coverflow Tech Stack Carousel */}
          <Mobile3DTechCarousel
            items={MOBILE_MARQUEE_STACK}
            accentColor={currentColorTheme.accent}
            primaryColor={currentColorTheme.primary}
          />
        </div>

        {/* ================= DESKTOP SPLIT STAGE (lg+) ================= */}
        <div className="hidden lg:grid grid-cols-12 gap-8 xl:gap-12 items-center">
          {/* LEFT COLUMN */}
          <div className="col-span-6 xl:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 pl-2.5 pr-3.5 py-1.5 rounded-full bg-emerald-50/95 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800/50 shadow-sm">
              <AvailabilityRadarDot size={16} />
              <span className="text-[13px] font-semibold text-emerald-700 dark:text-emerald-300 tracking-tight">
                Available for Opportunities
              </span>
              <Activity className="w-3.5 h-3.5 text-emerald-500" />
            </div>

            <h1 className="mt-4 tracking-tight">
              <span className="block text-[2.45rem] font-extrabold text-slate-900 dark:text-white leading-tight">
                Hello, I am
              </span>
              <span className="relative inline-block mt-0.5 pb-3.5">
                <span
                  className="text-6xl xl:text-[4.65rem] font-black leading-[1.03] bg-clip-text text-transparent"
                  style={{
                    backgroundImage: `linear-gradient(100deg, ${currentColorTheme.accent} 0%, ${currentColorTheme.primary} 48%, ${nameEndStop} 90%)`,
                  }}
                >
                  Prabhu P.
                </span>

                <HeroSignatureUnderline
                  primaryColor={currentColorTheme.primary}
                  accentColor={currentColorTheme.accent}
                />
              </span>
              <span className="sr-only"> — Full Stack &amp; LAMP Stack Developer</span>
            </h1>

            {/* Interactive Role Switcher Pills */}
            <div className="mt-3 space-y-2.5 w-full max-w-xl">
              <div
                role="tablist"
                aria-label="Interactive Role Switcher"
                className="inline-flex items-center p-1 rounded-full bg-white/95 dark:bg-slate-900/90 border border-slate-200/85 dark:border-slate-800 shadow-sm"
              >
                {ROLE_PERSONAS.map((persona) => {
                  const isSelected = activePersonaId === persona.id;
                  const Icon = persona.Icon;
                  return (
                    <button
                      key={persona.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActivePersonaId(persona.id)}
                      className={`relative z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                        isSelected
                          ? "text-white"
                          : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="hero-desktop-role-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full -z-10 shadow-sm"
                          style={{ backgroundColor: currentColorTheme.primary }}
                        />
                      )}
                      <Icon className="w-3.5 h-3.5" />
                      <span>{persona.chipLabel}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`desktop-role-${activePersona.id}`}
                  initial={{ opacity: 0, y: 8, clipPath: "inset(0 0 100% 0)" }}
                  animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                  exit={{ opacity: 0, y: -5, clipPath: "inset(100% 0 0 0)" }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-2"
                >
                  <p className="text-[1.72rem] font-extrabold tracking-tight leading-snug">
                    <span className="text-slate-900 dark:text-white">
                      {activePersona.rolePrefix}
                    </span>
                    <span style={{ color: currentColorTheme.primary }}>
                      {activePersona.roleAccent}
                    </span>
                  </p>

                  <p className="text-[15.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {activePersona.summary}{" "}
                    <a
                      href="https://www.noxlay.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-slate-900 dark:text-white hover:underline underline-offset-4 decoration-2"
                      style={{ textDecorationColor: currentColorTheme.primary }}
                    >
                      @{profileData.company}
                    </a>
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Primary Border-Beam CTA + CV Split + Socials */}
            <div className="mt-7 flex flex-wrap items-center justify-start gap-3">
              <div
                className={`${styles.ctaBeamContainer} transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]`}
                style={{ boxShadow: `0 14px 30px -8px ${currentColorTheme.glow}` }}
              >
                <span className={styles.ctaBeamSpinner} aria-hidden="true" />
                <a
                  href="#projects"
                  onClick={(e) => handleSectionLink(e, "#projects")}
                  className="relative z-10 overflow-hidden group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-[15px] font-bold text-white"
                  style={{
                    background: `linear-gradient(135deg, ${currentColorTheme.accent}, ${currentColorTheme.primary}, ${currentColorTheme.dark})`,
                  }}
                >
                  <span aria-hidden="true" className="shine-sweep pointer-events-none" />
                  <span className="relative z-10">View My Projects</span>
                  <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>

              <div
                className="inline-flex items-center rounded-full bg-white/95 dark:bg-slate-900/95 border-[1.75px] shadow-sm transition-transform duration-200 hover:-translate-y-0.5 overflow-hidden"
                style={{ borderColor: `${currentColorTheme.primary}90` }}
              >
                <a
                  href={profileData.resumePath}
                  download="Prabhu_P_FullStack_Resume.pdf"
                  className="inline-flex items-center gap-2 pl-5 pr-3.5 py-3 text-[15px] font-bold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors"
                >
                  <Download
                    className="w-4 h-4"
                    style={{ color: currentColorTheme.primary }}
                  />
                  <span>Download CV</span>
                </a>
                <span className="w-px h-5 bg-slate-200 dark:bg-slate-700" />
                <button
                  type="button"
                  onClick={onOpenResumePreview}
                  aria-label="Preview Resume"
                  title="Preview Resume"
                  className="pl-3 pr-4 py-3 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2 pl-0.5">
                {[
                  {
                    social: profileData.socials.find((s) => s.icon === "linkedin"),
                    Icon: Linkedin,
                    colorClass: "text-[#0A66C2]",
                    label: "LinkedIn Profile",
                  },
                  {
                    social: profileData.socials.find((s) => s.icon === "github"),
                    Icon: Github,
                    colorClass: "text-slate-800 dark:text-slate-100",
                    label: "GitHub Profile",
                  },
                ]
                  .filter((item) => item.social?.url)
                  .map(({ social, Icon, colorClass, label }) => (
                    <a
                      key={label}
                      href={social!.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className={`w-11 h-11 rounded-full bg-white/95 dark:bg-slate-900/95 border border-slate-200/80 dark:border-slate-700/70 flex items-center justify-center ${colorClass} shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all`}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
              </div>
            </div>

            {/* Live Proof Pulse Telemetry Strip */}
            <div className="mt-6 inline-flex items-center flex-wrap gap-2 px-3 py-1.5 rounded-full bg-white/85 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/90 shadow-sm text-xs">
              <span className="inline-flex items-center gap-2 font-mono font-semibold text-slate-700 dark:text-slate-200 pl-1">
                <HeroLiveWaveform color={currentColorTheme.primary} />
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>Sivakasi{istTime ? ` • ${istTime} IST` : ""}</span>
              </span>
              <span className="w-px h-3.5 bg-slate-200 dark:bg-slate-700" />
              <span className="font-mono font-bold text-slate-600 dark:text-slate-300">
                {shippedCount} Shipped Builds
              </span>
              {onOpenChatbot && (
                <>
                  <span className="w-px h-3.5 bg-slate-200 dark:bg-slate-700" />
                  <button
                    type="button"
                    onClick={onOpenChatbot}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold text-white transition-transform hover:scale-105 active:scale-95"
                    style={{ backgroundColor: currentColorTheme.primary }}
                  >
                    <Bot className="w-3 h-3" />
                    <span>Ask AI Agent</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Connected Dual-Orbit HUD Core + Fiber-Optic Traces */}
          <div className="col-span-6 xl:col-span-5 flex justify-end">
            <div
              ref={stageRef}
              onMouseMove={handleStageMouseMove}
              onMouseLeave={handleStageMouseLeave}
              className={`${styles.parallaxStage} relative w-full max-w-[450px] aspect-square flex items-center justify-center`}
            >
              {/* Back Depth Layer: Breathing Organic Aura + Dual-Orbit HUD & Fiber-Optic SVG */}
              <div
                className={`${styles.parallaxBack} absolute inset-0 flex items-center justify-center pointer-events-none`}
              >
                <div
                  className={`${styles.organicAura} w-[76%] h-[76%]`}
                  style={{
                    background: `linear-gradient(145deg, ${currentColorTheme.accent}, ${currentColorTheme.primary})`,
                    borderRadius: "58% 42% 48% 52% / 44% 52% 48% 56%",
                  }}
                />

                <HeroConnectedHudStage
                  primaryColor={currentColorTheme.primary}
                  accentColor={currentColorTheme.accent}
                />
              </div>

              {/* Mid Depth Layer: Center Circular Portrait + Cursor Specular Rim */}
              <button
                type="button"
                onClick={() => onOpenPhotoPreview?.()}
                aria-label={`View ${profileData.name} full-size portrait`}
                title="Click to view full-size portrait"
                className={`${styles.parallaxMid} block text-left group cursor-pointer relative z-10 w-[16.25rem] h-[16.25rem] xl:w-[17.5rem] xl:h-[17.5rem] rounded-full p-[3px] shadow-[0_28px_60px_-14px_rgba(15,23,42,0.34)] focus:outline-none focus-visible:ring-4 focus-visible:ring-primary active:scale-[0.98] transition-transform duration-200`}
              >
                {/* Specular mouse-tracking ring border */}
                <span
                  aria-hidden="true"
                  className={`${styles.portraitSpecularRim} absolute inset-0 rounded-full pointer-events-none`}
                />
                <div className="relative w-full h-full rounded-full p-1 bg-white dark:bg-slate-900">
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <PortfolioImage
                      src={profileData.avatar}
                      alt={`${profileData.name} - Full Stack Developer`}
                      fill
                      priority
                      sizes="(max-width: 1280px) 260px, 280px"
                      className="object-cover object-top scale-[1.09] transition-transform duration-300 group-hover:scale-[1.12]"
                    />
                    <span aria-hidden="true" className="shine-sweep-soft pointer-events-none" />
                    <div
                      className="absolute inset-x-0 bottom-0 h-10 pointer-events-none"
                      style={{
                        background: isDarkMode
                          ? "linear-gradient(to top, rgba(15,23,42,0.55), transparent)"
                          : "linear-gradient(to top, rgba(255,255,255,0.42), transparent)",
                      }}
                    />
                  </div>
                </div>
              </button>

              {/* Front Depth Layer A: Top-Left Morphing Mantra Card */}
              <div
                className={`${styles.parallaxFrontA} absolute top-4 -left-2 z-20 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white border border-slate-700/80 shadow-[0_18px_36px_-10px_rgba(15,23,42,0.5)] px-4 py-2.5`}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="font-mono text-sm font-extrabold"
                    style={{ color: currentColorTheme.accent }}
                  >
                    &lt;/&gt;
                  </span>
                  <Sparkles className="w-3 h-3 text-amber-300 opacity-90" />
                </div>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={`mantra-${activePersona.id}`}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.16 }}
                    className="mt-0.5 text-xs font-medium italic text-slate-200 tracking-wide whitespace-nowrap"
                  >
                    {activePersona.mantra}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Front Depth Layer B: Right Morphing Tech Stack Card */}
              <div className={`${styles.parallaxFrontB} absolute -right-3 top-14 z-20`}>
                <div className="w-[146px] rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-slate-200/85 dark:border-slate-700/75 shadow-[0_20px_40px_-12px_rgba(15,23,42,0.2)] p-3.5">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.ul
                      key={`stack-${activePersona.id}`}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-2"
                    >
                      {activePersona.stack.map((tech) => (
                        <li
                          key={tech.name}
                          className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          {tech.iconSrc ? (
                            <span className="relative w-[18px] h-[18px] flex-shrink-0 flex items-center justify-center">
                              <Image
                                src={tech.iconSrc}
                                alt={tech.name}
                                width={18}
                                height={18}
                                priority
                                className="w-full h-full object-contain"
                              />
                            </span>
                          ) : (
                            <span className="w-[18px] h-[18px] rounded-full bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-black text-[9px] flex items-center justify-center flex-shrink-0">
                              {tech.monoBadge ?? "N"}
                            </span>
                          )}
                          <span className="truncate">{tech.name}</span>
                        </li>
                      ))}
                    </motion.ul>
                  </AnimatePresence>
                  <p className="mt-2 pt-1.5 border-t border-slate-100 dark:border-slate-800 text-[10px] font-mono italic text-slate-400 dark:text-slate-500">
                    ... and more!
                  </p>
                </div>
              </div>

              {/* Front Depth Layer C: Bottom-Right Morphing Persona SVG Mini-Scene */}
              <div className={`${styles.parallaxFrontC} absolute bottom-1 right-1 z-20`}>
                <PersonaMiniScene
                  personaId={activePersona.id}
                  primaryColor={currentColorTheme.primary}
                  accentColor={currentColorTheme.accent}
                />
              </div>

              {/* HUD Telemetry Corner Tag (Bottom-Left) */}
              <div className="hidden xl:flex absolute bottom-5 left-0 z-20 flex-col gap-0.5 px-3 py-1.5 rounded-xl bg-white/85 dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800 shadow-sm font-mono pointer-events-none">
                <span
                  className="text-[9.5px] font-extrabold tracking-widest uppercase"
                  style={{ color: currentColorTheme.primary }}
                >
                  {activePersona.hudTag}
                </span>
                <span className="text-[9px] text-slate-500 dark:text-slate-400 tracking-wide">
                  9.45°N 77.79°E // SIVAKASI
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= INTERACTIVE KPI DOCK (Click to Jump to Proof) ================= */}
        <div className="mt-6 sm:mt-8 lg:mt-10 w-full rounded-2xl sm:rounded-3xl bg-white/95 dark:bg-slate-900/95 border border-slate-200/70 dark:border-slate-800/80 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.1)] overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {profileData.stats.map((stat, idx) => {
              const meta = KPI_META[idx % KPI_META.length];
              const IconComponent = meta.Icon;
              const isPersonaMatched = activePersona.highlightKpiIdx === idx;

              const borderClasses = [
                idx % 2 === 0 ? "border-r border-slate-200/70 dark:border-slate-800/80" : "",
                idx < 2 ? "border-b lg:border-b-0 border-slate-200/70 dark:border-slate-800/80" : "",
                idx < 3 ? "lg:border-r lg:border-slate-200/70 dark:lg:border-slate-800/80" : "",
              ]
                .filter(Boolean)
                .join(" ");

              return (
                <a
                  key={stat.label}
                  href={meta.href}
                  onClick={(e) => handleSectionLink(e, meta.href)}
                  className={`group relative flex items-center gap-3 sm:gap-4 px-4 py-3.5 sm:px-6 sm:py-5 transition-all hover:bg-slate-50/90 dark:hover:bg-slate-800/50 ${borderClasses}`}
                  style={
                    isPersonaMatched
                      ? {
                          backgroundColor: `${currentColorTheme.primary}10`,
                        }
                      : undefined
                  }
                >
                  <div
                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md transition-all duration-200 group-hover:scale-105 ${
                      isPersonaMatched ? "ring-2 ring-offset-2 ring-offset-white dark:ring-offset-slate-900" : ""
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${
                        idx === 0 ? currentColorTheme.accent : meta.tintFrom
                      }, ${idx === 0 ? currentColorTheme.primary : meta.tintTo})`,
                      ...(isPersonaMatched
                        ? { boxShadow: `0 0 0 2px ${currentColorTheme.primary}` }
                        : {}),
                    }}
                  >
                    <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xl sm:text-2xl lg:text-[1.7rem] font-black tracking-tight text-slate-900 dark:text-white leading-none">
                        {stat.value}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                    </div>
                    <div className="text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 truncate">
                      {stat.label}
                    </div>
                    <div
                      className="hidden sm:block text-[10px] font-mono font-bold mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ color: currentColorTheme.primary }}
                    >
                      {meta.actionLabel} &rarr;
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Scroll-Down Animated SVG Indicator */}
        <HeroScrollIndicator primaryColor={currentColorTheme.primary} />
      </div>
    </section>
  );
}
