"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../theme/ThemeProvider";
import { navigateToSection } from "@/lib/scrollSpy";
import { profileData } from "@/data/profile";
import {
  Search,
  Home,
  User,
  Layers,
  GraduationCap,
  Briefcase,
  Award,
  Mail,
  Copy,
  Check,
  FileText,
  Bot,
  Sun,
  Moon,
  Zap,
  Palette,
  Dices,
  Newspaper,
  CornerDownLeft,
  X,
} from "lucide-react";

interface CommandItem {
  id: string;
  group: "Navigate" | "Quick Actions";
  title: string;
  subtitle: string;
  keywords: string;
  badge?: string;
  Icon: React.ComponentType<{ className?: string }>;
  action: () => void;
}

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResumePreview?: () => void;
  onOpenChatbot?: () => void;
}

export function CommandPaletteModal({
  isOpen,
  onClose,
  onOpenResumePreview,
  onOpenChatbot,
}: CommandPaletteModalProps) {
  const router = useRouter();
  const {
    isDarkMode,
    toggleDarkMode,
    currentColorTheme,
    setIsThemeCustomizerOpen,
    isFastTrack,
    toggleFastTrack,
    randomizeTheme,
  } = useTheme();

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedToast, setCopiedToast] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const commands = useMemo<CommandItem[]>(() => {
    const jump = (href: string) => {
      onClose();
      navigateToSection(href, true);
    };

    const list: CommandItem[] = [
      {
        id: "nav-projects",
        group: "Navigate",
        title: "Jump to Projects",
        subtitle: "Production client work, AI builds & tools",
        keywords: "projects work portfolio showcase live",
        badge: "05 // WORK",
        Icon: Briefcase,
        action: () => jump("#projects"),
      },
      {
        id: "nav-skills",
        group: "Navigate",
        title: "Jump to Skills & GitHub",
        subtitle: "Interactive Stack Matrix & live GitHub graph",
        keywords: "skills tech stack php react nextjs github activity",
        badge: "03 // ARSENAL",
        Icon: Layers,
        action: () => jump("#skills"),
      },
      {
        id: "nav-experience",
        group: "Navigate",
        title: "Jump to Experience & Education",
        subtitle: "Git-Branch Career Timeline & Internships",
        keywords: "experience career timeline education degree noxlay",
        badge: "04 // JOURNEY",
        Icon: GraduationCap,
        action: () => jump("#experience"),
      },
      {
        id: "nav-certs",
        group: "Navigate",
        title: "Jump to Verified Certificates",
        subtitle: "AWS, TCS iON NQT, React & AI Credentials",
        keywords: "certificates credentials awards aws tcs",
        badge: "06 // VAULT",
        Icon: Award,
        action: () => jump("#certifications"),
      },
      {
        id: "nav-about",
        group: "Navigate",
        title: "Jump to About & Terminal",
        subtitle: "Dual-Mode Bio, JSON profile & interactive CLI",
        keywords: "about bio terminal json cli whoami",
        badge: "02 // ABOUT",
        Icon: User,
        action: () => jump("#about"),
      },
      {
        id: "nav-contact",
        group: "Navigate",
        title: "Jump to Contact / Offer Drop",
        subtitle: "Send a message or drop an HR Offer Letter",
        keywords: "contact hire offer letter email whatsapp",
        badge: "07 // CONTACT",
        Icon: Mail,
        action: () => jump("#contact"),
      },
      {
        id: "nav-home",
        group: "Navigate",
        title: "Jump to Hero Stage",
        subtitle: "Top of portfolio & Role Switcher",
        keywords: "home top hero start",
        badge: "01 // HERO",
        Icon: Home,
        action: () => jump("#home"),
      },
      {
        id: "nav-insights",
        group: "Navigate",
        title: "Read Engineering Field Notes",
        subtitle: "Architecture articles & LAMP/Next.js deep dives",
        keywords: "insights blog notes articles writing",
        badge: "/insights",
        Icon: Newspaper,
        action: () => {
          onClose();
          router.push("/insights");
        },
      },
      {
        id: "act-copy-email",
        group: "Quick Actions",
        title: copiedToast ? "Email Copied to Clipboard!" : "Copy Email Address",
        subtitle: profileData.email,
        keywords: "copy email gmail contact address",
        badge: copiedToast ? "Copied ✓" : "Clipboard",
        Icon: copiedToast ? Check : Copy,
        action: async () => {
          try {
            await navigator.clipboard.writeText(profileData.email);
            setCopiedToast(true);
            setTimeout(() => {
              setCopiedToast(false);
              onClose();
            }, 900);
          } catch {
            window.location.href = `mailto:${profileData.email}`;
            onClose();
          }
        },
      },
      {
        id: "act-fast-track",
        group: "Quick Actions",
        title: isFastTrack
          ? "Disable Fast-Track Recruiter View"
          : "Enable Fast-Track Recruiter View",
        subtitle: "Prioritize verified stats, work & resume banner",
        keywords: "fast track recruiter mode toggle",
        badge: isFastTrack ? "ON" : "OFF",
        Icon: Zap,
        action: () => {
          toggleFastTrack();
          onClose();
        },
      },
      {
        id: "act-dark-mode",
        group: "Quick Actions",
        title: isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode",
        subtitle: "Toggle global light/dark studio appearance",
        keywords: "dark light mode theme appearance",
        badge: isDarkMode ? "Dark" : "Light",
        Icon: isDarkMode ? Sun : Moon,
        action: () => {
          toggleDarkMode();
          onClose();
        },
      },
      {
        id: "act-theme-studio",
        group: "Quick Actions",
        title: "Open Theme Studio",
        subtitle: `Current: ${currentColorTheme.name}`,
        keywords: "switch theme color palette customizer",
        badge: "Studio",
        Icon: Palette,
        action: () => {
          onClose();
          setIsThemeCustomizerOpen(true);
        },
      },
      {
        id: "act-shuffle-theme",
        group: "Quick Actions",
        title: "Shuffle Accent Theme",
        subtitle: "Randomize portfolio primary & glow color",
        keywords: "randomize shuffle theme color",
        badge: "Random",
        Icon: Dices,
        action: () => {
          randomizeTheme();
        },
      },
    ];

    if (onOpenResumePreview) {
      list.splice(9, 0, {
        id: "act-resume",
        group: "Quick Actions",
        title: "Preview Resume (PDF)",
        subtitle: "Open interactive CV preview & download modal",
        keywords: "resume cv pdf download preview",
        badge: "PDF",
        Icon: FileText,
        action: () => {
          onClose();
          onOpenResumePreview();
        },
      });
    }

    if (onOpenChatbot) {
      list.splice(10, 0, {
        id: "act-chatbot",
        group: "Quick Actions",
        title: "Ask AI Portfolio Assistant",
        subtitle: "Chat with Gemini AI about Prabhu's skills & work",
        keywords: "ai chat assistant bot gemini ask",
        badge: "AI Chat",
        Icon: Bot,
        action: () => {
          onClose();
          onOpenChatbot();
        },
      });
    }

    return list;
  }, [
    copiedToast,
    currentColorTheme.name,
    isDarkMode,
    isFastTrack,
    onClose,
    onOpenChatbot,
    onOpenResumePreview,
    randomizeTheme,
    router,
    setIsThemeCustomizerOpen,
    toggleDarkMode,
    toggleFastTrack,
  ]);

  const filteredCommands = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.title.toLowerCase().includes(q) ||
        cmd.subtitle.toLowerCase().includes(q) ||
        cmd.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredCommands.length > 0 ? (prev + 1) % filteredCommands.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredCommands.length > 0
            ? (prev - 1 + filteredCommands.length) % filteredCommands.length
            : 0
        );
      } else if (e.key === "Enter" && filteredCommands[selectedIndex]) {
        e.preventDefault();
        filteredCommands[selectedIndex].action();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [filteredCommands, isOpen, onClose, selectedIndex]);

  const groups: ("Navigate" | "Quick Actions")[] = ["Quick Actions", "Navigate"];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-start justify-center pt-[10vh] sm:pt-[14vh] px-3 sm:px-6 bg-slate-950/60 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-[0_32px_80px_-16px_rgba(15,23,42,0.55)] overflow-hidden"
          >
            {/* Top Search Input */}
            <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-slate-200/80 dark:border-slate-800">
              <Search
                className="w-4 h-4 shrink-0"
                style={{ color: currentColorTheme.primary }}
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to section (e.g. projects, theme, email)..."
                className="flex-1 min-w-0 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Command Palette"
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white text-[11px] font-mono"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Command List */}
            <div className="max-h-[58vh] overflow-y-auto p-2.5 sm:p-3 space-y-3">
              {filteredCommands.length === 0 ? (
                <div className="py-10 text-center text-xs font-mono text-slate-400">
                  No matching commands for &quot;{query}&quot;
                </div>
              ) : (
                groups.map((groupName) => {
                  const groupItems = filteredCommands.filter(
                    (c) => c.group === groupName
                  );
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={groupName} className="space-y-1">
                      <div className="px-2.5 pb-1 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        {groupName}
                      </div>

                      {groupItems.map((cmd) => {
                        const globalIdx = filteredCommands.indexOf(cmd);
                        const isHighlighted = globalIdx === selectedIndex;
                        const Icon = cmd.Icon;

                        return (
                          <button
                            key={cmd.id}
                            type="button"
                            onMouseEnter={() => setSelectedIndex(globalIdx)}
                            onClick={cmd.action}
                            className={`w-full text-left px-3 py-2.5 rounded-2xl flex items-center justify-between gap-3 transition-colors ${
                              isHighlighted
                                ? "bg-slate-100 dark:bg-slate-800/90"
                                : "hover:bg-slate-50 dark:hover:bg-slate-800/50"
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-900"
                                style={
                                  isHighlighted
                                    ? {
                                        borderColor: `${currentColorTheme.primary}66`,
                                        color: currentColorTheme.primary,
                                      }
                                    : undefined
                                }
                              >
                                <Icon className="w-4 h-4" />
                              </span>
                              <div className="min-w-0">
                                <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                                  {cmd.title}
                                </p>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                  {cmd.subtitle}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              {cmd.badge && (
                                <span
                                  className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold"
                                  style={{
                                    backgroundColor: `${currentColorTheme.primary}15`,
                                    color: currentColorTheme.primary,
                                  }}
                                >
                                  {cmd.badge}
                                </span>
                              )}
                              {isHighlighted && (
                                <CornerDownLeft className="w-3.5 h-3.5 text-slate-400" />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950/70 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-[10.5px] font-mono text-slate-400">
              <div className="flex items-center gap-3">
                <span>&uarr;&darr; Navigate</span>
                <span>&crarr; Run</span>
                <span>Esc Close</span>
              </div>
              <span className="hidden sm:inline">@0xdevprabhu OS</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
