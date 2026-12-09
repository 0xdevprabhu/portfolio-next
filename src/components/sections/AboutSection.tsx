"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { profileData } from "@/data/profile";
import { useTheme } from "../theme/ThemeProvider";
import {
  Terminal,
  MapPin,
  Mail,
  Phone,
  Send,
  Download,
  Eye,
  FileCode2,
  User,
  Code2,
  Coffee,
  Rocket,
  Sparkles,
  Flame,
  Camera,
} from "lucide-react";

interface AboutSectionProps {
  onOpenResumePreview: () => void;
}

interface CommandLog {
  command: string;
  output: React.ReactNode;
}

interface FloatingTechTile {
  name: string;
  iconSrc?: string;
  desktopPosClass: string;
  tiltClass: string;
}

type DesktopMode = "dev" | "human";
type MobileTab = "bio" | "json" | "terminal";

const FLOATING_TECH_TILES: FloatingTechTile[] = [
  {
    name: "React.js",
    iconSrc: "/assets/images/react.svg",
    desktopPosClass: "sm:-top-6 sm:left-16 lg:left-20",
    tiltClass: "-rotate-6",
  },
  {
    name: "Next.js",
    desktopPosClass: "sm:-top-9 sm:left-[44%] lg:left-[45%]",
    tiltClass: "-rotate-2",
  },
  {
    name: "Laravel",
    iconSrc: "/assets/images/laravel.webp",
    desktopPosClass: "sm:-top-4 sm:right-6 lg:right-4",
    tiltClass: "rotate-6",
  },
  {
    name: "PHP",
    iconSrc: "/assets/images/php.svg",
    desktopPosClass: "sm:top-20 sm:-right-3 lg:-right-4",
    tiltClass: "rotate-3",
  },
  {
    name: "MySQL",
    iconSrc: "/assets/images/mysql.svg",
    desktopPosClass: "sm:top-44 sm:-right-2 lg:-right-3",
    tiltClass: "-rotate-3",
  },
];

const JSON_EDITOR_LINES = [
  { line: 1, content: <span className="text-slate-400">{"{"}</span> },
  {
    line: 2,
    content: (
      <>
        {"  "}
        <span className="text-sky-300">&quot;name&quot;</span>
        <span className="text-slate-400">: </span>
        <span className="text-emerald-300">&quot;Prabhu P&quot;</span>
        <span className="text-slate-400">,</span>
      </>
    ),
  },
  {
    line: 3,
    content: (
      <>
        {"  "}
        <span className="text-sky-300">&quot;role&quot;</span>
        <span className="text-slate-400">: </span>
        <span className="text-amber-300">
          &quot;Full Stack Developer &amp; Freelance Web Architect&quot;
        </span>
        <span className="text-slate-400">,</span>
      </>
    ),
  },
  {
    line: 4,
    content: (
      <>
        {"  "}
        <span className="text-sky-300">&quot;company&quot;</span>
        <span className="text-slate-400">: </span>
        <span className="text-amber-300">&quot;Noxlay Cyber Tech&quot;</span>
        <span className="text-slate-400">,</span>
      </>
    ),
  },
  {
    line: 5,
    content: (
      <>
        {"  "}
        <span className="text-sky-300">&quot;location&quot;</span>
        <span className="text-slate-400">: </span>
        <span className="text-emerald-300">&quot;Sivakasi, Tamil Nadu, India&quot;</span>
        <span className="text-slate-400">,</span>
      </>
    ),
  },
  {
    line: 6,
    content: (
      <>
        {"  "}
        <span className="text-sky-300">&quot;skills&quot;</span>
        <span className="text-slate-400">: [</span>
        <span className="text-cyan-300">&quot;React&quot;</span>
        <span className="text-slate-400">, </span>
        <span className="text-cyan-300">&quot;Next.js&quot;</span>
        <span className="text-slate-400">, </span>
        <span className="text-cyan-300">&quot;Laravel&quot;</span>
        <span className="text-slate-400">, </span>
        <span className="text-cyan-300">&quot;PHP&quot;</span>
        <span className="text-slate-400">,</span>
      </>
    ),
  },
  {
    line: 7,
    content: (
      <>
        {"    "}
        <span className="text-cyan-300">&quot;MySQL&quot;</span>
        <span className="text-slate-400">, </span>
        <span className="text-cyan-300">&quot;Tailwind CSS&quot;</span>
        <span className="text-slate-400">],</span>
      </>
    ),
  },
  {
    line: 8,
    content: (
      <>
        {"  "}
        <span className="text-sky-300">&quot;focus&quot;</span>
        <span className="text-slate-400">: </span>
        <span className="text-amber-300">
          &quot;Web Development, E-commerce, AI Solutions&quot;
        </span>
      </>
    ),
  },
  { line: 9, content: <span className="text-slate-400">{"}"}</span> },
];

const QUICK_CLI_CHIPS = [
  "whoami",
  "stack --top",
  "hire-me",
  "resume",
  "skills",
  "help",
];

function TechAppBadge({
  tile,
  sizeClass = "w-12 h-12 sm:w-14 sm:h-14",
}: {
  tile: FloatingTechTile;
  sizeClass?: string;
}) {
  return (
    <div
      title={tile.name}
      className={`${sizeClass} rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/70 shadow-[0_14px_28px_-8px_rgba(15,23,42,0.18)] flex items-center justify-center p-2.5 transition-transform duration-200 hover:scale-110 ${tile.tiltClass}`}
    >
      {tile.iconSrc ? (
        <Image
          src={tile.iconSrc}
          alt={tile.name}
          width={32}
          height={32}
          loading="eager"
          decoding="async"
          className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
        />
      ) : (
        <span className="w-8 h-8 rounded-full bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-black text-sm flex items-center justify-center">
          N
        </span>
      )}
    </div>
  );
}

function StudioDeskPedestal({ accentColor }: { accentColor: string }) {
  return (
    <div
      className="relative mx-auto -mt-5 z-20 hidden sm:flex flex-col items-center pointer-events-none select-none"
      aria-hidden="true"
    >
      <div className="relative flex items-end justify-center gap-6 px-10 pb-2">
        {/* Sleek Isometric Laptop */}
        <div className="relative">
          <div className="relative mx-auto w-32 h-20 rounded-xl bg-gradient-to-br from-slate-700 via-slate-800 to-slate-950 p-[3px] shadow-xl border border-slate-400/40 dark:border-slate-600/50">
            <div className="w-full h-full rounded-[9px] bg-gradient-to-br from-slate-800 to-slate-950 flex items-center justify-center relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${accentColor}, transparent 72%)`,
                }}
              />
              <span
                className="relative font-mono font-black text-xl tracking-tighter"
                style={{
                  color: accentColor,
                  textShadow: `0 0 16px ${accentColor}`,
                }}
              >
                &lt;/&gt;
              </span>
            </div>
          </div>
          <div
            className="mx-auto -mt-0.5 w-40 h-3 rounded-b-xl bg-gradient-to-r from-slate-300 via-slate-100 to-slate-300 dark:from-slate-600 dark:via-slate-400 dark:to-slate-600 shadow-lg border-t border-white/80"
            style={{ transform: "perspective(180px) rotateX(45deg)" }}
          />
        </div>

        {/* Ceramic Dev Mug & Desk Plant */}
        <div className="flex items-end gap-3 -mb-0.5">
          <div className="relative flex items-center">
            <div className="w-10 h-11 rounded-b-xl rounded-t-sm bg-gradient-to-b from-white to-slate-200 dark:from-slate-700 dark:to-slate-800 border border-slate-200/80 dark:border-slate-600 shadow-md flex items-center justify-center">
              <span className="font-mono text-[10px] font-bold text-slate-700 dark:text-slate-200">
                &lt;/&gt;
              </span>
            </div>
            <div className="w-2.5 h-5 rounded-r-full border-2 border-l-0 border-slate-300 dark:border-slate-600 -ml-0.5" />
          </div>

          <div className="relative flex flex-col items-center">
            <div className="relative w-10 h-8 flex items-end justify-center -mb-1">
              <span
                className="w-3.5 h-6 bg-emerald-500 rounded-full origin-bottom shadow-xs"
                style={{ transform: "rotate(-26deg)" }}
              />
              <span className="w-3.5 h-7 bg-emerald-600 rounded-full z-10 -mx-1.5 shadow-xs" />
              <span
                className="w-3.5 h-6 bg-emerald-400 rounded-full origin-bottom shadow-xs"
                style={{ transform: "rotate(26deg)" }}
              />
            </div>
            <div className="w-9 h-7 rounded-b-lg bg-gradient-to-b from-slate-200 to-slate-300 dark:from-slate-600 dark:to-slate-700 border-t-2 border-white/70 shadow-md" />
          </div>
        </div>
      </div>

      <div className="w-[92%] max-w-md h-5 rounded-full bg-gradient-to-b from-white to-slate-200/90 dark:from-slate-800 dark:to-slate-900 border border-white/90 dark:border-slate-700/70 shadow-[0_18px_36px_-10px_rgba(15,23,42,0.18)]" />
    </div>
  );
}

export function AboutSection({ onOpenResumePreview }: AboutSectionProps) {
  const { currentColorTheme, isDarkMode } = useTheme();

  const [desktopMode, setDesktopMode] = useState<DesktopMode>("dev");
  const [mobileTab, setMobileTab] = useState<MobileTab>("bio");

  const [inputVal, setInputVal] = useState("");
  const [isAutoTyping, setIsAutoTyping] = useState(false);
  const [logs, setLogs] = useState<CommandLog[]>([]);
  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const mobileTerminalBodyRef = useRef<HTMLDivElement>(null);
  const autoTypeTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (autoTypeTimerRef.current) clearInterval(autoTypeTimerRef.current);
    };
  }, []);

  const runCliCommand = (rawCommand: string) => {
    const cmd = rawCommand.trim().toLowerCase();
    if (!cmd) return;

    let output: React.ReactNode;

    switch (cmd) {
      case "whoami":
        output = (
          <div className="text-slate-200 font-mono text-xs space-y-1">
            <p className="text-emerald-400 font-bold">
              prabhu_p (@0xdevprabhu) — Full Stack Developer
            </p>
            <p className="text-slate-300">
              Role: Full Stack Developer @ {profileData.company} &amp; Freelance Web Architect
            </p>
            <p className="text-slate-400">
              Base: {profileData.location} &bull; Status: Open to high-impact builds
            </p>
          </div>
        );
        break;

      case "stack --top":
      case "stack":
        output = (
          <div className="text-slate-200 font-mono text-xs space-y-1">
            <p className="text-cyan-400 font-bold">[Top Production Stack]</p>
            <p>1. Next.js / React / TypeScript / Tailwind CSS</p>
            <p>2. PHP 8 / Laravel / MySQL (Hardened LAMP)</p>
            <p>3. Google Gemini AI &amp; Automation Pipelines</p>
          </div>
        );
        break;

      case "hire-me":
        output = (
          <div className="text-slate-200 font-mono text-xs space-y-1.5">
            <p className="text-emerald-400 font-bold">
              Ready for Full-Time Roles &amp; Freelance Builds!
            </p>
            <p>
              Email: <span className="text-cyan-300">{profileData.email}</span>
            </p>
            <p>
              Phone: <span className="text-cyan-300">{profileData.phone}</span>
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-1 mt-1 px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 transition-colors"
            >
              <span>Jump to Contact / Offer Drop &rarr;</span>
            </a>
          </div>
        );
        break;

      case "help":
        output = (
          <div className="text-amber-300 space-y-1 font-mono text-xs">
            <p>Available commands:</p>
            <p>
              {"  "}
              <span className="text-cyan-400">whoami</span> - Identity &amp; current role
            </p>
            <p>
              {"  "}
              <span className="text-cyan-400">stack --top</span> - Top production tech stack
            </p>
            <p>
              {"  "}
              <span className="text-cyan-400">hire-me</span> - Direct hiring &amp; freelance links
            </p>
            <p>
              {"  "}
              <span className="text-cyan-400">resume</span> - Open interactive resume viewer
            </p>
            <p>
              {"  "}
              <span className="text-cyan-400">skills</span> - Display full technical arsenal
            </p>
            <p>
              {"  "}
              <span className="text-cyan-400">contact</span> - Get direct email &amp; phone
            </p>
            <p>
              {"  "}
              <span className="text-cyan-400">about</span> - Read bio synopsis
            </p>
            <p>
              {"  "}
              <span className="text-cyan-400">clear</span> - Clear terminal logs
            </p>
          </div>
        );
        break;

      case "resume":
      case "cv":
        output = (
          <div className="text-emerald-400 font-mono text-xs">
            [System] Opening Secure Resume Viewer modal...
          </div>
        );
        onOpenResumePreview();
        break;

      case "skills":
        output = (
          <div className="text-slate-200 font-mono text-xs space-y-1">
            <p className="text-cyan-400 font-bold">Backend &amp; DB:</p>
            <p> PHP (OOP, MVC), MySQL, Linux CLI, Apache, Laravel</p>
            <p className="text-cyan-400 font-bold mt-1">Frontend:</p>
            <p> HTML5, CSS3, JavaScript (ES6+), React JS, Next.js, Tailwind CSS</p>
            <p className="text-cyan-400 font-bold mt-1">AI &amp; Tools:</p>
            <p> Google Gemini API, Git/GitHub, VS Code, XAMPP, phpMyAdmin</p>
          </div>
        );
        break;

      case "contact":
        output = (
          <div className="text-slate-200 font-mono text-xs space-y-1">
            <p>
              Email: <span className="text-cyan-400">{profileData.email}</span>
            </p>
            <p>
              Phone: <span className="text-cyan-400">{profileData.phone}</span>
            </p>
            <p>
              Location: <span className="text-cyan-400">{profileData.location}</span>
            </p>
          </div>
        );
        break;

      case "about":
        output = (
          <p className="text-slate-300 font-mono text-xs">
            Prabhu P is a Full Stack Developer &amp; LAMP Stack Specialist at Noxlay Cyber
            Tech, focused on high-performance web applications, reliable databases, and
            practical AI integrations.
          </p>
        );
        break;

      case "sudo":
        output = (
          <p className="text-rose-400 font-mono text-xs">
            Permission denied: Nice try! You are not root admin.
          </p>
        );
        break;

      case "clear":
        setLogs([]);
        setInputVal("");
        return;

      default:
        output = (
          <p className="text-rose-400 font-mono text-xs">
            Command not recognized: &apos;{cmd}&apos;. Type &apos;help&apos; for available
            commands.
          </p>
        );
        break;
    }

    setLogs((prev) => [...prev, { command: rawCommand, output }]);
    setInputVal("");
  };

  // Auto-type animation when user clicks a CLI command chip
  const triggerAutoTypeCommand = (cmd: string) => {
    if (cmd === "clear") {
      if (autoTypeTimerRef.current) clearInterval(autoTypeTimerRef.current);
      setIsAutoTyping(false);
      runCliCommand("clear");
      return;
    }

    if (autoTypeTimerRef.current) {
      clearInterval(autoTypeTimerRef.current);
    }

    setIsAutoTyping(true);
    setInputVal("");
    let charIndex = 0;

    autoTypeTimerRef.current = setInterval(() => {
      charIndex += 1;
      setInputVal(cmd.slice(0, charIndex));

      if (charIndex >= cmd.length) {
        if (autoTypeTimerRef.current) clearInterval(autoTypeTimerRef.current);
        autoTypeTimerRef.current = null;
        setTimeout(() => {
          setIsAutoTyping(false);
          runCliCommand(cmd);
        }, 120);
      }
    }, 28);
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAutoTyping) return;
    runCliCommand(inputVal);
  };

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
    if (mobileTerminalBodyRef.current) {
      mobileTerminalBodyRef.current.scrollTop =
        mobileTerminalBodyRef.current.scrollHeight;
    }
  }, [logs]);

  const contactItems = [
    {
      Icon: MapPin,
      label: profileData.location,
      tint: currentColorTheme.primary,
    },
    {
      Icon: Mail,
      label: profileData.email,
      href: `mailto:${profileData.email}`,
      tint: "#2563eb",
    },
    {
      Icon: Phone,
      label: profileData.phone,
      href: `tel:${profileData.phone.replace(/\s+/g, "")}`,
      tint: currentColorTheme.accent,
    },
  ];

  return (
    <section
      id="about"
      className="contain-section relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#f8faff] via-white to-[#f6f8ff] dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 w-full max-w-full overflow-hidden"
    >
      {/* Zero-blur CSS Radial Atmosphere & Decorative Dot Grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute top-16 right-[6%] w-[380px] h-[380px] rounded-full opacity-20"
          style={{
            background: `radial-gradient(circle, ${currentColorTheme.accent} 0%, transparent 70%)`,
          }}
        />
        <div
          className="absolute bottom-12 left-[4%] w-[320px] h-[320px] rounded-full opacity-15"
          style={{
            background: `radial-gradient(circle, ${currentColorTheme.primary} 0%, transparent 70%)`,
          }}
        />
        <div className="hidden lg:grid grid-cols-5 gap-2 absolute top-14 right-12 opacity-30">
          {Array.from({ length: 20 }).map((_, idx) => (
            <span
              key={idx}
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: currentColorTheme.primary }}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header + Desktop Dual-Mode Bio Toggle */}
        <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
          <div className="inline-flex items-center gap-3">
            <span className="hidden sm:block w-12 h-px bg-gradient-to-r from-transparent to-slate-300 dark:to-slate-700" />
            <span
              className="text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/70 shadow-xs"
              style={{ color: currentColorTheme.primary }}
            >
              Who Am I?
            </span>
            <span className="hidden sm:block w-12 h-px bg-gradient-to-l from-transparent to-slate-300 dark:to-slate-700" />
          </div>

          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white mt-4">
            About{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(120deg, ${currentColorTheme.primary}, ${currentColorTheme.accent})`,
              }}
            >
              Me
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2.5">
            Switch between Dev Mode (live terminal + JSON) and Human Mode (the story behind the code).
          </p>

          {/* DESKTOP: Dual-Mode Segmented Switch (Dev Mode vs Human Mode) */}
          <div className="hidden lg:flex justify-center mt-6">
            <div
              role="tablist"
              aria-label="About View Mode"
              className="inline-flex items-center p-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-sm"
            >
              <button
                type="button"
                role="tab"
                aria-selected={desktopMode === "dev"}
                onClick={() => setDesktopMode("dev")}
                className={`relative z-10 inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold transition-colors ${
                  desktopMode === "dev"
                    ? "text-white"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {desktopMode === "dev" && (
                  <motion.span
                    layoutId="about-desktop-mode"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full -z-10 shadow-sm"
                    style={{ backgroundColor: currentColorTheme.primary }}
                  />
                )}
                <Terminal className="w-3.5 h-3.5" />
                <span>Dev Mode</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={desktopMode === "human"}
                onClick={() => setDesktopMode("human")}
                className={`relative z-10 inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold transition-colors ${
                  desktopMode === "human"
                    ? "text-white"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {desktopMode === "human" && (
                  <motion.span
                    layoutId="about-desktop-mode"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full -z-10 shadow-sm"
                    style={{ backgroundColor: currentColorTheme.primary }}
                  />
                )}
                <User className="w-3.5 h-3.5" />
                <span>Human Mode</span>
              </button>
            </div>
          </div>
        </div>

        {/* ================= DESKTOP VIEW (lg+): Bento OS Window / Dual-Mode Bio ================= */}
        <div className="hidden lg:grid grid-cols-12 gap-8 xl:gap-12 items-center">
          {/* LEFT COLUMN: Core Bio Card */}
          <div className="col-span-5 relative pt-4">
            <div className="absolute -top-2 left-6 z-20 flex items-center gap-2">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-mono font-black text-base shadow-lg border-2 border-white dark:border-slate-900"
                style={{
                  background: `linear-gradient(135deg, ${currentColorTheme.accent}, ${currentColorTheme.primary})`,
                  boxShadow: `0 12px 24px -6px ${currentColorTheme.glow}`,
                }}
              >
                &lt;/&gt;
              </div>
              <svg
                className="w-5 h-5 -mt-4 text-slate-400 dark:text-slate-500"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 16L9 11M11 8V3M15 11L20 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)] p-7 pt-11 space-y-5">
              <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-snug">
                Full Stack Developer &amp;{" "}
                <span style={{ color: currentColorTheme.primary }}>Freelancer</span> in
                Sivakasi
              </h3>

              <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <p>
                  Known online as{" "}
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    Prabhu P (@0xdevprabhu)
                  </strong>
                  , I engineer reliable, fast web applications with clean code, normalized
                  databases, and modern UI.
                </p>
                <p>
                  At{" "}
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    {profileData.company}
                  </strong>{" "}
                  and as an independent{" "}
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    freelancer in Sivakasi
                  </strong>
                  , I deliver production software for local businesses and remote clients:
                </p>
              </div>

              <ul className="space-y-2 pt-1">
                {[
                  {
                    title: "Production LAMP Systems",
                    detail: "PHP, MySQL & Laravel portals, e-commerce & B2B billing",
                  },
                  {
                    title: "Next.js & AI Integrations",
                    detail: "React interfaces, Gemini chatbots & Stockfish AI apps",
                  },
                  {
                    title: "Sivakasi & Remote Freelance",
                    detail: "End-to-end custom websites from architecture to deploy",
                  },
                ].map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-2.5 text-[13px] text-slate-600 dark:text-slate-300"
                  >
                    <span
                      className="mt-1.5 w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: currentColorTheme.primary }}
                    />
                    <span>
                      <strong className="font-semibold text-slate-900 dark:text-white">
                        {item.title}:
                      </strong>{" "}
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 xl:grid-cols-2 gap-3">
                {contactItems.map(({ Icon, label, href, tint }) => (
                  <div key={label} className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${tint}18`, color: tint }}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    {href ? (
                      <a
                        href={href}
                        className="text-xs font-medium text-slate-700 dark:text-slate-200 hover:underline truncate"
                      >
                        {label}
                      </a>
                    ) : (
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-300 truncate">
                        {label}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
                  style={{
                    background: `linear-gradient(135deg, ${currentColorTheme.accent}, ${currentColorTheme.primary}, ${currentColorTheme.dark})`,
                    boxShadow: `0 12px 24px -6px ${currentColorTheme.glow}`,
                  }}
                >
                  <span>Let&apos;s Connect</span>
                  <Send className="w-4 h-4" />
                </Link>

                <div
                  className="inline-flex items-center rounded-full bg-white dark:bg-slate-900 border-[1.75px] overflow-hidden shadow-xs transition-all duration-300 hover:-translate-y-0.5"
                  style={{ borderColor: `${currentColorTheme.primary}85` }}
                >
                  <a
                    href={profileData.resumePath}
                    download="Prabhu_P_FullStack_Resume.pdf"
                    className="inline-flex items-center gap-2 pl-4 pr-3 py-2.5 text-sm font-bold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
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
                    className="pl-2.5 pr-3.5 py-2.5 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Dual-Mode Switchable Workspace (Dev Mode <-> Human Mode) */}
          <div className="col-span-7 relative w-full min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              {desktopMode === "dev" ? (
                <motion.div
                  key="desktop-dev-mode"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="relative pt-8 pr-4"
                >
                  {/* Floating Orbit Tech Icons */}
                  <div className="pointer-events-none" aria-hidden="true">
                    <svg
                      className="w-14 h-12 absolute -top-2 left-2 text-slate-400 dark:text-slate-500 z-20"
                      viewBox="0 0 64 52"
                      fill="none"
                    >
                      <path
                        d="M6 42C8 20 26 8 54 14M54 14L46 9M54 14L48 22"
                        stroke={currentColorTheme.primary}
                        strokeOpacity="0.65"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    {FLOATING_TECH_TILES.map((tile) => (
                      <div
                        key={tile.name}
                        className={`absolute z-30 ${tile.desktopPosClass}`}
                      >
                        <TechAppBadge tile={tile} />
                      </div>
                    ))}
                  </div>

                  {/* Interactive IDE Code + Auto-Typing CLI Window */}
                  <div
                    className="relative z-10 rounded-3xl overflow-hidden bg-[#0e1326] border border-slate-700/80 flex flex-col w-full"
                    style={{
                      boxShadow: isDarkMode
                        ? "0 25px 60px -15px rgba(0, 0, 0, 0.7)"
                        : `0 25px 60px -15px ${currentColorTheme.primary}35`,
                    }}
                  >
                    <div className="flex items-center justify-between px-4 py-3 bg-[#151b33] border-b border-slate-800/90">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="h-3 w-3 rounded-full bg-rose-500 shrink-0" />
                        <span className="h-3 w-3 rounded-full bg-amber-400 shrink-0" />
                        <span className="h-3 w-3 rounded-full bg-emerald-400 shrink-0" />
                        <span className="ml-2 px-2.5 py-0.5 rounded-md bg-slate-800/90 border border-slate-700/70 font-mono text-xs text-slate-200 flex items-center gap-1.5 truncate">
                          <FileCode2
                            className="h-3.5 w-3.5 shrink-0"
                            style={{ color: currentColorTheme.accent }}
                          />
                          <span className="truncate">developer_profile.json</span>
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                          <Terminal className="w-3 h-3" />
                          Click chip to auto-run
                        </span>
                        <span
                          className="font-mono text-xs font-extrabold"
                          style={{ color: currentColorTheme.accent }}
                        >
                          &lt;/&gt;
                        </span>
                      </div>
                    </div>

                    <div
                      ref={terminalBodyRef}
                      className="p-5 h-[305px] overflow-y-auto font-mono text-xs space-y-2.5"
                    >
                      <div className="space-y-0.5 select-text">
                        {JSON_EDITOR_LINES.map(({ line, content }) => (
                          <div key={line} className="flex items-start leading-relaxed">
                            <span className="w-6 shrink-0 text-slate-600 text-[11px] select-none">
                              {line}
                            </span>
                            <pre className="whitespace-pre-wrap break-words font-mono text-xs m-0">
                              {content}
                            </pre>
                          </div>
                        ))}
                      </div>

                      {/* Clickable Auto-Typing CLI Chips */}
                      <div className="pt-2.5 border-t border-slate-800/80 flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="text-slate-400 font-semibold mr-1">Run:</span>
                        {QUICK_CLI_CHIPS.map((cmd) => (
                          <button
                            key={cmd}
                            type="button"
                            onClick={() => triggerAutoTypeCommand(cmd)}
                            className="px-2.5 py-1 rounded-md bg-cyan-500/15 hover:bg-cyan-500/30 text-cyan-200 font-semibold border border-cyan-400/40 shadow-[0_0_12px_rgba(34,211,238,0.16)] transition-all hover:scale-105 active:scale-95"
                          >
                            {cmd}
                          </button>
                        ))}
                        {logs.length > 0 && (
                          <button
                            type="button"
                            onClick={() => triggerAutoTypeCommand("clear")}
                            className="px-2 py-0.5 rounded bg-slate-800/60 hover:bg-rose-950/60 text-slate-400 hover:text-rose-300 transition-colors"
                          >
                            clear
                          </button>
                        )}
                      </div>

                      {logs.map((log, index) => (
                        <div key={index} className="space-y-1 pt-1">
                          <div className="flex items-center gap-1.5 text-slate-400">
                            <span className="text-emerald-400">prabhu@dev:~$</span>
                            <span className="text-white font-medium">{log.command}</span>
                          </div>
                          <div className="pl-3">{log.output}</div>
                        </div>
                      ))}
                    </div>

                    <form
                      onSubmit={handleCommand}
                      className="flex items-center px-4 py-2.5 bg-[#12172c] border-t border-slate-800"
                    >
                      <span className="text-emerald-400 font-mono text-xs mr-2 shrink-0">
                        prabhu@dev:~$
                      </span>
                      <input
                        type="text"
                        value={inputVal}
                        onChange={(e) => setInputVal(e.target.value)}
                        placeholder="click a chip above or type command..."
                        className="flex-grow min-w-0 bg-transparent text-white font-mono text-xs focus:outline-none placeholder:text-slate-600"
                        autoComplete="off"
                        spellCheck="false"
                      />
                      <button
                        type="submit"
                        className="ml-2 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-[11px] transition-colors shrink-0"
                      >
                        Enter ↵
                      </button>
                    </form>
                  </div>

                  <StudioDeskPedestal accentColor={currentColorTheme.accent} />
                </motion.div>
              ) : (
                <motion.div
                  key="desktop-human-mode"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="grid grid-cols-12 gap-4"
                >
                  {/* Polaroid Visual Snapshot Card (5 cols) */}
                  <div className="col-span-5 flex flex-col justify-between p-4 pb-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-[0_24px_50px_-18px_rgba(15,23,42,0.18)] rotate-1 hover:rotate-0 transition-transform duration-300">
                    <div className="relative w-full aspect-[4/4.5] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <Image
                        src={profileData.avatar}
                        alt={profileData.name}
                        fill
                        className="object-cover object-top"
                        sizes="280px"
                      />
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/75 text-white text-[10px] font-mono font-bold backdrop-blur-xs">
                        <Camera className="w-3 h-3 text-amber-300" />
                        <span>SNAP // 2026</span>
                      </span>
                    </div>

                    <div className="pt-4 space-y-1 text-center">
                      <p className="text-sm font-black text-slate-900 dark:text-white tracking-tight">
                        Sivakasi &rarr; Production
                      </p>
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        @0xdevprabhu &bull; Full Stack Craft
                      </p>
                    </div>
                  </div>

                  {/* Story Bento Cards Stack (7 cols) */}
                  <div className="col-span-7 flex flex-col gap-4">
                    {/* Card 1: Currently Building */}
                    <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/85 dark:border-slate-800 shadow-sm space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <span>Currently Building</span>
                        </span>
                        <Rocket
                          className="w-4 h-4"
                          style={{ color: currentColorTheme.primary }}
                        />
                      </div>
                      <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                        Hybrid Next.js &amp; Hardened LAMP Portals
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        Shipping commercial B2B catalogs, e-commerce checkouts, and AI-powered tools at{" "}
                        <strong className="text-slate-900 dark:text-white">
                          {profileData.company}
                        </strong>
                        .
                      </p>
                    </div>

                    {/* Card 2: From Sivakasi to Production */}
                    <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/85 dark:border-slate-800 shadow-sm space-y-2">
                      <div className="flex items-center justify-between">
                        <span
                          className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase tracking-wider"
                          style={{ color: currentColorTheme.primary }}
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>The Journey</span>
                        </span>
                        <Flame className="w-4 h-4 text-amber-500" />
                      </div>
                      <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                        From Sivakasi Classrooms to Live SaaS
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        Started with B.E. CSE curiosity, honed through AI/ML &amp; Full Stack internships, and now turning local industrial &amp; startup ideas into fast web software.
                      </p>
                    </div>

                    {/* Card 3: Coffee-to-Code Ratio & Fun Telemetry */}
                    <div
                      className="p-5 rounded-3xl text-white shadow-md flex items-center justify-between gap-4"
                      style={{
                        background: `linear-gradient(135deg, ${currentColorTheme.primary}, ${currentColorTheme.dark})`,
                      }}
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-white/80 block">
                          Coffee-to-Code Ratio
                        </span>
                        <p className="text-lg font-black leading-tight">
                          3 Filter Coffees : 1 Clean Deploy
                        </p>
                        <p className="text-[11px] text-white/85">
                          Powered by lo-fi beats, Stockfish chess &amp; pixel-perfect CSS.
                        </p>
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                        <Coffee className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ================= MOBILE VIEW (< lg): Segmented Pill Switch (Bio | JSON | Terminal) ================= */}
        <div className="lg:hidden space-y-4">
          {/* Segmented Pill Switcher */}
          <div
            role="tablist"
            aria-label="Mobile About View"
            className="grid grid-cols-3 p-1 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/85 dark:border-slate-800 shadow-xs"
          >
            {(
              [
                { id: "bio", label: "Bio", Icon: User },
                { id: "json", label: "JSON", Icon: Code2 },
                { id: "terminal", label: "Terminal", Icon: Terminal },
              ] as const
            ).map(({ id, label, Icon }) => {
              const isSelected = mobileTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setMobileTab(id)}
                  className={`relative z-10 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                    isSelected
                      ? "text-white"
                      : "text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="about-mobile-tab"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl -z-10 shadow-sm"
                      style={{ backgroundColor: currentColorTheme.primary }}
                    />
                  )}
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {/* Single Compact Card Slot */}
          <AnimatePresence mode="wait" initial={false}>
            {mobileTab === "bio" && (
              <motion.div
                key="mobile-tab-bio"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-lg p-5 space-y-4"
              >
                {/* Compact Portrait + Title Row */}
                <div className="flex items-center gap-3.5">
                  <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shrink-0">
                    <Image
                      src={profileData.avatar}
                      alt={profileData.name}
                      fill
                      className="object-cover object-top"
                      sizes="56px"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                      Full Stack &amp;{" "}
                      <span style={{ color: currentColorTheme.primary }}>
                        Freelancer
                      </span>
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      @0xdevprabhu &bull; {profileData.company}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Engineering reliable LAMP &amp; Next.js apps, e-commerce stores, and AI solutions from{" "}
                  <strong className="text-slate-900 dark:text-white">Sivakasi</strong> to worldwide clients.
                </p>

                {/* Fun Mini Story Chips */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/60">
                    <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 block">
                      NOW BUILDING
                    </span>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      Next.js + AI SaaS
                    </span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/60">
                    <span
                      className="text-[10px] font-mono font-bold block"
                      style={{ color: currentColorTheme.primary }}
                    >
                      FUEL RATIO
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                      <Coffee
                        className="w-3.5 h-3.5 shrink-0"
                        style={{ color: currentColorTheme.primary }}
                      />
                      <span>3 Coffee : 1 Ship</span>
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <Link
                    href="#contact"
                    className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold text-white shadow-md"
                    style={{
                      background: `linear-gradient(135deg, ${currentColorTheme.accent}, ${currentColorTheme.primary})`,
                    }}
                  >
                    <span>Let&apos;s Connect</span>
                    <Send className="w-3.5 h-3.5" />
                  </Link>

                  <div
                    className="inline-flex items-center rounded-full bg-white dark:bg-slate-900 border-[1.5px] overflow-hidden"
                    style={{ borderColor: `${currentColorTheme.primary}85` }}
                  >
                    <a
                      href={profileData.resumePath}
                      download="Prabhu_P_FullStack_Resume.pdf"
                      className="inline-flex items-center gap-1.5 pl-3.5 pr-2.5 py-2 text-xs font-bold text-slate-800 dark:text-slate-100"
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
                      className="pl-2 pr-3 py-2 text-slate-500 dark:text-slate-300"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {mobileTab === "json" && (
              <motion.div
                key="mobile-tab-json"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="rounded-3xl overflow-hidden bg-[#0e1326] border border-slate-700/80 shadow-xl"
              >
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#151b33] border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-1 font-mono text-[11px] text-slate-200">
                      developer_profile.json
                    </span>
                  </div>
                  <FileCode2
                    className="w-3.5 h-3.5"
                    style={{ color: currentColorTheme.accent }}
                  />
                </div>

                <div className="p-4 space-y-1 font-mono text-[11.5px] overflow-x-auto">
                  {JSON_EDITOR_LINES.map(({ line, content }) => (
                    <div key={line} className="flex items-start leading-relaxed">
                      <span className="w-5 shrink-0 text-slate-600 text-[10px] select-none">
                        {line}
                      </span>
                      <pre className="whitespace-pre-wrap break-words font-mono m-0">
                        {content}
                      </pre>
                    </div>
                  ))}
                </div>

                {/* Compact Stack Strip */}
                <div className="px-4 py-3 bg-[#12172c] border-t border-slate-800 flex items-center justify-center gap-2.5 flex-wrap">
                  {FLOATING_TECH_TILES.map((tile) => (
                    <TechAppBadge
                      key={tile.name}
                      tile={tile}
                      sizeClass="w-9 h-9"
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {mobileTab === "terminal" && (
              <motion.div
                key="mobile-tab-terminal"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="rounded-3xl overflow-hidden bg-[#0e1326] border border-slate-700/80 shadow-xl flex flex-col"
              >
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#151b33] border-b border-slate-800">
                  <span className="font-mono text-[11px] text-emerald-400 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>prabhu@dev — zsh</span>
                  </span>
                  {logs.length > 0 && (
                    <button
                      type="button"
                      onClick={() => triggerAutoTypeCommand("clear")}
                      className="text-[10px] font-mono text-slate-400 hover:text-rose-300"
                    >
                      clear
                    </button>
                  )}
                </div>

                {/* Clickable Command Chips */}
                <div className="px-4 py-2.5 border-b border-slate-800/80 flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {QUICK_CLI_CHIPS.map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => triggerAutoTypeCommand(cmd)}
                      className="px-2.5 py-1 rounded-md bg-cyan-500/15 text-cyan-200 font-mono text-[11px] font-semibold border border-cyan-400/40 shrink-0 active:scale-95 transition-transform"
                    >
                      {cmd}
                    </button>
                  ))}
                </div>

                <div
                  ref={mobileTerminalBodyRef}
                  className="p-4 h-[210px] overflow-y-auto font-mono text-xs space-y-2.5"
                >
                  {logs.length === 0 ? (
                    <p className="text-slate-400 text-[11px]">
                      Tap a command chip above (e.g.{" "}
                      <span className="text-cyan-300">whoami</span>,{" "}
                      <span className="text-cyan-300">stack --top</span>,{" "}
                      <span className="text-cyan-300">hire-me</span>) or type below!
                    </p>
                  ) : (
                    logs.map((log, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <span className="text-emerald-400">$</span>
                          <span className="text-white font-medium">{log.command}</span>
                        </div>
                        <div className="pl-2.5">{log.output}</div>
                      </div>
                    ))
                  )}
                </div>

                <form
                  onSubmit={handleCommand}
                  className="flex items-center px-3.5 py-2.5 bg-[#12172c] border-t border-slate-800"
                >
                  <span className="text-emerald-400 font-mono text-xs mr-1.5 shrink-0">
                    $
                  </span>
                  <input
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    placeholder="type command..."
                    className="flex-grow min-w-0 bg-transparent text-white font-mono text-xs focus:outline-none placeholder:text-slate-600"
                    autoComplete="off"
                    spellCheck="false"
                  />
                  <button
                    type="submit"
                    className="ml-2 px-2.5 py-1 rounded-md bg-slate-800 text-slate-200 font-mono text-[11px] shrink-0"
                  >
                    Run
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
