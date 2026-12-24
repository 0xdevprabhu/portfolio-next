"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { profileData } from "@/data/profile";
import { useTheme } from "../theme/ThemeProvider";
import { CommandPaletteModal } from "../ui/CommandPaletteModal";
import {
  navigateToSection,
  subscribeActiveSection,
  subscribeScrollMetrics,
  SectionId,
} from "@/lib/scrollSpy";
import {
  Home,
  User,
  Layers,
  Award,
  Briefcase,
  GraduationCap,
  Mail,
  Palette,
  Send,
  Command,
  Plus,
  Bot,
  FileText,
  Sun,
  Moon,
} from "lucide-react";

const navLinks = [
  { href: "#home", label: "Home", icon: Home },
  { href: "#about", label: "About", icon: User },
  { href: "#skills", label: "Skills", icon: Layers },
  { href: "#experience", label: "Experience", icon: GraduationCap },
  { href: "#projects", label: "Projects", icon: Briefcase },
  { href: "#certifications", label: "Certificates", icon: Award },
  { href: "#contact", label: "Contact", icon: Mail },
];

// 5 clean core thumb-zone items for Mobile Magnetic Island
const mobileCoreLinks = [
  { href: "#home", label: "Home", icon: Home },
  { href: "#about", label: "About", icon: User },
  { href: "#skills", label: "Skills", icon: Layers },
  { href: "#projects", label: "Work", icon: Briefcase },
  { href: "#contact", label: "Contact", icon: Mail },
];

const SECTION_DISPLAY_LABELS: Record<SectionId, string> = {
  home: "Overview",
  about: "About",
  skills: "Skills",
  experience: "Experience",
  projects: "Projects",
  certifications: "Credentials",
  contact: "Contact",
};

interface NavbarProps {
  onOpenResumePreview?: () => void;
  onOpenChatbot?: () => void;
  onOpenPhotoPreview?: () => void;
}

export function Navbar({ onOpenResumePreview, onOpenChatbot, onOpenPhotoPreview }: NavbarProps = {}) {
  const {
    currentColorTheme,
    isDarkMode,
    toggleDarkMode,
    setIsThemeCustomizerOpen,
  } = useTheme();

  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isFanOpen, setIsFanOpen] = useState(false);
  const [shortcutLabel, setShortcutLabel] = useState("Ctrl K");

  const handleSectionNavigate = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!href.startsWith("#")) return;
      e.preventDefault();
      setIsFanOpen(false);
      navigateToSection(href, true);
    },
    []
  );

  useEffect(() => {
    const isApple =
      typeof navigator !== "undefined" &&
      /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
    setShortcutLabel(isApple ? "⌘K" : "Ctrl K");
  }, []);

  useEffect(() => {
    const unsubSection = subscribeActiveSection((sec) => setActiveSection(sec));
    const unsubScroll = subscribeScrollMetrics((m) => {
      setIsScrolled((prev) => (prev === m.isScrolled ? prev : m.isScrolled));
      const rounded = Math.round(m.progress);
      setScrollPct((prev) => (prev === rounded ? prev : rounded));
    });

    return () => {
      unsubSection();
      unsubScroll();
    };
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for Quick Command Bar
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, []);

  const sectionLabel = SECTION_DISPLAY_LABELS[activeSection] || "Overview";
  const ringRadius = 4.5;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringDashOffset = ringCirc - (scrollPct / 100) * ringCirc;

  const radialActions = [
    {
      id: "fan-theme",
      label: "Theme Studio",
      Icon: Palette,
      x: -146,
      y: -60,
      onClick: () => {
        setIsFanOpen(false);
        setIsThemeCustomizerOpen(true);
      },
    },
    {
      id: "fan-dark",
      label: isDarkMode ? "Light Mode" : "Dark Mode",
      Icon: isDarkMode ? Sun : Moon,
      x: -112,
      y: -106,
      onClick: () => {
        toggleDarkMode();
        setIsFanOpen(false);
      },
    },
    {
      id: "fan-ai",
      label: "AI Chat",
      Icon: Bot,
      x: -62,
      y: -151,
      onClick: () => {
        setIsFanOpen(false);
        onOpenChatbot?.();
      },
    },
    {
      id: "fan-resume",
      label: "Resume PDF",
      Icon: FileText,
      x: 0,
      y: -196,
      onClick: () => {
        setIsFanOpen(false);
        if (onOpenResumePreview) {
          onOpenResumePreview();
        } else {
          window.open(profileData.resumePath, "_blank", "noopener,noreferrer");
        }
      },
    },
  ];

  return (
    <>
      {/* Top Header Bar */}
      <header
        className={`fixed top-0 inset-x-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/75 dark:bg-slate-900/75 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800/60 shadow-sm"
            : "bg-white/80 dark:bg-slate-900/80 sm:bg-transparent backdrop-blur-sm sm:backdrop-blur-none border-b border-slate-200/40 dark:border-slate-800/40 sm:border-transparent"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo / Brand + Live Section Telemetry */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenPhotoPreview?.()}
              aria-label={`View ${profileData.name} full-size portrait`}
              title="Tap to view portrait"
              className="relative shrink-0 group cursor-pointer rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-95 transition-transform duration-200"
            >
              <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-slate-900 shadow-sm transition-transform duration-300 group-hover:scale-105 overflow-hidden">
                <Image
                  src={profileData.avatar}
                  alt={profileData.name}
                  width={44}
                  height={44}
                  priority
                  className="w-full h-full object-cover object-top"
                />
                <span aria-hidden="true" className="shine-sweep-soft" />
              </div>

              <span
                className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3 pointer-events-none"
                title="Available for Opportunities"
              >
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-white dark:border-slate-900" />
              </span>
            </button>

            <Link
              href="#home"
              onClick={(e) => handleSectionNavigate(e, "#home")}
              className="flex flex-col group focus:outline-none"
            >
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm sm:text-base md:text-lg tracking-tight text-slate-900 dark:text-white leading-none whitespace-nowrap">
                  Prabhu P.
                </span>
                <span
                  className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-bold leading-none"
                  style={{
                    backgroundColor: `${currentColorTheme.primary}14`,
                    color: currentColorTheme.primary,
                  }}
                >
                  @0xdevprabhu
                </span>
              </div>

              <div className="mt-1 flex items-center gap-1.5 whitespace-nowrap">
                <span
                  className={`text-[10.5px] sm:text-[11px] font-semibold text-slate-600 dark:text-slate-300 leading-none ${
                    isScrolled ? "hidden sm:inline" : "inline"
                  }`}
                >
                  Full Stack &amp; LAMP
                </span>

                {!isScrolled ? (
                  <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-700 dark:text-emerald-300 leading-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>Open to Work</span>
                  </span>
                ) : (
                  <span
                    className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] font-bold leading-none"
                    style={{
                      backgroundColor: `${currentColorTheme.primary}12`,
                      borderColor: `${currentColorTheme.primary}30`,
                      color: currentColorTheme.primary,
                    }}
                  >
                    <svg className="w-3 h-3 -rotate-90 shrink-0" viewBox="0 0 12 12" aria-hidden="true">
                      <circle
                        cx="6"
                        cy="6"
                        r={ringRadius}
                        fill="none"
                        stroke="currentColor"
                        strokeOpacity="0.22"
                        strokeWidth="1.6"
                      />
                      <circle
                        cx="6"
                        cy="6"
                        r={ringRadius}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeDasharray={ringCirc}
                        strokeDashoffset={ringDashOffset}
                      />
                    </svg>
                    <span>{sectionLabel}</span>
                    <span className="opacity-75 font-mono text-[9.5px]">{scrollPct}%</span>
                  </span>
                )}
              </div>
            </Link>
          </div>

          {/* Desktop Top Nav — Crisp Fixed-Icon Width-Expanding Pill */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 bg-white/85 dark:bg-slate-900/85 backdrop-blur-sm p-1.5 rounded-full border border-slate-200/80 dark:border-slate-700/70 shadow-sm"
          >
            {navLinks.map((link) => {
              const Icon = link.icon;
              const sectionId = link.href.substring(1);
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleSectionNavigate(e, link.href)}
                  aria-label={link.label}
                  title={link.label}
                  className={`relative overflow-hidden flex items-center justify-center rounded-full py-2 text-xs transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] select-none ${
                    isActive
                      ? "px-4 text-white font-semibold scale-[1.03]"
                      : "px-2.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/80 hover:scale-105"
                  }`}
                  style={
                    isActive
                      ? {
                          backgroundColor: currentColorTheme.primary,
                          boxShadow: `0 6px 16px -4px ${currentColorTheme.primary}66`,
                        }
                      : undefined
                  }
                >
                  {isActive && <span aria-hidden="true" className="shine-sweep" />}
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                      isActive ? "scale-110" : "scale-100"
                    }`}
                  />
                  <span
                    className="grid transition-[grid-template-columns,opacity,margin] duration-300 ease-out"
                    style={{
                      gridTemplateColumns: isActive ? "1fr" : "0fr",
                      opacity: isActive ? 1 : 0,
                      marginLeft: isActive ? "8px" : "0px",
                    }}
                  >
                    <span
                      className={`min-w-0 overflow-hidden whitespace-nowrap leading-none py-0.5 transition-transform duration-300 ${
                        isActive ? "translate-x-0" : "-translate-x-1"
                      }`}
                    >
                      {link.label}
                    </span>
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Cmd+K Trigger + Theme Palette + CTA */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Desktop Command Palette Trigger */}
            <button
              type="button"
              onClick={() => setIsCommandOpen(true)}
              aria-label="Open Quick Command Palette"
              title="Quick Command Palette (Cmd+K / Ctrl+K)"
              className="hidden lg:inline-flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-full bg-white/95 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 border border-slate-200/85 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:text-slate-900 dark:hover:text-white shadow-sm transition-all hover:scale-[1.03]"
            >
              <Command className="h-3.5 w-3.5" style={{ color: currentColorTheme.primary }} />
              <span className="text-[11px] font-semibold">Quick</span>
              <kbd className="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400">
                {shortcutLabel}
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setIsThemeCustomizerOpen(true)}
              aria-label="Open Theme & Display Settings"
              title="Theme, Dark Mode & Fast-Track"
              className="hidden lg:flex items-center justify-center p-2.5 rounded-full bg-white/95 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border border-slate-200/85 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 shadow-sm transition-transform hover:scale-105"
            >
              <Palette className="h-4 w-4" style={{ color: currentColorTheme.primary }} />
            </button>

            <a
              href="#contact"
              onClick={(e) => handleSectionNavigate(e, "#contact")}
              className="relative overflow-hidden inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#070b2b] hover:bg-[#11194d] dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 text-xs sm:text-[13px] font-bold shadow-[0_6px_18px_-4px_rgba(7,11,43,0.35)] transition-transform duration-200 hover:scale-[1.03] active:scale-95 whitespace-nowrap shrink-0"
            >
              <span aria-hidden="true" className="shine-sweep shine-sweep-invert" />
              <span className="relative z-10">Let&apos;s Talk</span>
              <Send className="relative z-10 h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </header>

      {/* Zero-blur Lightweight Backdrop for Mobile Quick Actions (GPU opacity-only, zero scroll re-blur lag) */}
      <div
        onClick={() => setIsFanOpen(false)}
        aria-hidden="true"
        className={`lg:hidden fixed inset-0 z-30 bg-slate-950/45 transition-opacity duration-150 ease-out ${
          isFanOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* ================= MOBILE: Thumb-Zone Magnetic Island (GPU-Only 120fps Transitions) ================= */}
      <div className="lg:hidden fixed bottom-3.5 inset-x-0 px-3 z-40 pointer-events-none flex items-center justify-center gap-2.5">
        {/* 5 Core Navigation Island — Crisp opaque frosted surface (no heavy blur-md repaint cost) */}
        <nav
          aria-label="Mobile Navigation"
          className="relative overflow-hidden bg-white/[0.96] dark:bg-slate-900/[0.96] rounded-full border border-slate-200/90 dark:border-slate-700/80 ring-1 ring-white/60 dark:ring-white/10 shadow-[0_10px_28px_-8px_rgba(15,23,42,0.22)] px-2 py-1.5 flex items-center gap-1 pointer-events-auto"
        >
          <span aria-hidden="true" className="shine-sweep-soft opacity-40 pointer-events-none" />
          {mobileCoreLinks.map((link) => {
            const Icon = link.icon;
            const sectionId = link.href.substring(1);
            const isActive =
              activeSection === sectionId ||
              (sectionId === "skills" && activeSection === "experience") ||
              (sectionId === "projects" && activeSection === "certifications");

            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleSectionNavigate(e, link.href)}
                aria-label={link.label}
                className="relative flex flex-col items-center justify-center w-12 h-11 rounded-full select-none focus:outline-none active:scale-90 transition-transform duration-150"
              >
                {/* GPU-Only Active Pill Layer (animates transform & opacity only — zero box-shadow/layout repaint) */}
                <span className="relative flex items-center justify-center w-9 h-9">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full overflow-hidden transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] will-change-transform"
                    style={{
                      backgroundColor: currentColorTheme.primary,
                      transform: isActive ? "scale(1)" : "scale(0.6)",
                      opacity: isActive ? 1 : 0,
                      boxShadow: `0 6px 14px -3px ${currentColorTheme.primary}80`,
                    }}
                  >
                    {isActive && <span className="shine-sweep" />}
                  </span>
                  <Icon
                    className={`relative z-10 h-[17px] w-[17px] transition-colors duration-150 ${
                      isActive
                        ? "text-white"
                        : "text-slate-500 dark:text-slate-400"
                    }`}
                  />
                </span>

                {/* GPU-Only Micro Indicator Dot (scaleX instead of width layout change) */}
                <span
                  aria-hidden="true"
                  className="mt-0.5 w-3 h-1 rounded-full transition-[transform,opacity] duration-200 ease-out will-change-transform"
                  style={{
                    backgroundColor: currentColorTheme.primary,
                    transform: isActive ? "scaleX(1)" : "scaleX(0.25)",
                    opacity: isActive ? 1 : 0,
                  }}
                />
              </a>
            );
          })}
        </nav>

        {/* Bottom-Right Thumb-Reach Radial Arc Menu (Clears Nav Bar Cleanly, Pure GPU Transform/Opacity) */}
        <div className="relative pointer-events-auto shrink-0">
          {radialActions.map((act, idx) => {
            const Icon = act.Icon;
            return (
              <button
                key={act.id}
                type="button"
                tabIndex={isFanOpen ? 0 : -1}
                aria-hidden={!isFanOpen}
                aria-label={act.label}
                onClick={act.onClick}
                style={{
                  transform: isFanOpen
                    ? `translate3d(${act.x}px, ${act.y}px, 0) scale(1)`
                    : "translate3d(0, 0, 0) scale(0.5)",
                  opacity: isFanOpen ? 1 : 0,
                  transitionProperty: "transform, opacity",
                  transitionDuration: isFanOpen ? "240ms" : "150ms",
                  transitionTimingFunction: isFanOpen
                    ? "cubic-bezier(0.34, 1.56, 0.64, 1)"
                    : "ease-in",
                  transitionDelay: isFanOpen ? `${idx * 24}ms` : "0ms",
                }}
                className={`absolute bottom-0 right-0 flex items-center gap-2 focus:outline-none active:scale-95 will-change-transform ${
                  isFanOpen ? "pointer-events-auto" : "pointer-events-none"
                }`}
              >
                <span className="px-2.5 py-1 rounded-full bg-slate-900/95 dark:bg-white/95 text-white dark:text-slate-900 text-[11px] font-bold shadow-md whitespace-nowrap">
                  {act.label}
                </span>
                <span
                  className="w-11 h-11 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700 shadow-lg flex items-center justify-center shrink-0"
                  style={{ color: currentColorTheme.primary }}
                >
                  <Icon className="w-4 h-4" />
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setIsFanOpen((prev) => !prev)}
            aria-expanded={isFanOpen}
            aria-label={isFanOpen ? "Close Quick Actions" : "Open Quick Actions"}
            className="relative z-10 overflow-hidden w-12 h-12 rounded-full text-white shadow-[0_10px_24px_-6px_rgba(15,23,42,0.32)] flex items-center justify-center focus:outline-none active:scale-90 transition-transform duration-150"
            style={{
              background: `linear-gradient(135deg, ${currentColorTheme.accent}, ${currentColorTheme.primary})`,
              boxShadow: `0 0 0 3px ${currentColorTheme.primary}25, 0 10px 24px -6px ${currentColorTheme.primary}75`,
            }}
          >
            <span aria-hidden="true" className="shine-sweep" />
            <Plus
              className="relative z-10 w-5 h-5 transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] will-change-transform"
              style={{
                transform: isFanOpen ? "rotate(45deg)" : "rotate(0deg)",
              }}
            />
          </button>
        </div>
      </div>

      {/* Global Cmd+K / Ctrl+K Quick Command Palette */}
      <CommandPaletteModal
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onOpenResumePreview={onOpenResumePreview}
        onOpenChatbot={onOpenChatbot}
      />
    </>
  );
}
