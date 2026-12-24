"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PortfolioImage } from "../ui/PortfolioImage";
import { certificatesData } from "@/data/certificates";
import { Certificate } from "@/types";
import { useTheme } from "../theme/ThemeProvider";
import styles from "./CertificatesVault.module.css";
import {
  Eye,
  Download,
  ExternalLink,
  Calendar,
  Layers,
  ShieldCheck,
  Award,
  Wallet,
  ChevronDown,
  ChevronUp,
  BadgeCheck,
} from "lucide-react";

interface CertificatesSectionProps {
  onOpenCertificatePreview: (
    fileUrl: string | string[],
    title?: string,
    issuer?: string
  ) => void;
}

const CATEGORIES = [
  { id: "all", label: "All Credentials" },
  { id: "cloud", label: "Cloud & AWS" },
  { id: "frontend", label: "Frontend & React" },
  { id: "fullstack", label: "Full Stack & LAMP" },
  { id: "ai", label: "AI & Machine Learning" },
  { id: "evaluation", label: "TCS iON NQT" },
];

interface PassTheme {
  gradient: string;
  accentHex: string;
  pillText: string;
  label: string;
}

const PASS_THEMES: Record<Certificate["category"], PassTheme> = {
  cloud: {
    gradient: "linear-gradient(135deg, #0284c7 0%, #4f46e5 100%)",
    accentHex: "#0ea5e9",
    pillText: "CLOUD ARCH",
    label: "Cloud",
  },
  fullstack: {
    gradient: "linear-gradient(135deg, #059669 0%, #0d9488 100%)",
    accentHex: "#10b981",
    pillText: "FULL STACK",
    label: "Full Stack",
  },
  frontend: {
    gradient: "linear-gradient(135deg, #7c3aed 0%, #db2777 100%)",
    accentHex: "#8b5cf6",
    pillText: "FRONTEND UI",
    label: "Frontend",
  },
  ai: {
    gradient: "linear-gradient(135deg, #d97706 0%, #ea580c 100%)",
    accentHex: "#f59e0b",
    pillText: "AI / ML LAB",
    label: "AI & ML",
  },
  evaluation: {
    gradient: "linear-gradient(135deg, #e11d48 0%, #be123c 100%)",
    accentHex: "#f43f5e",
    pillText: "NQT SCORE",
    label: "Evaluation",
  },
};

function VerifiedStamp({ accentHex }: { accentHex: string }) {
  return (
    <div
      className={`${styles.verifiedSealBadge} inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[9px] font-mono font-extrabold uppercase tracking-widest -rotate-2 shadow-sm select-none`}
      style={{
        borderColor: `${accentHex}55`,
        backgroundColor: `${accentHex}14`,
        color: accentHex,
      }}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0"
        aria-hidden="true"
      >
        <path
          className={styles.sealRing}
          d="M12 2L14.8 4.2L18.4 4L19.6 7.4L22.5 9.6L21.3 13L22.5 16.4L19.6 18.6L18.4 22L14.8 21.8L12 24L9.2 21.8L5.6 22L4.4 18.6L1.5 16.4L2.7 13L1.5 9.6L4.4 7.4L5.6 4L9.2 4.2L12 2Z"
          fill={`${accentHex}28`}
          stroke={accentHex}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          className={styles.sealCheck}
          d="M8.5 12.6L11 15.1L16 9.8"
          stroke={accentHex}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>Verified Seal</span>
    </div>
  );
}

interface HoloCertificateCardProps {
  cert: Certificate;
  idx: number;
  isFeaturedVault: boolean;
  primaryColor: string;
  onOpenPreview: (fileUrl: string | string[], title?: string, issuer?: string) => void;
}

function HoloCertificateCard({
  cert,
  idx,
  isFeaturedVault,
  primaryColor,
  onOpenPreview,
}: HoloCertificateCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const passTheme = PASS_THEMES[cert.category];
  const files =
    cert.fileUrls && cert.fileUrls.length > 0 ? cert.fileUrls : cert.fileUrl;
  const slideCount = cert.fileUrls?.length || 1;
  const serial = `PASS-${String(idx + 1).padStart(2, "0")}`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;

    // Subtle 3D tilt (+/- 5.5 deg)
    const ry = ((x - rect.width / 2) / (rect.width / 2)) * 5.5;
    const rx = -((y - rect.height / 2) / (rect.height / 2)) * 4.5;

    el.style.setProperty("--px", `${px.toFixed(1)}%`);
    el.style.setProperty("--py", `${py.toFixed(1)}%`);
    el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--px", "50%");
    el.style.setProperty("--py", "50%");
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${styles.holoCard} group relative rounded-[26px] overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.16)] hover:shadow-[0_28px_56px_-18px_rgba(15,23,42,0.28)] flex flex-col ${
        isFeaturedVault ? "md:col-span-2 lg:flex-row" : ""
      }`}
    >
      {/* Holographic Iridescent Foil + Security Micro-Stripe + Diagonal Sweep Layers */}
      <div className={styles.holoMicroPattern} aria-hidden="true" />
      <div className={styles.holoFoilLayer} aria-hidden="true" />
      <div className={styles.holoSweepLine} aria-hidden="true" />

      {/* Left / Top Pass Visual Window */}
      <div
        className={`relative flex flex-col bg-slate-100 dark:bg-slate-950 border-b border-slate-200/70 dark:border-slate-800/80 overflow-hidden ${
          isFeaturedVault ? "lg:w-[49%] lg:border-b-0 lg:border-r shrink-0" : "w-full"
        }`}
      >
        {/* Metallic Pass Header Strip */}
        <div
          className="relative h-9 px-4 flex items-center justify-between text-white z-20"
          style={{ background: passTheme.gradient }}
        >
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-extrabold tracking-widest uppercase">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{passTheme.pillText}</span>
          </span>
          <span className="text-[10px] font-mono font-bold bg-black/20 px-2 py-0.5 rounded-full backdrop-blur-[2px]">
            {serial}
          </span>
        </div>

        {/* Certificate Image Window with Corner Registration Ticks */}
        <div
          onClick={() => onOpenPreview(files, cert.title, cert.issuer)}
          className={`relative w-full overflow-hidden cursor-pointer bg-slate-200/60 dark:bg-slate-800/60 ${
            isFeaturedVault ? "h-52 sm:h-56 lg:h-full lg:min-h-[255px]" : "h-48"
          }`}
        >
          {slideCount > 1 && (
            <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/90 text-white text-[10px] font-mono font-bold border border-white/20 shadow-md">
              <Layers className="h-3 w-3" />
              <span>{slideCount} Slides</span>
            </div>
          )}

          {/* Subtle Corner Pass Crosshairs */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-white/60 z-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 left-2.5 w-3 h-3 border-b-2 border-l-2 border-white/60 z-20"
          />

          <PortfolioImage
            src={cert.thumbnailUrl}
            alt={cert.title}
            fill
            loading="eager"
            className="object-cover object-top transition-transform duration-300 ease-out md:group-hover:scale-105"
            sizes={
              isFeaturedVault
                ? "(max-width: 768px) 90vw, (max-width: 1200px) 75vw, 50vw"
                : "(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 33vw"
            }
          />

          {/* Hover Inspect Pill */}
          <div className="absolute inset-0 bg-slate-950/55 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center p-4 z-20">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 dark:bg-slate-900/95 text-xs font-bold text-slate-900 dark:text-white shadow-xl translate-y-2 group-hover:translate-y-0 transition-transform duration-200">
              <Eye className="h-4 w-4" style={{ color: passTheme.accentHex }} />
              <span>
                {slideCount > 1 ? `Inspect All ${slideCount} Slides` : "Inspect Credential"}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Right / Bottom Pass Metadata & Stamp */}
      <div className="relative z-20 p-5 sm:p-6 flex-grow flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2.5 flex-wrap">
            <VerifiedStamp accentHex={passTheme.accentHex} />
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 dark:text-slate-400 shrink-0">
              <Calendar className="h-3 w-3" />
              {cert.date}
            </span>
          </div>

          <span
            className="block text-[10.5px] font-bold uppercase tracking-wider truncate mb-1"
            style={{ color: passTheme.accentHex }}
          >
            {cert.issuer}
          </span>

          <h3
            className={`font-extrabold text-slate-900 dark:text-white leading-snug transition-colors ${
              isFeaturedVault ? "text-lg sm:text-xl" : "text-base"
            }`}
          >
            {cert.title}
          </h3>

          <p
            className={`text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed ${
              isFeaturedVault ? "line-clamp-4" : "line-clamp-3"
            }`}
          >
            {cert.description}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onOpenPreview(files, cert.title, cert.issuer)}
            className="inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
            style={{ color: primaryColor }}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>{slideCount > 1 ? `Preview (${slideCount})` : "Preview Pass"}</span>
          </button>

          <div className="flex items-center gap-1.5">
            {cert.verifiedUrl && (
              <a
                href={cert.verifiedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:text-primary transition-colors"
                title="Verify credential externally"
              >
                <span>Verify</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            <a
              href={cert.fileUrl}
              download
              className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-primary transition-colors"
              title="Download certificate"
            >
              <Download className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CertificatesSection({
  onOpenCertificatePreview,
}: CertificatesSectionProps) {
  const { currentColorTheme } = useTheme();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [expandedPassId, setExpandedPassId] = useState<string | null>(
    certificatesData[0]?.id ?? null
  );

  const filteredCerts =
    activeCategory === "all"
      ? certificatesData
      : certificatesData.filter((c) => c.category === activeCategory);

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    const nextList =
      catId === "all"
        ? certificatesData
        : certificatesData.filter((c) => c.category === catId);
    setExpandedPassId(nextList[0]?.id ?? null);
  };

  return (
    <section
      id="certifications"
      className="contain-section py-20 px-4 sm:px-6 lg:px-8 w-full max-w-full overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-primary/10"
            style={{ color: currentColorTheme.primary }}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Verified Vault</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-3">
            Certifications &amp; Verified Credentials
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2">
            Hover passes on desktop for holographic foil tilt, or tap any pass in your mobile Wallet Stack.
          </p>
          <div
            className="h-1 w-12 mx-auto rounded-full mt-3"
            style={{ backgroundColor: currentColorTheme.primary }}
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center sm:justify-center gap-2 overflow-x-auto sm:overflow-visible sm:flex-wrap pb-2 mb-7 sm:mb-10 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-all active:scale-95 ${
                  isSelected
                    ? "text-white shadow-sm"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
                style={
                  isSelected ? { backgroundColor: currentColorTheme.primary } : undefined
                }
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* ================= DESKTOP: 3D Holographic Foil Pass Grid ================= */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert, idx) => (
            <HoloCertificateCard
              key={cert.id}
              cert={cert}
              idx={idx}
              isFeaturedVault={idx === 0 && filteredCerts.length >= 3}
              primaryColor={currentColorTheme.primary}
              onOpenPreview={onOpenCertificatePreview}
            />
          ))}
        </div>

        {/* ================= MOBILE: Interactive Apple Wallet Stack ================= */}
        <div className="md:hidden">
          {/* Wallet Stack Header Bar */}
          <div className="flex items-center justify-between mb-4 px-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
              <Wallet
                className="h-4 w-4"
                style={{ color: currentColorTheme.primary }}
              />
              <span>Credential Wallet ({filteredCerts.length})</span>
            </span>

            <button
              type="button"
              onClick={() =>
                setExpandedPassId((prev) =>
                  prev ? null : filteredCerts[0]?.id ?? null
                )
              }
              className="text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            >
              {expandedPassId ? "Collapse Stack" : "Open Top Pass"}
            </button>
          </div>

          {/* Overlapping Vertical Wallet Stack */}
          <div className="relative flex flex-col pb-2">
            {filteredCerts.map((cert, idx) => {
              const passTheme = PASS_THEMES[cert.category];
              const isExpanded = expandedPassId === cert.id;
              const files =
                cert.fileUrls && cert.fileUrls.length > 0
                  ? cert.fileUrls
                  : cert.fileUrl;
              const slideCount = cert.fileUrls?.length || 1;
              const serial = `#${String(idx + 1).padStart(2, "0")}`;

              // Overlap spacing: previous expanded card leaves space below; stacked cards tuck cleanly underneath
              const prevCert = idx > 0 ? filteredCerts[idx - 1] : null;
              const prevExpanded = prevCert ? expandedPassId === prevCert.id : false;

              return (
                <motion.div
                  key={cert.id}
                  layout
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  style={{ zIndex: isExpanded ? 30 + idx : idx + 1 }}
                  className={`relative rounded-[24px] overflow-hidden border border-white/25 dark:border-slate-700/80 shadow-[0_-10px_28px_-10px_rgba(15,23,42,0.32)] bg-white dark:bg-slate-900 ${
                    idx === 0
                      ? "mt-0"
                      : prevExpanded
                        ? "mt-4"
                        : "-mt-4"
                  }`}
                >
                  {/* Pass Header Bar — Always Visible in Wallet Stack */}
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedPassId((prev) =>
                        prev === cert.id ? null : cert.id
                      )
                    }
                    aria-expanded={isExpanded}
                    className="w-full text-left px-4 py-3.5 text-white flex items-center justify-between gap-3 active:opacity-95 transition-opacity"
                    style={{ background: passTheme.gradient }}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono font-extrabold bg-black/20 px-2 py-0.5 rounded-full">
                          {serial} &bull; {passTheme.pillText}
                        </span>
                        <span className="text-[10px] font-medium text-white/85 truncate">
                          {cert.date}
                        </span>
                      </div>
                      <h3 className="text-sm font-extrabold leading-snug truncate">
                        {cert.title}
                      </h3>
                      <p className="text-[11px] text-white/85 truncate mt-0.5">
                        {cert.issuer}
                      </p>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </button>

                  {/* Expanded Wallet Pass Details */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="wallet-body"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="p-4 space-y-3.5 bg-white dark:bg-slate-900">
                          {/* Preview Thumbnail */}
                          <div
                            onClick={() =>
                              onOpenCertificatePreview(
                                files,
                                cert.title,
                                cert.issuer
                              )
                            }
                            className="relative w-full h-44 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 cursor-pointer"
                          >
                            {slideCount > 1 && (
                              <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-900/90 text-white text-[10px] font-mono font-bold">
                                <Layers className="w-3 h-3" />
                                <span>{slideCount} Slides</span>
                              </div>
                            )}
                            <PortfolioImage
                              src={cert.thumbnailUrl}
                              alt={cert.title}
                              fill
                              loading="eager"
                              className="object-cover object-top"
                              sizes="92vw"
                            />
                          </div>

                          {/* Stamp & Description */}
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <VerifiedStamp accentHex={passTheme.accentHex} />
                              <span className="text-[11px] font-mono text-slate-400">
                                Tap Preview to zoom
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                              {cert.description}
                            </p>
                          </div>

                          {/* Thumb-Friendly Wallet Action Buttons */}
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() =>
                                onOpenCertificatePreview(
                                  files,
                                  cert.title,
                                  cert.issuer
                                )
                              }
                              className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-transform"
                              style={{ background: passTheme.gradient }}
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>
                                {slideCount > 1
                                  ? `Preview (${slideCount})`
                                  : "Preview Pass"}
                              </span>
                            </button>

                            {cert.verifiedUrl && (
                              <a
                                href={cert.verifiedUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="py-2.5 px-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1 active:scale-95 transition-transform"
                              >
                                <span>Verify</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}

                            <a
                              href={cert.fileUrl}
                              download
                              aria-label={`Download ${cert.title}`}
                              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 active:scale-95 transition-transform"
                            >
                              <Download className="w-4 h-4" />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
