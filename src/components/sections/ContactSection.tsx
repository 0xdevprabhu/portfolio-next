"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profileData } from "@/data/profile";
import { useTheme } from "../theme/ThemeProvider";
import { OfferFolderUpload } from "../ui/OfferFolderUpload";
import { MonkeyContactAvatar } from "../ui/MonkeyContactAvatar";
import { WhatsAppIcon } from "../ui/BrandIcons";
import {
  AvailabilityClockSvg,
  LocationPinRadarSvg,
  PaperPlaneSendingSvg,
  SuccessCheckBurstSvg,
} from "../ui/ContactLottieSvgs";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Linkedin,
  Github,
  Instagram,
  Youtube,
  Sparkles,
  Copy,
  Check,
  Clock,
  Rocket,
  Briefcase,
  Globe,
  Cpu,
  Handshake,
  ArrowUpRight,
  ShieldCheck,
  Eye,
  EyeOff,
} from "lucide-react";

type ContactMode = "message" | "offer";

interface IntentPreset {
  id: string;
  label: string;
  subject: string;
  message: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const INTENT_PRESETS: IntentPreset[] = [
  {
    id: "freelance",
    label: "Freelance Website",
    Icon: Globe,
    subject: "Freelance Web Project Inquiry",
    message:
      "Hi Prabhu, I'd like to discuss building a custom website / web application. Here are my project goals and timeline:",
  },
  {
    id: "fulltime",
    label: "Full-Time Role",
    Icon: Briefcase,
    subject: "Full-Stack Developer Opportunity",
    message:
      "Hi Prabhu, we reviewed your portfolio and would love to discuss a Full Stack Developer role with our team:",
  },
  {
    id: "aimvp",
    label: "AI / SaaS MVP",
    Icon: Cpu,
    subject: "AI / SaaS MVP Development",
    message:
      "Hi Prabhu, we are building an AI-powered SaaS product and need an architect for Next.js + backend integration:",
  },
  {
    id: "network",
    label: "Just Networking",
    Icon: Handshake,
    subject: "Hello from your portfolio!",
    message:
      "Hey Prabhu! Loved exploring your portfolio. Would love to connect and chat about web engineering:",
  },
];

const SERVICE_TO_INTENT: Record<string, string> = {
  "Custom Websites": "freelance",
  "E-Commerce Stores": "freelance",
  "B2B / Fireworks Portals": "freelance",
  "Next.js & PHP Apps": "fulltime",
  "AI Integration & SEO": "aimvp",
};

const MAX_OFFER_BYTES = 5 * 1024 * 1024;

export function ContactSection() {
  const { currentColorTheme } = useTheme();

  // Mode Switcher: "message" | "offer"
  const [activeMode, setActiveMode] = useState<ContactMode>("message");

  // Contact Form State
  const [selectedIntentId, setSelectedIntentId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  // Offer Letter Form State
  const [hrEmail, setHrEmail] = useState("");
  const [offerFile, setOfferFile] = useState<File | null>(null);
  const [isOfferSubmitting, setIsOfferSubmitting] = useState(false);
  const [offerStatus, setOfferStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  // Micro-interactions: Copy Email, Live IST Time, Monkey Mascot
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [istTime, setIstTime] = useState<string>("");
  const [isMonkeyBlind, setIsMonkeyBlind] = useState(false);
  const [isFormFocused, setIsFormFocused] = useState(false);

  const formCardRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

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
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  const triggerCelebrationConfetti = async () => {
    try {
      const confettiModule = await import("canvas-confetti");
      const confetti = confettiModule.default;
      confetti({
        particleCount: 70,
        spread: 75,
        origin: { y: 0.7 },
        colors: ["#10b981", "#34d399", "#fbbf24", currentColorTheme.primary],
      });
    } catch {
      // Non-critical visual enhancement
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  const handleSelectIntent = (preset: IntentPreset, shouldFocus = false) => {
    const wasAutoFilled =
      formData.message.trim() === "" ||
      INTENT_PRESETS.some((p) => p.message === formData.message);

    setActiveMode("message");
    setSelectedIntentId(preset.id);
    setSubmitStatus({ type: null, message: "" });

    setFormData((prev) => ({
      ...prev,
      subject: preset.subject,
      message: wasAutoFilled ? preset.message : prev.message,
    }));

    if (shouldFocus) {
      formCardRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      setTimeout(() => nameInputRef.current?.focus(), 250);
    }
  };

  const handleServiceChipClick = (service: string) => {
    const intentId = SERVICE_TO_INTENT[service] || "freelance";
    const preset = INTENT_PRESETS.find((p) => p.id === intentId) || INTENT_PRESETS[0];
    setActiveMode("message");
    setSelectedIntentId(preset.id);

    const wasAutoFilled =
      formData.message.trim() === "" ||
      INTENT_PRESETS.some((p) => p.message === formData.message) ||
      formData.message.startsWith("Hi Prabhu, I'm interested in ");

    setFormData((prev) => ({
      ...prev,
      subject: `${service} — Project Inquiry`,
      message: wasAutoFilled
        ? `Hi Prabhu, I'm interested in ${service}. Let's discuss scope, timeline, and next steps:`
        : prev.message,
    }));

    formCardRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    setTimeout(() => nameInputRef.current?.focus(), 250);
  };

  const handleOfferFileSelect = (file: File) => {
    setOfferStatus({ type: null, message: "" });
    const ext = file.name.split(".").pop()?.toLowerCase();
    if (!ext || !["pdf", "doc", "docx"].includes(ext)) {
      setOfferStatus({
        type: "error",
        message: "Unsupported file format. Please upload a .pdf, .doc, or .docx document.",
      });
      return;
    }
    if (file.size > MAX_OFFER_BYTES) {
      setOfferStatus({
        type: "error",
        message: "File exceeds the 5MB limit. Please compress or upload a smaller document.",
      });
      return;
    }
    setOfferFile(file);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok && data.status === "success") {
        setSubmitStatus({
          type: "success",
          message: data.message || "Message sent successfully! I'll reply shortly.",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
        setSelectedIntentId(null);
        setIsMonkeyBlind(false);
      } else {
        setSubmitStatus({
          type: "error",
          message: data.message || "Failed to send message.",
        });
      }
    } catch {
      setSubmitStatus({
        type: "error",
        message: "Network error occurred. Please try again or email directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOfferSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!offerFile) {
      setOfferStatus({
        type: "error",
        message: "Please attach your Offer Letter document (PDF/Word).",
      });
      return;
    }

    setIsOfferSubmitting(true);
    setOfferStatus({ type: null, message: "" });

    try {
      const data = new FormData();
      data.append("is_offer", "yes");
      data.append("hr_email", hrEmail);
      data.append("offer_file", offerFile);

      const res = await fetch("/api/contact", {
        method: "POST",
        body: data,
      });

      const result = await res.json();
      if (res.ok && result.status === "success") {
        setOfferStatus({
          type: "success",
          message: "Offer letter uploaded! Prabhu has been alerted for top-priority review.",
        });
        setHrEmail("");
        setOfferFile(null);
        triggerCelebrationConfetti();
      } else {
        setOfferStatus({
          type: "error",
          message: result.message || "Upload failed. Please check file format and size.",
        });
      }
    } catch {
      setOfferStatus({
        type: "error",
        message: "Failed to upload offer letter. Please email directly.",
      });
    } finally {
      setIsOfferSubmitting(false);
    }
  };

  const isOfferMode = activeMode === "offer";

  return (
    <section
      id="contact"
      className={`contain-section relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 w-full max-w-full overflow-hidden transition-colors duration-500 ${
        isOfferMode
          ? "bg-gradient-to-b from-emerald-50/60 via-white to-amber-50/40 dark:from-emerald-950/20 dark:via-slate-950 dark:to-slate-900/60"
          : "bg-slate-50/60 dark:bg-slate-900/40"
      }`}
    >
      {/* Mode-Reactive Ambient Radial Aura (Zero-blur CSS) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full transition-all duration-700"
          style={{
            opacity: isOfferMode ? 0.22 : 0.14,
            background: isOfferMode
              ? "radial-gradient(circle, #10b981 0%, transparent 68%)"
              : `radial-gradient(circle, ${currentColorTheme.primary} 0%, transparent 68%)`,
          }}
        />
        <div
          className="absolute -bottom-24 -left-24 w-[380px] h-[380px] rounded-full transition-all duration-700"
          style={{
            opacity: isOfferMode ? 0.18 : 0.12,
            background: isOfferMode
              ? "radial-gradient(circle, #f59e0b 0%, transparent 68%)"
              : `radial-gradient(circle, ${currentColorTheme.accent} 0%, transparent 68%)`,
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full transition-colors"
            style={{
              backgroundColor: isOfferMode ? "rgba(16, 185, 129, 0.12)" : `${currentColorTheme.primary}15`,
              color: isOfferMode ? "#059669" : currentColorTheme.primary,
            }}
          >
            {isOfferMode ? (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>VIP Recruiter Fast-Track</span>
              </>
            ) : (
              <span>Get in Touch</span>
            )}
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-3 tracking-tight">
            {isOfferMode
              ? "Ready to Make It Official?"
              : "Contact Me & Start a Project"}
          </h2>

          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2">
            {isOfferMode ? (
              <>
                Skip multi-week screening loops — drop your{" "}
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  Offer Letter or Role Spec
                </span>{" "}
                directly for immediate priority review.
              </>
            ) : (
              <>
                Looking for a{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  freelance web developer in Sivakasi
                </span>{" "}
                or hiring a full-stack architect? Pick an intent or reach out in one tap.
              </>
            )}
          </p>

          <div
            className="h-1 w-12 mx-auto rounded-full mt-3 transition-colors duration-300"
            style={{
              backgroundColor: isOfferMode ? "#10b981" : currentColorTheme.primary,
            }}
          />
        </div>

        {/* ================= MOBILE-FIRST: 1-Tap Action Sheet ================= */}
        <div className="lg:hidden mb-6 space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              1-Tap Quick Connect
            </span>
            {istTime && (
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {istTime} IST
              </span>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {/* 1. WhatsApp Chat */}
            <a
              href={profileData.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1.5 min-h-[72px] p-3 rounded-2xl bg-emerald-500 text-white shadow-md shadow-emerald-500/20 active:scale-95 transition-transform"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span className="text-xs font-bold leading-none">WhatsApp</span>
            </a>

            {/* 2. Copy Email with instant toast state */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex flex-col items-center justify-center gap-1.5 min-h-[72px] p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white shadow-sm active:scale-95 transition-all"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-5 h-5 text-emerald-500" />
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 leading-none">
                    Copied!
                  </span>
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" style={{ color: currentColorTheme.primary }} />
                  <span className="text-xs font-bold leading-none">Copy Email</span>
                </>
              )}
            </button>

            {/* 3. Call Now */}
            <a
              href="tel:+919344095995"
              className="flex flex-col items-center justify-center gap-1.5 min-h-[72px] p-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md active:scale-95 transition-transform"
            >
              <Phone className="w-5 h-5" />
              <span className="text-xs font-bold leading-none">Call Now</span>
            </a>
          </div>
        </div>

        {/* ================= MAIN BENTO DECK (12-COL SPLIT) ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT COLUMN: Interactive Studio Card & Channels (Desktop first; secondary on Mobile below form) */}
          <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col gap-5">
            <div className="h-full p-6 sm:p-7 rounded-3xl bg-white/95 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.12)] flex flex-col justify-between gap-6">
              <div className="space-y-5">
                {/* Live Availability & Local Clock Header */}
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      Replies in ~2 hrs
                    </span>
                  </div>

                  {istTime && (
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                      <AvailabilityClockSvg className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{istTime} IST</span>
                    </div>
                  )}
                </div>

                {/* Direct Contact Action Rows */}
                <div className="space-y-3">
                  {/* Email Row with Copy + Mailto */}
                  <div className="group flex items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 hover:border-slate-300 dark:hover:border-slate-600 transition-colors">
                    <a
                      href={`mailto:${profileData.email}`}
                      className="flex items-center gap-3 min-w-0 flex-1"
                    >
                      <span
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm"
                        style={{ backgroundColor: currentColorTheme.primary }}
                      >
                        <Mail className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">
                          Direct Email
                        </span>
                        <span className="text-sm font-bold text-slate-900 dark:text-white truncate block">
                          {profileData.email}
                        </span>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      title="Copy email"
                      className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 shrink-0 transition-colors"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Phone & WhatsApp Row */}
                  <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60">
                    <a
                      href="tel:+919344095995"
                      className="flex items-center gap-3 min-w-0 flex-1"
                    >
                      <span
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm"
                        style={{ backgroundColor: currentColorTheme.primary }}
                      >
                        <Phone className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">
                          Phone &amp; WhatsApp
                        </span>
                        <span className="text-sm font-bold text-slate-900 dark:text-white block">
                          {profileData.phone}
                        </span>
                      </div>
                    </a>

                    <a
                      href={profileData.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 text-emerald-700 dark:text-emerald-300 hover:text-white text-xs font-bold flex items-center gap-1 shrink-0 transition-colors"
                    >
                      <span>Chat</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Location Row */}
                  <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60">
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm"
                      style={{ backgroundColor: currentColorTheme.primary }}
                    >
                      <LocationPinRadarSvg className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">
                        Base Location
                      </span>
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {profileData.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Interactive Service Chips (Click to pre-fill Message Form!) */}
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
                      Tap a Service to Inquire
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">auto-fills form</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "Custom Websites",
                      "E-Commerce Stores",
                      "B2B / Fireworks Portals",
                      "Next.js & PHP Apps",
                      "AI Integration & SEO",
                    ].map((service) => (
                      <button
                        key={service}
                        type="button"
                        onClick={() => handleServiceChipClick(service)}
                        className="text-[11px] font-semibold px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700 hover:border-primary hover:text-primary dark:hover:text-white transition-all active:scale-95"
                      >
                        {service}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Social Strip */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Socials
                </span>
                <div className="flex items-center gap-1.5">
                  {[
                    {
                      href: "https://www.linkedin.com/in/0xdevprabhu",
                      label: "LinkedIn",
                      Icon: Linkedin,
                      hoverBg: "hover:bg-[#0077b5]",
                    },
                    {
                      href: "https://github.com/0xdevprabhu",
                      label: "GitHub",
                      Icon: Github,
                      hoverBg: "hover:bg-slate-900 dark:hover:bg-slate-700",
                    },
                    {
                      href: "https://www.instagram.com/in__prabhu/?hl=en",
                      label: "Instagram",
                      Icon: Instagram,
                      hoverBg: "hover:bg-[#e4405f]",
                    },
                    {
                      href: "https://www.youtube.com/@PrabhuP-s9l",
                      label: "YouTube",
                      Icon: Youtube,
                      hoverBg: "hover:bg-[#ff0000]",
                    },
                    {
                      href: profileData.whatsapp,
                      label: "WhatsApp",
                      Icon: WhatsAppIcon,
                      hoverBg: "hover:bg-[#25d366]",
                    },
                  ].map(({ href, label, Icon, hoverBg }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      title={label}
                      className={`p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-white ${hoverBg} transition-all hover:-translate-y-0.5`}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Playful Mode Switcher ("Send a Message" | "Drop an Offer Letter 🚀") */}
          <div ref={formCardRef} className="order-1 lg:order-2 lg:col-span-7">
            <div
              className={`relative h-full p-5 sm:p-8 rounded-3xl border transition-all duration-500 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.14)] ${
                isOfferMode
                  ? "bg-white/95 dark:bg-slate-900/95 border-emerald-300/75 dark:border-emerald-700/60 shadow-[0_24px_54px_-20px_rgba(16,185,129,0.22)]"
                  : "bg-white/95 dark:bg-slate-900/90 border-slate-200/80 dark:border-slate-800"
              }`}
            >
              {/* Soft Internal Corner Ambient Wash (clipped safely inside rounded-3xl) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
              >
                <div
                  className="absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-20 transition-all duration-500"
                  style={{
                    background: isOfferMode
                      ? "radial-gradient(circle, #10b981 0%, transparent 70%)"
                      : `radial-gradient(circle, ${currentColorTheme.primary} 0%, transparent 70%)`,
                  }}
                />
              </div>

              {/* Playful Mode Switcher Segmented Control */}
              <div className="mb-6">
                <div
                  role="tablist"
                  aria-label="Contact Mode"
                  className="relative grid grid-cols-2 p-1.5 rounded-2xl bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/70 dark:border-slate-700/70"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeMode === "message"}
                    onClick={() => setActiveMode("message")}
                    className={`relative z-10 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                      activeMode === "message"
                        ? "text-white"
                        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {activeMode === "message" && (
                      <motion.span
                        layoutId="contact-mode-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl shadow-md -z-10"
                        style={{
                          background: `linear-gradient(135deg, ${currentColorTheme.accent}, ${currentColorTheme.primary})`,
                        }}
                      />
                    )}
                    <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span>Send a Message</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeMode === "offer"}
                    onClick={() => setActiveMode("offer")}
                    className={`relative z-10 flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                      activeMode === "offer"
                        ? "text-white"
                        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {activeMode === "offer" && (
                      <motion.span
                        layoutId="contact-mode-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 shadow-md shadow-emerald-500/30 -z-10"
                      />
                    )}
                    <Rocket className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span className="truncate">Drop Offer Letter</span>
                    <span
                      className={`hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wide ${
                        activeMode === "offer"
                          ? "bg-white/20 text-white"
                          : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                      }`}
                    >
                      VIP
                    </span>
                  </button>
                </div>
              </div>

              {/* Animated Mode Content */}
              <AnimatePresence mode="wait" initial={false}>
                {activeMode === "message" ? (
                  <motion.div
                    key="message-mode"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Interactive Monkey Mascot Header */}
                    <div className="mb-5 p-3.5 sm:p-4 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 flex items-center gap-3.5 sm:gap-4">
                      <MonkeyContactAvatar
                        isBlind={isMonkeyBlind}
                        isFocused={isFormFocused}
                        onToggleBlind={() => setIsMonkeyBlind((prev) => !prev)}
                      />

                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Studio Mascot
                          </span>
                          <button
                            type="button"
                            onClick={() => setIsMonkeyBlind((prev) => !prev)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all active:scale-95 ${
                              isMonkeyBlind
                                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
                                : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-slate-300"
                            }`}
                          >
                            {isMonkeyBlind ? (
                              <>
                                <Eye className="w-3.5 h-3.5" />
                                <span>Let Peek</span>
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-3.5 h-3.5" />
                                <span>Cover Eyes</span>
                              </>
                            )}
                          </button>
                        </div>

                        <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 leading-snug">
                          {submitStatus.type === "success"
                            ? "Message sent! Prabhu will reply soon."
                            : isSubmitting
                              ? "Delivering your message..."
                              : isMonkeyBlind
                                ? "No peeking! Writing an NDA or private budget note?"
                                : isFormFocused
                                  ? "Watching carefully — tell me what we're building!"
                                  : "Tap an intent below or start typing (click mascot to hide eyes)."}
                        </p>
                      </div>
                    </div>

                    {/* Quick Intent Chips */}
                    <div className="mb-5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Quick Intent
                        </span>
                        {selectedIntentId && (
                          <span
                            className="text-[11px] font-semibold"
                            style={{ color: currentColorTheme.primary }}
                          >
                            Template loaded ✓
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 overflow-x-auto sm:overflow-visible sm:flex-wrap pb-1 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {INTENT_PRESETS.map((preset) => {
                          const isSelected = selectedIntentId === preset.id;
                          const PresetIcon = preset.Icon;
                          return (
                            <button
                              key={preset.id}
                              type="button"
                              onClick={() => handleSelectIntent(preset, false)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 border transition-all active:scale-95 ${
                                isSelected
                                  ? "text-white border-transparent shadow-sm"
                                  : "bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                              }`}
                              style={
                                isSelected
                                  ? { backgroundColor: currentColorTheme.primary }
                                  : undefined
                              }
                            >
                              <PresetIcon className="w-3.5 h-3.5 shrink-0" />
                              <span>{preset.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <form
                      onSubmit={handleContactSubmit}
                      onFocusCapture={() => setIsFormFocused(true)}
                      onBlurCapture={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                          setIsFormFocused(false);
                        }
                      }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                          >
                            Your Name *
                          </label>
                          <input
                            id="contact-name"
                            ref={nameInputRef}
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. Alex Rivera"
                            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                          >
                            Your Email *
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="e.g. alex@company.com"
                            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          Subject *
                        </label>
                        <input
                          id="contact-subject"
                          type="text"
                          required
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          placeholder="Pick a Quick Intent above or type your subject"
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label
                            htmlFor="contact-message"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                          >
                            Message *
                          </label>
                          <button
                            type="button"
                            onClick={() => setIsMonkeyBlind((prev) => !prev)}
                            className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
                          >
                            {isMonkeyBlind ? "Show Monkey" : "Hide Monkey"}
                          </button>
                        </div>
                        <textarea
                          id="contact-message"
                          required
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder={
                            isMonkeyBlind
                              ? "Confidential mode — Mascot isn't peeking..."
                              : "Tell me about your project, role, or idea..."
                          }
                          className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 transition-all ${
                            isMonkeyBlind
                              ? "border-emerald-400/80 dark:border-emerald-600/80 focus:ring-emerald-500/40"
                              : "border-slate-200 dark:border-slate-700 focus:ring-primary/40"
                          }`}
                        />
                      </div>

                      {submitStatus.type && (
                        <div
                          className={`p-3 rounded-xl flex items-center gap-2 text-xs font-semibold ${
                            submitStatus.type === "success"
                              ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800"
                              : "bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800"
                          }`}
                        >
                          {submitStatus.type === "success" ? (
                            <SuccessCheckBurstSvg className="h-5 w-5 shrink-0" />
                          ) : (
                            <AlertCircle className="h-4 w-4 shrink-0" />
                          )}
                          <span>{submitStatus.message}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3.5 px-6 rounded-2xl text-white font-bold text-sm shadow-lg transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70"
                        style={{
                          background: `linear-gradient(135deg, ${currentColorTheme.accent}, ${currentColorTheme.primary}, ${currentColorTheme.dark})`,
                          boxShadow: `0 12px 24px -8px ${currentColorTheme.glow}`,
                        }}
                      >
                        {isSubmitting ? (
                          <>
                            <PaperPlaneSendingSvg className="w-7 h-5" />
                            <span>Sending Message...</span>
                          </>
                        ) : submitStatus.type === "success" ? (
                          <>
                            <SuccessCheckBurstSvg className="w-5 h-5" />
                            <span>Message Sent!</span>
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            <span>Send Message</span>
                          </>
                        )}
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="offer-mode"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    {/* VIP Priority Banner */}
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-amber-500/10 border border-emerald-500/25 flex items-start sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                          <span>Recruiter Express Pipeline</span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          Loved my work? Drop your official offer letter or role spec here — triggers an instant priority alert.
                        </p>
                      </div>
                      <ShieldCheck className="w-6 h-6 text-emerald-500 shrink-0 hidden sm:block" />
                    </div>

                    <form onSubmit={handleOfferSubmit} className="space-y-4">
                      {/* 3D Animated Floating Folder Dropzone */}
                      <OfferFolderUpload
                        file={offerFile}
                        onFileSelect={handleOfferFileSelect}
                        onClearFile={() => setOfferFile(null)}
                      />

                      <div>
                        <label
                          htmlFor="hr-email"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          HR / Recruiter Email *
                        </label>
                        <input
                          id="hr-email"
                          type="email"
                          required
                          value={hrEmail}
                          onChange={(e) => setHrEmail(e.target.value)}
                          placeholder="talent@company.com (for immediate reply)"
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                        />
                      </div>

                      {offerStatus.type && (
                        <div
                          className={`p-3.5 rounded-xl flex items-center gap-2 text-xs font-semibold ${
                            offerStatus.type === "success"
                              ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                              : "bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800"
                          }`}
                        >
                          {offerStatus.type === "success" ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0" />
                          ) : (
                            <AlertCircle className="h-4 w-4 shrink-0" />
                          )}
                          <span>{offerStatus.message}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isOfferSubmitting}
                        className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-600 hover:to-teal-600 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 transition-all hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70"
                      >
                        {isOfferSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Dispatching Priority Offer...</span>
                          </>
                        ) : (
                          <>
                            <Rocket className="h-4 w-4" />
                            <span>Send Offer Letter Now</span>
                          </>
                        )}
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
