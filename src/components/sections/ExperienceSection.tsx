"use client";

import React, { useState } from "react";
import { experiences } from "@/data/experience";
import { Experience } from "@/types";
import { useTheme } from "../theme/ThemeProvider";
import {
  Briefcase,
  GraduationCap,
  Calendar,
  Eye,
  Building2,
  Layers,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  GitBranch,
  GitCommitHorizontal,
  Terminal,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import lottieStyles from "./ExperienceLottie.module.css";

interface ExperienceSectionProps {
  onOpenCertificatePreview: (
    fileUrl: string | string[],
    title?: string,
    issuer?: string
  ) => void;
}

const ROW_HEIGHT = 74;
const LANE_X: Record<Experience["type"], number> = {
  work: 22,
  internship: 46,
  education: 70,
};

const BRANCH_META: Record<
  Experience["type"],
  { branch: string; shortTag: string; colorHex: string }
> = {
  work: {
    branch: "main",
    shortTag: "main",
    colorHex: "var(--primary, #0284c7)",
  },
  internship: {
    branch: "feat/intern",
    shortTag: "intern",
    colorHex: "#10b981",
  },
  education: {
    branch: "edu/b-e-cse",
    shortTag: "edu",
    colorHex: "#f59e0b",
  },
};

function getCommitSha(id: string, idx: number): string {
  const num = (experiences.length - idx).toString(16).padStart(2, "0");
  const suffix = id.replace(/[^a-z0-9]/gi, "").slice(-2);
  return `0x${num}f${suffix}9`;
}

function getShortPeriodLabel(period: string): string {
  if (period.toLowerCase().includes("present")) return "HEAD • Now";
  if (period.toLowerCase().includes("graduated")) return "B.E. CSE";
  const match = period.match(/\b(20\d{2})\b/);
  return match ? match[1] : period;
}

export function ExperienceSection({
  onOpenCertificatePreview,
}: ExperienceSectionProps) {
  const { currentColorTheme } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  // Mobile accordion: current role (first item) open by default
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(
    experiences[0]?.id ?? null
  );

  const activeExp = experiences[activeIndex] || experiences[0];
  const total = experiences.length;
  const activeBranch = BRANCH_META[activeExp.type];

  const handleOpenCert = (exp: Experience) => {
    const files =
      exp.certificateFiles && exp.certificateFiles.length > 0
        ? exp.certificateFiles
        : exp.certificateFile
          ? [exp.certificateFile]
          : [];
    onOpenCertificatePreview(
      files,
      `${exp.role} Certification${files.length > 1 ? "s" : ""}`,
      exp.company
    );
  };

  const hasCert = (exp: Experience) =>
    Boolean(
      exp.certificateFile ||
        (exp.certificateFiles && exp.certificateFiles.length > 0)
    );

  const svgHeight = total * ROW_HEIGHT;

  // Build continuous bottom-to-top path (edu -> intern -> main/HEAD) for the travelling commit packet
  const packetPathD = (() => {
    if (total < 2) return "";
    const parts: string[] = [];
    for (let i = total - 1; i > 0; i--) {
      const fromExp = experiences[i];
      const toExp = experiences[i - 1];
      const x1 = LANE_X[fromExp.type];
      const y1 = i * ROW_HEIGHT + ROW_HEIGHT / 2;
      const x2 = LANE_X[toExp.type];
      const y2 = (i - 1) * ROW_HEIGHT + ROW_HEIGHT / 2;
      const midY = (y1 + y2) / 2;
      if (i === total - 1) {
        parts.push(`M ${x1} ${y1}`);
      }
      parts.push(`C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`);
    }
    return parts.join(" ");
  })();

  return (
    <section
      id="experience"
      className="contain-section py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/50 dark:bg-slate-900/40 w-full max-w-full overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-primary/10"
            style={{ color: currentColorTheme.primary }}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>My Journey</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-3">
            Experience &amp; Education
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2">
            Explore the career commit graph on desktop, or expand each milestone along the vertical timeline on mobile.
          </p>
          <div
            className="h-1 w-12 mx-auto rounded-full mt-3"
            style={{ backgroundColor: currentColorTheme.primary }}
          />
        </div>

        {/* ================= DESKTOP: Interactive Git-Branch Timeline + Commit Inspector ================= */}
        <div className="hidden md:block">
          <div className="rounded-[28px] bg-white/95 dark:bg-slate-900/95 border border-slate-200/85 dark:border-slate-800 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.18)] overflow-hidden">
            {/* Top Git CLI Header Bar */}
            <div className="px-6 py-3.5 bg-slate-950 text-slate-200 border-b border-slate-800 flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/85" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" />
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                  <Terminal
                    className="w-3.5 h-3.5"
                    style={{ color: currentColorTheme.accent }}
                  />
                  <span>git log --graph --all --career</span>
                </div>
              </div>

              {/* Branch Legend */}
              <div className="flex items-center gap-3 text-[11px] font-mono">
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: currentColorTheme.primary }}
                  />
                  <span>main</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span>feat/intern</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span>edu/b-e-cse</span>
                </span>
                <span className="pl-2 border-l border-slate-800 text-slate-400">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* Split Graph + Commit Inspector Grid */}
            <div className="grid grid-cols-12">
              {/* LEFT (5 cols): Interactive SVG Git Commit Graph */}
              <div className="col-span-5 bg-slate-50/75 dark:bg-slate-950/60 border-r border-slate-200/80 dark:border-slate-800 p-3 lg:p-4">
                <div className="relative flex" style={{ height: `${svgHeight}px` }}>
                  {/* SVG Multi-Branch Commit Graph Rail */}
                  <svg
                    width="88"
                    height={svgHeight}
                    viewBox={`0 0 88 ${svgHeight}`}
                    className="shrink-0 overflow-visible select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    {/* Faint Main Trunk Guideline (Draws on Scroll) */}
                    <motion.line
                      x1={LANE_X.work}
                      y1={ROW_HEIGHT / 2}
                      x2={LANE_X.work}
                      y2={svgHeight - ROW_HEIGHT / 2}
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                      className="text-slate-300 dark:text-slate-700"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                    />

                    {/* Continuous Internship Lane Spine (Draws on Scroll) */}
                    <motion.line
                      x1={LANE_X.internship}
                      y1={1 * ROW_HEIGHT + ROW_HEIGHT / 2}
                      x2={LANE_X.internship}
                      y2={5 * ROW_HEIGHT + ROW_HEIGHT / 2}
                      stroke="#10b981"
                      strokeOpacity="0.28"
                      strokeWidth="2"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 1.0, delay: 0.15, ease: "easeOut" }}
                    />

                    {/* Curved Git Merge / Fork Connectors (Draw-on-Scroll via pathLength) */}
                    {experiences.map((exp, idx) => {
                      if (idx === total - 1) return null;
                      const nextExp = experiences[idx + 1];
                      const x1 = LANE_X[exp.type];
                      const y1 = idx * ROW_HEIGHT + ROW_HEIGHT / 2;
                      const x2 = LANE_X[nextExp.type];
                      const y2 = (idx + 1) * ROW_HEIGHT + ROW_HEIGHT / 2;
                      const midY = (y1 + y2) / 2;
                      const isNearActive =
                        idx === activeIndex || idx + 1 === activeIndex;
                      const strokeColor =
                        nextExp.type === "work" || exp.type === "work"
                          ? currentColorTheme.primary
                          : nextExp.type === "education"
                            ? "#f59e0b"
                            : "#10b981";

                      return (
                        <motion.path
                          key={`edge-${exp.id}-${nextExp.id}`}
                          d={`M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`}
                          fill="none"
                          stroke={strokeColor}
                          strokeWidth={isNearActive ? "3" : "2.25"}
                          strokeOpacity={isNearActive ? "0.95" : "0.48"}
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          whileInView={{ pathLength: 1 }}
                          viewport={{ once: true, amount: 0.1 }}
                          transition={{
                            duration: 0.55,
                            delay: 0.12 + idx * 0.1,
                            ease: "easeOut",
                          }}
                        />
                      );
                    })}

                    {/* Mini Commit Packet traveling edu -> intern -> main -> HEAD */}
                    {packetPathD && (
                      <g className={lottieStyles.commitPacketGroup}>
                        <circle
                          r="7"
                          fill={currentColorTheme.accent}
                          className={lottieStyles.packetGlow}
                        >
                          <animateMotion
                            dur="5.4s"
                            repeatCount="indefinite"
                            path={packetPathD}
                            calcMode="spline"
                            keyTimes="0;1"
                            keySplines="0.42 0 0.58 1"
                          />
                        </circle>
                        <circle r="3.4" fill="#ffffff" stroke={currentColorTheme.primary} strokeWidth="1.5">
                          <animateMotion
                            dur="5.4s"
                            repeatCount="indefinite"
                            path={packetPathD}
                            calcMode="spline"
                            keyTimes="0;1"
                            keySplines="0.42 0 0.58 1"
                          />
                        </circle>
                      </g>
                    )}

                    {/* Commit Nodes with Concentric Sonar Pulse */}
                    {experiences.map((exp, idx) => {
                      const cx = LANE_X[exp.type];
                      const cy = idx * ROW_HEIGHT + ROW_HEIGHT / 2;
                      const isActive = idx === activeIndex;
                      const nodeColor =
                        exp.type === "work"
                          ? currentColorTheme.primary
                          : exp.type === "internship"
                            ? "#10b981"
                            : "#f59e0b";

                      return (
                        <g key={`node-${exp.id}`}>
                          {(isActive || idx === 0) && (
                            <>
                              <circle
                                cx={cx}
                                cy={cy}
                                r="11"
                                fill="none"
                                stroke={nodeColor}
                                strokeWidth="1.8"
                                className={lottieStyles.sonarRingA}
                              />
                              <circle
                                cx={cx}
                                cy={cy}
                                r="11"
                                fill="none"
                                stroke={nodeColor}
                                strokeWidth="1.3"
                                className={lottieStyles.sonarRingB}
                              />
                            </>
                          )}
                          {isActive && (
                            <circle
                              cx={cx}
                              cy={cy}
                              r="14"
                              fill={nodeColor}
                              opacity="0.18"
                            />
                          )}
                          <circle
                            cx={cx}
                            cy={cy}
                            r={isActive ? "8" : "6"}
                            fill={isActive ? nodeColor : "#ffffff"}
                            stroke={nodeColor}
                            strokeWidth="2.5"
                            className="dark:fill-slate-900 transition-all duration-200"
                            style={isActive ? { fill: nodeColor } : undefined}
                          />
                          {isActive && (
                            <circle cx={cx} cy={cy} r="2.8" fill="#ffffff" />
                          )}
                        </g>
                      );
                    })}
                  </svg>

                  {/* Clickable Commit Rows Aligned to Each SVG Node */}
                  <div className="flex-1 min-w-0 flex flex-col">
                    {experiences.map((exp, idx) => {
                      const isActive = idx === activeIndex;
                      const meta = BRANCH_META[exp.type];
                      const sha = getCommitSha(exp.id, idx);

                      return (
                        <button
                          key={exp.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          style={{ height: `${ROW_HEIGHT}px` }}
                          className={`group w-full text-left px-3 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-2 focus:outline-none ${
                            isActive
                              ? "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 shadow-md"
                              : "border-transparent hover:bg-white/75 dark:hover:bg-slate-900/50"
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <span
                                className="text-[9.5px] font-mono font-extrabold px-1.5 py-0.5 rounded-md text-white"
                                style={{
                                  backgroundColor:
                                    exp.type === "work"
                                      ? currentColorTheme.primary
                                      : meta.colorHex,
                                }}
                              >
                                {idx === 0 ? "HEAD" : meta.shortTag}
                              </span>
                              <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                                {sha}
                              </span>
                              <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 ml-auto hidden lg:inline">
                                {getShortPeriodLabel(exp.period)}
                              </span>
                            </div>

                            <p
                              className={`text-xs sm:text-[13px] font-extrabold truncate transition-colors ${
                                isActive
                                  ? "text-slate-900 dark:text-white"
                                  : "text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white"
                              }`}
                            >
                              {exp.role.replace(
                                "Bachelor of Engineering (B.E.) - Computer Science & Engineering",
                                "B.E. Computer Science"
                              )}
                            </p>

                            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                              {exp.company}
                            </p>
                          </div>

                          {hasCert(exp) && (
                            <span
                              title="Verified Credential Attached"
                              className="shrink-0 w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center"
                            >
                              <ShieldCheck className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* RIGHT (7 cols): Commit Details Inspector */}
              <div className="col-span-7 relative p-6 lg:p-8 flex flex-col justify-between">
                {/* Ambient Corner Glow */}
                <div
                  className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-15"
                  style={{
                    background: `radial-gradient(circle, ${
                      activeExp.type === "work"
                        ? currentColorTheme.primary
                        : activeBranch.colorHex
                    } 0%, transparent 70%)`,
                  }}
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeExp.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-10 flex-1 flex flex-col justify-between space-y-6"
                  >
                    <div className="space-y-5">
                      {/* Commit Metadata Pill Strip */}
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold px-3 py-1 rounded-full text-white shadow-xs"
                            style={{
                              backgroundColor:
                                activeExp.type === "work"
                                  ? currentColorTheme.primary
                                  : activeBranch.colorHex,
                            }}
                          >
                            <GitCommitHorizontal className="w-3.5 h-3.5" />
                            <span>branch: {activeBranch.branch}</span>
                          </span>

                          <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700">
                            {getCommitSha(activeExp.id, activeIndex)}
                          </span>
                        </div>

                        {activeIndex === 0 && (
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span>HEAD • Current Role</span>
                          </span>
                        )}
                      </div>

                      {/* Role Headline & Org / Period */}
                      <div>
                        <h3 className="text-2xl lg:text-[1.7rem] font-black text-slate-900 dark:text-white leading-snug tracking-tight">
                          {activeExp.role}
                        </h3>

                        <div className="mt-2.5 flex items-center gap-3 flex-wrap text-xs sm:text-sm">
                          <span className="inline-flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-100">
                            <Building2
                              className="w-4 h-4 shrink-0"
                              style={{ color: currentColorTheme.primary }}
                            />
                            <span>{activeExp.company}</span>
                          </span>
                          <span className="text-slate-300 dark:text-slate-700">
                            &bull;
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                            <Calendar
                              className="w-3.5 h-3.5"
                              style={{ color: currentColorTheme.primary }}
                            />
                            <span>{activeExp.period}</span>
                          </span>
                        </div>
                      </div>

                      {/* Commit Message / Summary */}
                      <div className="p-4 rounded-2xl bg-slate-50/90 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/60">
                        <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
                          Commit Summary
                        </span>
                        <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed">
                          {activeExp.description}
                        </p>
                      </div>

                      {/* Skills Diff / Competencies */}
                      {activeExp.skills && activeExp.skills.length > 0 && (
                        <div>
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-2.5">
                            Dependencies &amp; Competencies ({activeExp.skills.length})
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {activeExp.skills.map((skill) => (
                              <span
                                key={skill}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80 shadow-2xs"
                              >
                                <CheckCircle2
                                  className="h-3.5 w-3.5 shrink-0"
                                  style={{ color: currentColorTheme.primary }}
                                />
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Footer Controls & Verified Cert CTA */}
                    <div className="pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4 flex-wrap">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={activeIndex === 0}
                          onClick={() =>
                            setActiveIndex((i) => Math.max(0, i - 1))
                          }
                          className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-primary hover:text-primary disabled:opacity-35 disabled:pointer-events-none transition-colors"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                          <span>Newer</span>
                        </button>
                        <button
                          type="button"
                          disabled={activeIndex === total - 1}
                          onClick={() =>
                            setActiveIndex((i) => Math.min(total - 1, i + 1))
                          }
                          className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-primary hover:text-primary disabled:opacity-35 disabled:pointer-events-none transition-colors"
                        >
                          <span>Older</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {hasCert(activeExp) ? (
                        <button
                          type="button"
                          onClick={() => handleOpenCert(activeExp)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 active:scale-95"
                          style={{
                            background: `linear-gradient(135deg, ${currentColorTheme.accent}, ${currentColorTheme.primary})`,
                          }}
                        >
                          {activeExp.certificateFiles &&
                          activeExp.certificateFiles.length > 1 ? (
                            <Layers className="h-3.5 w-3.5" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" />
                          )}
                          <span>
                            {activeExp.certificateFiles &&
                            activeExp.certificateFiles.length > 1
                              ? `View Verified Certificates (${activeExp.certificateFiles.length})`
                              : "View Verified Certificate"}
                          </span>
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Active Production Milestone</span>
                        </span>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* ================= MOBILE: Expandable Vertical Timeline Accordion (No Horizontal Swipe) ================= */}
        <div className="md:hidden">
          <div className="flex items-center justify-between mb-4 px-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
              <GitBranch
                className="w-3.5 h-3.5"
                style={{ color: currentColorTheme.primary }}
              />
              <span>{total} Timeline Commits</span>
            </span>
            <span className="text-[11px] font-mono text-slate-400">
              Tap card to expand
            </span>
          </div>

          <div className="relative pl-10 space-y-3.5">
            {/* Continuous Vertical Glowing Timeline Spine (Draws on Scroll + Commit Packet) */}
            <motion.div
              aria-hidden="true"
              className="absolute left-[18px] top-4 bottom-4 w-[2px] rounded-full origin-top"
              style={{
                background: `linear-gradient(to bottom, ${currentColorTheme.primary}, #10b981 55%, #f59e0b 90%, transparent)`,
              }}
              initial={{ scaleY: 0, opacity: 0.3 }}
              whileInView={{ scaleY: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 1.0, ease: "easeOut" }}
            />
            {/* Travelling Mini Commit Packet on Mobile Spine */}
            <span
              aria-hidden="true"
              className={`absolute left-[14px] w-2.5 h-2.5 rounded-full pointer-events-none ${lottieStyles.mobilePacketTravel}`}
              style={{
                backgroundColor: currentColorTheme.accent,
                boxShadow: `0 0 10px 2px ${currentColorTheme.primary}`,
              }}
            />

            {experiences.map((exp, idx) => {
              const isExpanded = mobileExpandedId === exp.id;
              const isEducation = exp.type === "education";
              const isCurrent = idx === 0;
              const meta = BRANCH_META[exp.type];
              const nodeColor =
                exp.type === "work"
                  ? currentColorTheme.primary
                  : meta.colorHex;

              return (
                <div key={exp.id} className="relative">
                  {/* Left Rail Node Icon */}
                  <div
                    className={`absolute -left-10 top-3.5 w-9 h-9 rounded-xl flex items-center justify-center border-2 transition-all duration-300 ${
                      isExpanded
                        ? "text-white shadow-md scale-105"
                        : "bg-white dark:bg-slate-900"
                    }`}
                    style={
                      isExpanded
                        ? {
                            backgroundColor: nodeColor,
                            borderColor: nodeColor,
                            boxShadow: `0 0 16px -2px ${nodeColor}`,
                          }
                        : {
                            borderColor: nodeColor,
                            color: nodeColor,
                          }
                    }
                  >
                    {isCurrent && (
                      <span
                        className="absolute -inset-1 rounded-xl animate-ping opacity-25 pointer-events-none"
                        style={{ backgroundColor: nodeColor }}
                      />
                    )}
                    {isEducation ? (
                      <GraduationCap className="w-4 h-4 relative z-10" />
                    ) : (
                      <Briefcase className="w-4 h-4 relative z-10" />
                    )}
                  </div>

                  {/* Accordion Card */}
                  <div
                    className={`rounded-2xl bg-white dark:bg-slate-900 border transition-all duration-200 overflow-hidden ${
                      isExpanded
                        ? "border-slate-300 dark:border-slate-700 shadow-lg"
                        : "border-slate-200/80 dark:border-slate-800 shadow-xs"
                    }`}
                  >
                    {/* Accordion Header Trigger */}
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpandedId((prev) =>
                          prev === exp.id ? null : exp.id
                        )
                      }
                      aria-expanded={isExpanded}
                      className="w-full text-left p-4 flex items-start justify-between gap-3 active:bg-slate-50 dark:active:bg-slate-800/50 transition-colors"
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span
                            className="text-[9.5px] font-mono font-extrabold uppercase px-2 py-0.5 rounded-full text-white"
                            style={{ backgroundColor: nodeColor }}
                          >
                            {isCurrent ? "CURRENT" : meta.shortTag}
                          </span>
                          <span className="text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400">
                            {exp.period}
                          </span>
                          {hasCert(exp) && (
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          )}
                        </div>

                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                          {exp.role}
                        </h3>

                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                          <Building2
                            className="w-3.5 h-3.5 shrink-0"
                            style={{ color: nodeColor }}
                          />
                          <span className="truncate">{exp.company}</span>
                        </p>
                      </div>

                      <span className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center shrink-0 mt-0.5">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    {/* Expandable Details */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          key="exp-mobile-body"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            duration: 0.24,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 pt-1 border-t border-slate-100 dark:border-slate-800 space-y-3">
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-2">
                              {exp.description}
                            </p>

                            {exp.skills && exp.skills.length > 0 && (
                              <div className="flex flex-wrap gap-1.5">
                                {exp.skills.map((skill) => (
                                  <span
                                    key={skill}
                                    className="text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/70"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            )}

                            {hasCert(exp) && (
                              <button
                                type="button"
                                onClick={() => handleOpenCert(exp)}
                                className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-transform"
                                style={{ backgroundColor: nodeColor }}
                              >
                                {exp.certificateFiles &&
                                exp.certificateFiles.length > 1 ? (
                                  <Layers className="w-3.5 h-3.5" />
                                ) : (
                                  <Eye className="w-3.5 h-3.5" />
                                )}
                                <span>
                                  {exp.certificateFiles &&
                                  exp.certificateFiles.length > 1
                                    ? `View Verified Certificates (${exp.certificateFiles.length})`
                                    : "View Verified Certificate"}
                                </span>
                              </button>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
