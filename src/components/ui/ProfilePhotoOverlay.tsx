"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { profileData } from "@/data/profile";
import { useTheme } from "../theme/ThemeProvider";
import { navigateToSection } from "@/lib/scrollSpy";
import { WhatsAppIcon } from "./BrandIcons";
import { X, MapPin, Send, Linkedin, Github } from "lucide-react";

interface ProfilePhotoOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProfilePhotoOverlay({
  isOpen,
  onClose,
}: ProfilePhotoOverlayProps) {
  const { currentColorTheme } = useTheme();

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Prabhu P Profile Photo"
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[335px] sm:max-w-[390px] space-y-3.5 animate-slideUp"
      >
        {/* Cinematic Floating Portrait Poster Card */}
        <div
          className="relative rounded-[28px] overflow-hidden bg-slate-900 border border-white/15 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.8)]"
          style={{
            boxShadow: `0 28px 75px -16px rgba(0, 0, 0, 0.85), 0 0 0 1.5px ${currentColorTheme.primary}55`,
          }}
        >
          {/* Top Floating Status & Close Controls */}
          <div className="absolute top-3.5 inset-x-3.5 z-20 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/65 border border-white/15 text-[11px] font-bold text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>Available</span>
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo preview"
              className="w-9 h-9 rounded-full bg-slate-950/65 hover:bg-slate-900 border border-white/20 text-white flex items-center justify-center transition-transform active:scale-90"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Large Portrait Frame */}
          <div className="relative w-full aspect-[4/4.4] bg-slate-800 overflow-hidden">
            <Image
              src={profileData.avatar}
              alt={`${profileData.name} - Full Stack Developer`}
              fill
              priority
              sizes="(max-width: 640px) 340px, 400px"
              className="object-cover object-top"
            />
            <span aria-hidden="true" className="shine-sweep-soft" />
            <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent pointer-events-none" />
          </div>

          {/* Overlay Identity Footer */}
          <div className="absolute bottom-0 inset-x-0 z-20 p-5 text-white">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-xl sm:text-2xl font-black tracking-tight leading-none">
                Prabhu P.
              </h3>
              <span
                className="px-2 py-0.5 rounded-full text-[10.5px] font-mono font-bold text-white border border-white/20"
                style={{ backgroundColor: `${currentColorTheme.primary}cc` }}
              >
                @0xdevprabhu
              </span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-200 mt-1.5">
              Full Stack Developer &amp; LAMP Architect
            </p>
            <p className="text-[11px] text-slate-300/90 mt-1 flex items-center gap-1">
              <MapPin
                className="w-3 h-3 shrink-0"
                style={{ color: currentColorTheme.accent }}
              />
              <span>{profileData.location}</span>
            </p>
          </div>
        </div>

        {/* 1-Tap Quick Action Pill Bar Below Photo */}
        <div className="p-2 rounded-full bg-slate-900/95 border border-white/15 shadow-xl flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 pl-1">
            <a
              href="https://www.linkedin.com/in/0xdevprabhu"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#0A66C2] text-white flex items-center justify-center transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/0xdevprabhu"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-slate-700 text-white flex items-center justify-center transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={profileData.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#25D366] text-white flex items-center justify-center transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              navigateToSection("#contact", true);
            }}
            className="relative overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white shadow-md active:scale-95 transition-transform"
            style={{
              background: `linear-gradient(135deg, ${currentColorTheme.accent}, ${currentColorTheme.primary})`,
            }}
          >
            <span aria-hidden="true" className="shine-sweep" />
            <span className="relative z-10">Let&apos;s Talk</span>
            <Send className="w-3.5 h-3.5 relative z-10" />
          </button>
        </div>
      </div>
    </div>
  );
}
