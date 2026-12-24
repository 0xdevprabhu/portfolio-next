"use client";

import React, { useEffect, useState } from "react";
import { X, FileText, ExternalLink } from "lucide-react";
import { useTheme } from "../theme/ThemeProvider";
import { DownloadMorphCheckSvg } from "./SystemLottieSvgs";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfUrl?: string;
}

export function ResumeModal({
  isOpen,
  onClose,
  pdfUrl = "/assets/documents/Prabhu_P_Resume.pdf",
}: ResumeModalProps) {
  const { currentColorTheme } = useTheme();
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadClick = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2600);
  };

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview Modal"
      className="fixed inset-0 z-[70] flex items-center justify-center p-2.5 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[86dvh] sm:max-h-[92vh] rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden text-slate-900 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* macOS Style Window Header (Compact on Mobile, Full on Desktop) */}
        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 sm:px-5 sm:py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950/80 shrink-0">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <span
                onClick={onClose}
                className="h-3 w-3 rounded-full bg-rose-500 cursor-pointer hover:opacity-80 transition-opacity"
                title="Close"
              />
              <span className="h-3 w-3 rounded-full bg-amber-500" />
              <span className="h-3 w-3 rounded-full bg-emerald-500" />
            </div>
            <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-slate-700 dark:text-slate-300 sm:ml-2 min-w-0">
              <FileText
                className="h-3.5 w-3.5 shrink-0"
                style={{ color: currentColorTheme.primary }}
              />
              <span className="truncate">Prabhu_P_Resume.pdf</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={pdfUrl}
              download
              onClick={handleDownloadClick}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 rounded-lg text-[11px] sm:text-xs font-semibold text-white shadow-sm transition-all hover:opacity-90 whitespace-nowrap"
              style={{
                backgroundColor: downloaded ? "#10b981" : currentColorTheme.primary,
              }}
            >
              <DownloadMorphCheckSvg downloaded={downloaded} className="h-3.5 w-3.5 shrink-0" />
              <span className="sm:hidden">{downloaded ? "Saved!" : "PDF"}</span>
              <span className="hidden sm:inline">{downloaded ? "Downloaded!" : "Download PDF"}</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* PDF Frame */}
        <div className="flex-grow bg-slate-200 dark:bg-slate-950 p-1.5 sm:p-4 flex items-center justify-center min-h-[260px] sm:min-h-[400px]">
          <iframe
            src={`${pdfUrl}#toolbar=0&navpanes=0`}
            title="Prabhu P Resume"
            className="w-full h-[56dvh] sm:h-[70vh] rounded-lg border border-slate-300 dark:border-slate-800 shadow-inner bg-white"
          />
        </div>

        {/* Modal Footer (Single-Line Clean Alignment on Mobile) */}
        <div className="px-3.5 py-2.5 sm:px-5 sm:py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 flex items-center justify-between gap-3 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 shrink-0">
          <span className="truncate min-w-0 sm:hidden">Prabhu P — Resume</span>
          <span className="hidden sm:inline truncate min-w-0">
            Prabhu P — Full Stack Developer &amp; LAMP Stack Specialist
          </span>
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline flex items-center gap-1 font-medium whitespace-nowrap shrink-0"
            style={{ color: currentColorTheme.primary }}
          >
            <span>Open</span>
            <span className="hidden sm:inline">standalone</span>
            <ExternalLink className="h-3 w-3 shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
}
