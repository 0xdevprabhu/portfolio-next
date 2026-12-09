"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PortfolioImage } from "../ui/PortfolioImage";
import { Project } from "@/types";
import { useTheme } from "../theme/ThemeProvider";
import {
  X,
  ExternalLink,
  Github,
  Monitor,
  Smartphone,
  Target,
  Cpu,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Building,
  Sparkles,
} from "lucide-react";

interface CaseStudyDetail {
  problem: string;
  architecture: string;
  decisions: string[];
}

const CASE_STUDY_MAP: Record<string, CaseStudyDetail> = {
  grocerzap: {
    problem:
      "Local grocery customers needed a fast, mobile-first online ordering flow with live catalog updates and reliable online card payments.",
    architecture:
      "Hardened PHP & MySQL backend managing inventory, cart sessions, and Stripe webhooks paired with a responsive Bootstrap storefront.",
    decisions: [
      "Normalized relational MySQL tables for product variants, stock levels, and order ledgers.",
      "Integrated Stripe payment gateway with server-side webhook verification.",
      "Optimized catalog queries and mobile checkout steps to reduce cart drop-off.",
    ],
  },
  "agent-platform": {
    problem:
      "Internal enterprise teams spent hours manually routing repetitive client inquiries and operational workflow tasks across departments.",
    architecture:
      "Modular PHP REST API layer orchestrating automated task pipelines, role-scoped permissions, and structured MySQL audit logs.",
    decisions: [
      "Designed decoupled REST endpoints for automated ticket triage and data validation.",
      "Enforced prepared PDO SQL statements and strict input sanitization across all payload vectors.",
      "Built an executive workflow tracker for real-time status visibility.",
    ],
  },
  smartmenu: {
    problem:
      "Dine-in restaurants struggled with static printed menus that couldn't reflect out-of-stock dishes or live kitchen specials.",
    architecture:
      "Real-time PHP & JavaScript dynamic menu engine with instant item-availability toggles and customizable dining room layouts.",
    decisions: [
      "Built zero-reload async status polling for instant kitchen-to-table availability updates.",
      "Designed high-contrast mobile typography for effortless scanning via table QR codes.",
      "Supported multi-theme layout switching per restaurant brand.",
    ],
  },
  niranya: {
    problem:
      "Boutique apparel shoppers expect an editorial visual gallery and smooth mobile checkout rather than clunky generic templates.",
    architecture:
      "PHP & MySQL e-commerce engine with high-resolution product galleries, size/variant filtering, and payment gateway integration.",
    decisions: [
      "Crafted custom CSS3 showcase cards highlighting fabric detail without sacrificing load speed.",
      "Streamlined guest-friendly mobile checkout flow for higher conversion on Instagram traffic.",
      "Added admin inventory controls for seasonal collection drops.",
    ],
  },
  "noxlay-corp": {
    problem:
      "Noxlay Cyber Tech needed a modern corporate flagship showcasing software products, B2B capabilities, and regional engineering credibility.",
    architecture:
      "Responsive corporate web portal built with clean semantic markup, service showcases, and lead-capture inquiry routing.",
    decisions: [
      "Structured service pillars clearly for enterprise IT, custom SaaS, and digital storefronts.",
      "Tuned asset compression and Core Web Vitals for instant first paint.",
      "Unified brand visual tokens across product case highlights.",
    ],
  },
  sirenpyro: {
    problem:
      "Traditional paper catalogs forced seasonal buyers to manually calculate bulk estimates and wait days for stock confirmation.",
    architecture:
      "Interactive PHP & MySQL digital showcase featuring automated GST calculations, live stock flags, and direct WhatsApp enquiry routing.",
    decisions: [
      "Automated cart-to-WhatsApp formatted order summary dispatch for 1-tap vendor handoff.",
      "Implemented real-time GST & discount calculation in client JS validated server-side.",
      "Replaced heavy PDFs with filterable, mobile-friendly product cards.",
    ],
  },
  "factory-buddy": {
    problem:
      "Wholesale fireworks manufacturers needed tiered pricing matrices and fast B2B quotation generation for bulk distributors.",
    architecture:
      "Smartlist-powered PHP & JavaScript wholesale portal supporting multi-tier quantity pricing and instant dealer quote exports.",
    decisions: [
      "Engineered dynamic wholesale tier calculation directly inside the interactive catalog.",
      "Added rapid SKU filtering for bulk buyers placing 50+ line-item orders.",
      "Integrated direct WhatsApp manufacturer dispatch for instant quote closing.",
    ],
  },
  foodcher: {
    problem:
      "Neighborhood diners wanted an intuitive local food discovery marketplace to browse regional kitchens and order seamlessly.",
    architecture:
      "Location-aware PHP & MySQL marketplace connecting local kitchens, menus, and customer order routing.",
    decisions: [
      "Built location-based restaurant filtering and category discovery.",
      "Structured modular menu and vendor order tables for concurrent kitchens.",
      "Focused on crisp mobile menu navigation for on-the-go ordering.",
    ],
  },
  "chessmate-ai": {
    problem:
      "Over-the-board chess players needed a clean companion to analyze physical board positions rapidly with top-engine evaluations.",
    architecture:
      "Next.js + TypeScript + react-chessboard frontend communicating with a Python FastAPI backend running the Stockfish 19 UCI engine.",
    decisions: [
      "Decoupled Next.js UI from compute-heavy Stockfish 19 UCI evaluation via FastAPI.",
      "Rendered live evaluation bars, candidate move arrows, and tactical lines smoothly.",
      "Typed full board-state synchronization in TypeScript to prevent illegal move desyncs.",
    ],
  },
  "zipzap-jobs-portal": {
    problem:
      "Job seekers waste hours checking Naukri, Indeed, LinkedIn, Glassdoor, and RemoteOK separately while encountering duplicate listings.",
    architecture:
      "Automated Python scraping pipeline running on GitHub Actions schedules, deduplicating via MD5 hashes and syncing to Firebase Firestore + React UI.",
    decisions: [
      "Implemented MD5 title+company+location hashing to eliminate cross-platform duplicates.",
      "Automated daily ingestion via GitHub Actions cron workflows with zero server cost.",
      "Built a snappy React + Tailwind career tracker with instant keyword & source filters.",
    ],
  },
  "mern-todo": {
    problem:
      "Needed a fast, distraction-free full-stack task manager supporting priority tiers, status buckets, and persistent cloud storage.",
    architecture:
      "Classic MERN stack (MongoDB, Express.js, React, Node.js) exposing RESTful CRUD APIs with Tailwind CSS UI.",
    decisions: [
      "Designed clean REST endpoints with validation and structured status filtering.",
      "Used optimistic UI updates in React for instant task toggling and priority sorting.",
      "Maintained responsive card/list ergonomics across desktop and mobile.",
    ],
  },
  "portfolio-self": {
    problem:
      "Standard static developer portfolios fail to showcase real engineering depth, mobile ergonomics, and interactive product thinking.",
    architecture:
      "Next.js App Router + TypeScript + Tailwind CSS + Framer Motion featuring dynamic theming, live GitHub SSR telemetry, interactive CLI, and AI chat.",
    decisions: [
      "Replaced heavy blur/rerender listeners with CSS variable spotlights and centralized scrollSpy.",
      "Code-split modals and heavy overlays via next/dynamic for fast mobile first load.",
      "Built custom Recruiter Fast-Track mode, VIP Offer Dropzone, and SEO/JSON-LD routes.",
    ],
  },
  "ai-assistant": {
    problem:
      "Recruiters and clients visiting a portfolio want instant, accurate answers about stack experience and availability without reading every paragraph.",
    architecture:
      "Next.js Route Handler backend streaming grounded portfolio context through the Google Gemini AI API into a floating chat dialog.",
    decisions: [
      "Grounded system prompts with verified profile, skills, and project metadata to avoid hallucinations.",
      "Kept API keys strictly server-side inside Next.js Route Handlers.",
      "Designed quick-prompt chips for 1-click recruiter questions.",
    ],
  },
};

interface ProjectCaseStudyDrawerProps {
  project: Project | null;
  projectsList: Project[];
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export function ProjectCaseStudyDrawer({
  project,
  projectsList,
  onClose,
  onSelectProject,
}: ProjectCaseStudyDrawerProps) {
  const { currentColorTheme } = useTheme();
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">("desktop");

  useEffect(() => {
    if (!project) return;
    setPreviewDevice("desktop");

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  const currentIndex = project
    ? projectsList.findIndex((p) => p.id === project.id)
    : -1;
  const prevProject =
    currentIndex > 0 ? projectsList[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < projectsList.length - 1
      ? projectsList[currentIndex + 1]
      : null;

  const caseStudy: CaseStudyDetail = project
    ? CASE_STUDY_MAP[project.id] ?? {
        problem:
          "Delivering a fast, reliable, user-friendly production web platform tailored to business requirements.",
        architecture: project.description,
        decisions: [
          `Engineered with ${project.tags.slice(0, 3).join(", ")} for maintainability and speed.`,
          "Responsive UI verified across desktop and mobile viewports.",
        ],
      }
    : { problem: "", architecture: "", decisions: [] };

  let hostname = "preview.app";
  if (project?.liveUrl) {
    try {
      hostname = new URL(project.liveUrl).hostname.replace(/^www\./, "");
    } catch {}
  }

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} Case Study`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-end md:items-stretch md:justify-end bg-slate-950/65 backdrop-blur-sm"
        >
          <motion.div
            initial={{ y: "100%", x: 0 }}
            animate={{ y: 0, x: 0 }}
            exit={{ y: "100%", x: 0 }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full md:max-w-2xl h-[84dvh] md:h-full rounded-t-[24px] md:rounded-t-none md:rounded-l-[28px] bg-white dark:bg-slate-900 border-t md:border-t-0 md:border-l border-slate-200/85 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Mobile Drag Handle */}
            <div className="md:hidden pt-2.5 pb-1 flex justify-center shrink-0">
              <span className="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
            </div>

            {/* Drawer Header */}
            <div className="px-4 sm:px-7 py-3 sm:py-4 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2.5 shrink-0">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white"
                    style={{ backgroundColor: currentColorTheme.primary }}
                  >
                    {project.category === "company" ? (
                      <Building className="w-3 h-3" />
                    ) : (
                      <Sparkles className="w-3 h-3" />
                    )}
                    <span>
                      {project.company || project.badge || "Personal Build"}
                    </span>
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    Case Study
                  </span>
                </div>
                <h3 className="text-base sm:text-xl font-black text-slate-900 dark:text-white truncate">
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Case Study"
                className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Drawer Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-7 space-y-5 sm:space-y-6">
              {/* Interactive Desktop / Mobile Browser Preview Frame */}
              <div className="rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                <div className="h-9 px-3.5 flex items-center justify-between bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate max-w-[160px]">
                    {hostname}
                  </span>

                  {/* Viewport Toggle */}
                  <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700">
                    <button
                      type="button"
                      onClick={() => setPreviewDevice("desktop")}
                      aria-label="Desktop Preview"
                      className={`p-1 rounded-md transition-colors ${
                        previewDevice === "desktop"
                          ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs"
                          : "text-slate-400 hover:text-slate-700"
                      }`}
                    >
                      <Monitor className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewDevice("mobile")}
                      aria-label="Mobile Preview"
                      className={`p-1 rounded-md transition-colors ${
                        previewDevice === "mobile"
                          ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs"
                          : "text-slate-400 hover:text-slate-700"
                      }`}
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="relative p-3 sm:p-4 flex items-center justify-center bg-slate-200/50 dark:bg-slate-900/50 min-h-[210px] sm:min-h-[250px]">
                  {previewDevice === "desktop" ? (
                    <div className="relative w-full h-48 sm:h-60 rounded-xl overflow-hidden shadow-md">
                      <PortfolioImage
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 92vw, 600px"
                      />
                    </div>
                  ) : (
                    <div className="relative w-[170px] h-[230px] rounded-[24px] border-[5px] border-slate-800 dark:border-slate-700 bg-slate-950 shadow-2xl overflow-hidden">
                      <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-12 h-2.5 rounded-full bg-slate-900 z-10" />
                      <PortfolioImage
                        src={project.image}
                        alt={`${project.title} Mobile Preview`}
                        fill
                        className="object-cover object-top"
                        sizes="180px"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Overview */}
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {project.description}
              </p>

              {/* Problem -> Architecture -> Key Decisions */}
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-900/50 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                    <Target className="w-3.5 h-3.5" />
                    <span>01. Problem Statement</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {caseStudy.problem}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-sky-50/70 dark:bg-sky-950/20 border border-sky-200/70 dark:border-sky-900/50 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>02. System Architecture</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {caseStudy.architecture}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-900/50 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>03. Engineering Decisions &amp; Wins</span>
                  </div>
                  <ul className="space-y-1.5">
                    {caseStudy.decisions.map((decision) => (
                      <li
                        key={decision}
                        className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Stack Tags */}
              <div>
                <span className="block text-[10.5px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Tech Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Bottom Footer: Live Links + Case Study Prev/Next */}
            <div className="px-4 sm:px-7 py-3 sm:py-4 border-t border-slate-200/80 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 flex items-center justify-between gap-2 flex-wrap shrink-0">
              <div className="flex items-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold text-white shadow-md hover:opacity-95 transition-opacity"
                    style={{
                      background: `linear-gradient(135deg, ${currentColorTheme.accent}, ${currentColorTheme.primary})`,
                    }}
                  >
                    <span>Visit Live</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100 hover:border-slate-300 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Source</span>
                  </a>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={!prevProject}
                  onClick={() => prevProject && onSelectProject(prevProject)}
                  aria-label="Previous Case Study"
                  className="p-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-35"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={!nextProject}
                  onClick={() => nextProject && onSelectProject(nextProject)}
                  aria-label="Next Case Study"
                  className="p-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-35"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
