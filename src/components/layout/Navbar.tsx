"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { profileData } from "@/data/profile";
import { useTheme } from "../theme/ThemeProvider";
import {
  navigateToSection,
  subscribeActiveSection,
  subscribeScrollMetrics,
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

export function Navbar() {
  const { currentColorTheme, setIsThemeCustomizerOpen } = useTheme();

  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  const handleSectionNavigate = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!href.startsWith("#")) return;
      e.preventDefault();
      navigateToSection(href, true);
    },
    []
  );

  useEffect(() => {
    const unsubSection = subscribeActiveSection(setActiveSection);
    const unsubScroll = subscribeScrollMetrics((m) => {
      setIsScrolled((prev) => (prev === m.isScrolled ? prev : m.isScrolled));
    });

    return () => {
      unsubSection();
      unsubScroll();
    };
  }, []);

  return (
    <>
      {/* Top Header Bar — Pinned Permanently at the Top */}
      <header
        className={`fixed top-0 inset-x-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800/60 shadow-xs"
            : "bg-white/75 dark:bg-slate-900/75 sm:bg-transparent backdrop-blur-sm sm:backdrop-blur-none border-b border-slate-200/40 dark:border-slate-800/40 sm:border-transparent"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo / Brand with Personal Avatar Badge */}
          <Link
            href="#home"
            onClick={(e) => handleSectionNavigate(e, "#home")}
            className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none shrink-0"
          >
            <div className="relative shrink-0">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-slate-900 shadow-xs transition-transform duration-300 group-hover:scale-105 overflow-hidden">
                <Image
                  src={profileData.avatar}
                  alt={profileData.name}
                  width={44}
                  height={44}
                  priority
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Pulsing Emerald Online Indicator */}
              <span
                className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3"
                title="Available for Opportunities"
              >
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-white dark:border-slate-900" />
              </span>
            </div>

            <div className="flex flex-col">
              <span className="font-extrabold text-sm sm:text-base md:text-lg tracking-tight text-slate-900 dark:text-white leading-none whitespace-nowrap">
                Prabhu P.
              </span>
              <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-1 whitespace-nowrap flex items-center gap-1.5">
                <span>Full Stack &amp; LAMP</span>
                <span className="hidden sm:inline w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
                <span className="hidden sm:inline font-mono text-[10px] text-slate-400 dark:text-slate-500">@0xdevprabhu</span>
              </span>
            </div>
          </Link>

          {/* Desktop Top Nav — Crisp Fixed-Icon Width-Expanding Pill with Spring Animation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm p-1.5 rounded-full border border-slate-200/80 dark:border-slate-700/70 shadow-sm"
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
                  className={`flex items-center justify-center rounded-full py-2 text-xs transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] select-none ${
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

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsThemeCustomizerOpen(true)}
              aria-label="Open Theme & Display Settings"
              title="Theme, Dark Mode & Fast-Track"
              className="hidden lg:flex items-center justify-center p-2.5 rounded-full bg-white/95 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border border-slate-200/85 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 shadow-xs transition-transform hover:scale-105"
            >
              <Palette className="h-4 w-4" style={{ color: currentColorTheme.primary }} />
            </button>

            <a
              href="#contact"
              onClick={(e) => handleSectionNavigate(e, "#contact")}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#070b2b] hover:bg-[#11194d] dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 text-xs sm:text-[13px] font-bold shadow-[0_6px_18px_-4px_rgba(7,11,43,0.35)] transition-transform duration-200 hover:scale-[1.03] active:scale-95 whitespace-nowrap shrink-0"
            >
              <span>Let&apos;s Talk</span>
              <Send className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </header>

      {/* Floating Pop-Out Bottom Navigation Dock for Mobile — Light frosted glass (4px blur) + GPU-only spring lift */}
      <div className="lg:hidden fixed bottom-3.5 inset-x-0 px-3.5 z-40 pointer-events-none flex justify-center">
        <nav
          aria-label="Mobile Navigation"
          className="w-full max-w-[390px] bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-full border border-slate-200/85 dark:border-slate-700/80 ring-1 ring-white/60 dark:ring-white/10 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.18)] px-2 py-1.5 flex items-center justify-around pointer-events-auto"
        >
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeSection === link.href.substring(1);
            const mobileLabel =
              link.label === "Certificates"
                ? "Certs"
                : link.label === "Experience"
                  ? "Exp"
                  : link.label;

            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleSectionNavigate(e, link.href)}
                aria-label={link.label}
                className="relative flex flex-col items-center justify-center w-11 h-10 select-none focus:outline-none"
              >
                <span
                  className={`flex items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                    isActive
                      ? "w-10 h-10 -translate-y-3 scale-110 text-white ring-[3px] ring-white dark:ring-slate-900"
                      : "w-9 h-9 translate-y-0 scale-100 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                  style={
                    isActive
                      ? {
                          backgroundColor: currentColorTheme.primary,
                          boxShadow: `0 8px 18px -4px ${currentColorTheme.primary}80`,
                        }
                      : undefined
                  }
                >
                  <Icon
                    className={`transition-transform duration-300 ${
                      isActive ? "h-[18px] w-[18px]" : "h-4 w-4"
                    }`}
                  />
                </span>

                <span
                  className={`absolute bottom-0.5 text-[9px] font-bold tracking-tight leading-none whitespace-nowrap transition-all duration-200 pointer-events-none ${
                    isActive
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-1"
                  }`}
                  style={isActive ? { color: currentColorTheme.primary } : undefined}
                >
                  {mobileLabel}
                </span>
              </a>
            );
          })}
        </nav>
      </div>
    </>
  );
}
