"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PortfolioImage } from "../ui/PortfolioImage";
import { projectsData, utilityToolsData, workflowSteps } from "@/data/projects";
import { Project } from "@/types";
import { useTheme } from "../theme/ThemeProvider";
import { ProjectCaseStudyDrawer } from "./ProjectCaseStudyDrawer";
import {
  AiSparkleOrbitBadge,
  PipelineBlueprintTrack,
  WireframeLoadingSvg,
} from "../ui/ProjectsLottieSvgs";
import {
  ExternalLink,
  Github,
  Building,
  User,
  Wrench,
  PenTool,
  Database,
  Server,
  Layout,
  Rocket,
  ArrowRight,
  Sparkles,
  Monitor,
  Smartphone,
  Layers,
  LayoutGrid,
  ChevronLeft,
  ChevronRight,
  BookOpen,
} from "lucide-react";

function extractHostname(url?: string): string {
  if (!url) return "localhost:3000";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "preview.app";
  }
}

interface PipelineStageDetail {
  tools: string[];
  deliverable: string;
}

const PIPELINE_STAGE_DETAILS: Record<number, PipelineStageDetail> = {
  1: {
    tools: ["Figma / Canva UI", "User Flow Mapping", "Next.js App Router", "Component Tree"],
    deliverable: "Interactive wireframes, route boundaries & data contracts",
  },
  2: {
    tools: ["MySQL 8", "Normalized Schemas", "B-Tree Indexing", "phpMyAdmin / Firestore"],
    deliverable: "3NF relational schema with zero redundant joins",
  },
  3: {
    tools: ["PHP 8 (PDO)", "Laravel MVC", "RESTful JSON APIs", "JWT & Input Sanitization"],
    deliverable: "Hardened server endpoints protected against SQLi & XSS",
  },
  4: {
    tools: ["React & Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    deliverable: "Responsive bento UI, 95+ Lighthouse & tactile micro-interactions",
  },
  5: {
    tools: ["Vercel Edge", "Linux + Apache VPS", "GitHub Actions CI/CD", "SSL & Caching"],
    deliverable: "Zero-downtime automated production release & monitoring",
  },
};

interface BentoProjectCardProps {
  project: Project;
  isFeaturedBento: boolean;
  primaryColor: string;
  onOpenCaseStudy: (project: Project) => void;
}

function BentoProjectCard({
  project,
  isFeaturedBento,
  primaryColor,
  onOpenCaseStudy,
}: BentoProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [viewportMode, setViewportMode] = useState<"desktop" | "mobile">("desktop");
  const [imgLoaded, setImgLoaded] = useState(false);

  const isPersonal = project.category === "personal";
  const isAI =
    Boolean(project.badge?.toLowerCase().includes("ai")) ||
    project.title.toLowerCase().includes("ai") ||
    project.title.toLowerCase().includes("chessmate");
  const hostname = extractHostname(project.liveUrl);
  const maxVisibleTags = isFeaturedBento ? 4 : 3;
  const visibleTags = project.tags.slice(0, maxVisibleTags);
  const hiddenCount = Math.max(0, project.tags.length - maxVisibleTags);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--spot-x", `${x}px`);
    el.style.setProperty("--spot-y", `${y}px`);
    const ry = ((x - rect.width / 2) / (rect.width / 2)) * 3.5;
    const rx = -((y - rect.height / 2) / (rect.height / 2)) * 3;
    el.style.setProperty("--tilt-x", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${ry.toFixed(2)}deg`);
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      onClick={() => onOpenCaseStudy(project)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenCaseStudy(project);
        }
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform:
          "perspective(1100px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))",
        transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease",
      }}
      className={`group relative rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-2xl cursor-pointer flex flex-col text-left focus:outline-none focus:ring-2 focus:ring-primary/50 ${
        isFeaturedBento ? "md:col-span-2 lg:flex-row" : ""
      }`}
    >
      {/* Dynamic Cursor Spotlight Glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{
          background:
            "radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), color-mix(in srgb, var(--primary) 16%, transparent), transparent 65%)",
        }}
      />

      {/* Browser Frame Preview with Interactive Desktop / Mobile Mini Toggle */}
      <div
        className={`relative flex flex-col bg-slate-100 dark:bg-slate-950 border-b border-slate-200/70 dark:border-slate-800/80 overflow-hidden ${
          isFeaturedBento
            ? "lg:w-[54%] lg:border-b-0 lg:border-r shrink-0"
            : "w-full"
        }`}
      >
        <div className="h-9 px-3.5 flex items-center justify-between bg-slate-50 dark:bg-slate-900 border-b border-slate-200/70 dark:border-slate-800/80 z-20">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-400/85" />
            <span className="w-2 h-2 rounded-full bg-amber-400/85" />
            <span className="w-2 h-2 rounded-full bg-emerald-400/85" />
          </div>

          <div className="px-2.5 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-800 text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate max-w-[145px]">
            {hostname}
          </div>

          {/* Interactive Desktop / Mobile Frame Mini Toggle */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center p-0.5 rounded-lg bg-slate-200/80 dark:bg-slate-800 border border-slate-300/60 dark:border-slate-700"
          >
            <button
              type="button"
              onClick={() => setViewportMode("desktop")}
              aria-label="Preview desktop frame"
              title="Desktop view"
              className={`p-1 rounded-md transition-colors ${
                viewportMode === "desktop"
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs"
                  : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              }`}
            >
              <Monitor className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => setViewportMode("mobile")}
              aria-label="Preview mobile frame"
              title="Mobile view"
              className={`p-1 rounded-md transition-colors ${
                viewportMode === "mobile"
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs"
                  : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              }`}
            >
              <Smartphone className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Preview Stage (Switches between Desktop Full Bleed and Mobile Bezel Frame) */}
        <div
          className={`relative w-full overflow-hidden bg-slate-200/60 dark:bg-slate-800/60 flex items-center justify-center ${
            isFeaturedBento ? "h-52 sm:h-56 lg:h-full lg:min-h-[270px]" : "h-48"
          }`}
        >
          {/* Self-drawing SVG Wireframe Sketch while screenshot loads */}
          {!imgLoaded && (
            <div className="absolute inset-0 z-10">
              <WireframeLoadingSvg
                primaryColor={primaryColor}
                compact={viewportMode === "mobile"}
              />
            </div>
          )}

          {viewportMode === "desktop" ? (
            <PortfolioImage
              src={project.image}
              alt={project.title}
              fill
              loading="eager"
              onLoad={() => setImgLoaded(true)}
              className={`object-cover transition-all duration-300 ease-out group-hover:scale-105 ${
                imgLoaded ? "opacity-100" : "opacity-0"
              }`}
              sizes={
                isFeaturedBento
                  ? "(max-width: 1200px) 80vw, 55vw"
                  : "(max-width: 1200px) 45vw, 33vw"
              }
            />
          ) : (
            <div className="relative w-[132px] h-[176px] rounded-[20px] border-[4px] border-slate-800 dark:border-slate-700 bg-slate-950 shadow-2xl overflow-hidden transition-transform duration-300 group-hover:scale-105">
              <div className="absolute top-1 left-1/2 -translate-x-1/2 w-9 h-2 rounded-full bg-slate-900 z-10" />
              <PortfolioImage
                src={project.image}
                alt={`${project.title} Mobile Preview`}
                fill
                loading="eager"
                onLoad={() => setImgLoaded(true)}
                className={`object-cover object-top transition-opacity duration-300 ${
                  imgLoaded ? "opacity-100" : "opacity-0"
                }`}
                sizes="150px"
              />
            </div>
          )}

          {/* Hover Case Study Pill */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4 z-20">
            <span
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold text-white shadow-lg translate-y-2 group-hover:translate-y-0 transition-transform duration-200"
              style={{ backgroundColor: primaryColor }}
            >
              <BookOpen className="w-3 h-3" />
              <span>Open Case Study</span>
            </span>

            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 translate-y-2 group-hover:translate-y-0 transition-transform duration-200"
            >
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.title} live`}
                  className="p-2 rounded-full bg-white/95 text-slate-900 shadow-lg hover:scale-105 transition-transform"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} source`}
                  className="p-2 rounded-full bg-white/95 text-slate-900 shadow-lg hover:scale-105 transition-transform"
                >
                  <Github className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          <div className="absolute top-3 left-3 z-20">
            {isPersonal ? (
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold text-white shadow-md"
                style={{ backgroundColor: primaryColor }}
              >
                {isAI ? (
                  <AiSparkleOrbitBadge className="h-3.5 w-3.5 shrink-0" />
                ) : (
                  <User className="h-3 w-3" />
                )}
                <span>{project.badge || "Personal"}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/95 dark:bg-slate-900/95 text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/70 shadow-xs">
                <Building className="h-3 w-3 text-primary" />
                <span>{isFeaturedBento ? "Featured Production" : "Noxlay Cyber Tech"}</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="relative z-20 p-5 sm:p-6 flex-grow flex flex-col justify-between space-y-4">
        <div>
          {isFeaturedBento && (
            <span
              className="inline-block text-[10px] font-mono font-bold uppercase tracking-widest mb-1.5"
              style={{ color: primaryColor }}
            >
              Spotlight Architecture
            </span>
          )}
          <h4 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
            {project.title}
          </h4>
          <p
            className={`text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed ${
              isFeaturedBento ? "line-clamp-4" : "line-clamp-3"
            }`}
          >
            {project.description}
          </p>
        </div>

        <div className="space-y-4 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {visibleTags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-medium px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80"
              >
                {tag}
              </span>
            ))}
            {hiddenCount > 0 && (
              <span className="text-[10px] font-mono font-semibold px-2 py-1 rounded-lg bg-primary/10 text-primary">
                +{hiddenCount}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/80">
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-4"
            >
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
                  style={{ color: primaryColor }}
                >
                  <span>Live Preview</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Source</span>
                </a>
              )}
            </div>

            <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-slate-500 group-hover:text-primary transition-colors">
              <span>Case Study</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const { currentColorTheme } = useTheme();
  const [filter, setFilter] = useState<"all" | "company" | "personal" | "tool">("all");
  const [drawerProject, setDrawerProject] = useState<Project | null>(null);

  // Mobile View Mode: Tinder-style Stacked Deck OR 2-Column Compact Grid
  const [mobileViewMode, setMobileViewMode] = useState<"deck" | "grid">("deck");
  const [deckIndex, setDeckIndex] = useState(0);

  // Interactive "How I Build" Pipeline Active Step
  const [activePipelineStep, setActivePipelineStep] = useState<number>(1);

  const companyProjects = projectsData.filter((p) => p.category === "company");
  const personalProjects = projectsData.filter((p) => p.category === "personal");

  const mobileFilteredProjects = useMemo(() => {
    if (filter === "company") return companyProjects;
    if (filter === "personal") return personalProjects;
    return projectsData;
  }, [companyProjects, filter, personalProjects]);

  const handleFilterChange = (nextFilter: "all" | "company" | "personal" | "tool") => {
    setFilter(nextFilter);
    setDeckIndex(0);
  };

  const advanceDeck = (delta: number) => {
    const len = mobileFilteredProjects.length;
    if (len === 0) return;
    setDeckIndex((prev) => (prev + delta + len) % len);
  };

  const workflowIcons = [PenTool, Database, Server, Layout, Rocket];
  const activeStepObj =
    workflowSteps.find((s) => s.step === activePipelineStep) ?? workflowSteps[0];
  const activeStageDetail = PIPELINE_STAGE_DETAILS[activePipelineStep] ?? PIPELINE_STAGE_DETAILS[1];

  return (
    <section
      id="projects"
      className="contain-section py-20 px-4 sm:px-6 lg:px-8 w-full max-w-full overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span
            className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-primary/10"
            style={{ color: currentColorTheme.primary }}
          >
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-3">
            Recent Projects &amp; Production Work
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2">
            Click any project to inspect its architecture case study, or toggle Desktop/Mobile previews live.
          </p>
          <div
            className="h-1 w-12 mx-auto rounded-full mt-3"
            style={{ backgroundColor: currentColorTheme.primary }}
          />

          {/* Category Filter Pills */}
          <div className="flex items-center justify-center gap-2 mt-7 flex-wrap">
            <button
              type="button"
              onClick={() => handleFilterChange("all")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                filter === "all"
                  ? "text-white shadow-xs"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
              style={filter === "all" ? { backgroundColor: currentColorTheme.primary } : {}}
            >
              All Projects ({projectsData.length})
            </button>
            <button
              type="button"
              onClick={() => handleFilterChange("company")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                filter === "company"
                  ? "text-white shadow-xs"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
              style={filter === "company" ? { backgroundColor: currentColorTheme.primary } : {}}
            >
              Noxlay Cyber Tech ({companyProjects.length})
            </button>
            <button
              type="button"
              onClick={() => handleFilterChange("personal")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                filter === "personal"
                  ? "text-white shadow-xs"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
              style={filter === "personal" ? { backgroundColor: currentColorTheme.primary } : {}}
            >
              Personal &amp; AI ({personalProjects.length})
            </button>
            <button
              type="button"
              onClick={() => handleFilterChange("tool")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                filter === "tool"
                  ? "text-white shadow-xs"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
              style={filter === "tool" ? { backgroundColor: currentColorTheme.primary } : {}}
            >
              Utility Tools ({utilityToolsData.length})
            </button>
          </div>
        </div>

        {/* ================= DESKTOP PROJECT BENTO GRIDS (md+) ================= */}
        <div className="hidden md:block">
          {(filter === "all" || filter === "company") && (
            <div className="mb-16">
              <div className="flex items-center justify-between mb-6 gap-2">
                <div className="flex items-center gap-2">
                  <Building className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    Noxlay Cyber Tech Projects
                  </h3>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  Click any card for Architecture Case Study
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {companyProjects.map((project, idx) => (
                  <BentoProjectCard
                    key={project.id}
                    project={project}
                    isFeaturedBento={idx === 0}
                    primaryColor={currentColorTheme.primary}
                    onOpenCaseStudy={setDrawerProject}
                  />
                ))}
              </div>
            </div>
          )}

          {(filter === "all" || filter === "personal") && (
            <div className="mb-16">
              <div className="flex items-center justify-between mb-6 gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles
                    className="h-5 w-5"
                    style={{ color: currentColorTheme.primary }}
                  />
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    Personal Innovations &amp; AI Engineering
                  </h3>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  Independent full-stack architectures &amp; AI tools
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {personalProjects.map((project, idx) => (
                  <BentoProjectCard
                    key={project.id}
                    project={project}
                    isFeaturedBento={idx === 0}
                    primaryColor={currentColorTheme.primary}
                    onOpenCaseStudy={setDrawerProject}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ================= MOBILE: Stacked Interactive Deck OR 2-Col Compact Grid (< md) ================= */}
        {filter !== "tool" && mobileFilteredProjects.length > 0 && (
          <div className="md:hidden mb-14 space-y-4">
            {/* Mobile View Header + Deck/Grid Switch */}
            <div className="flex items-center justify-between gap-2 px-1">
              <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
                {mobileViewMode === "deck"
                  ? `Card ${deckIndex + 1} / ${mobileFilteredProjects.length}`
                  : `${mobileFilteredProjects.length} Projects`}
              </span>

              <div className="inline-flex items-center p-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setMobileViewMode("deck")}
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
                    mobileViewMode === "deck"
                      ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs"
                      : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  <Layers className="w-3 h-3" />
                  <span>Deck</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMobileViewMode("grid")}
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
                    mobileViewMode === "grid"
                      ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs"
                      : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  <LayoutGrid className="w-3 h-3" />
                  <span>Grid</span>
                </button>
              </div>
            </div>

            {mobileViewMode === "deck" ? (
              <div className="space-y-4">
                {/* 3D Tinder-Style Stacked Deck */}
                <div className="relative h-[415px] w-full">
                  {[2, 1, 0].map((offset) => {
                    const idx =
                      (deckIndex + offset) % mobileFilteredProjects.length;
                    const proj = mobileFilteredProjects[idx];
                    const isTop = offset === 0;

                    return (
                      <motion.div
                        key={`${proj.id}-${idx}`}
                        style={{
                          zIndex: 30 - offset * 10,
                          originY: 1,
                        }}
                        animate={{
                          scale: 1 - offset * 0.045,
                          y: offset * 12,
                          rotate: offset === 0 ? 0 : offset === 1 ? 1.8 : -1.8,
                          opacity: offset === 2 ? 0.65 : 1,
                        }}
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        drag={isTop ? "x" : false}
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.45}
                        onDragEnd={(_, info) => {
                          if (!isTop) return;
                          if (info.offset.x < -60) advanceDeck(1);
                          else if (info.offset.x > 60) advanceDeck(-1);
                        }}
                        className={`absolute inset-x-0 top-0 rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-[0_20px_45px_-15px_rgba(15,23,42,0.22)] ${
                          isTop ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
                        }`}
                      >
                        <div className="relative h-44 w-full bg-slate-100 dark:bg-slate-800">
                          <PortfolioImage
                            src={proj.image}
                            alt={proj.title}
                            fill
                            loading="eager"
                            className="object-cover"
                            sizes="92vw"
                          />
                          <div className="absolute top-3 left-3">
                            <span
                              className="px-2.5 py-1 rounded-full text-[10px] font-bold text-white shadow-sm"
                              style={{ backgroundColor: currentColorTheme.primary }}
                            >
                              {proj.company || proj.badge || "Personal Build"}
                            </span>
                          </div>
                        </div>

                        <div className="p-4 space-y-3">
                          <div>
                            <h4 className="text-base font-extrabold text-slate-900 dark:text-white truncate">
                              {proj.title}
                            </h4>
                            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-3 leading-relaxed">
                              {proj.description}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {proj.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => setDrawerProject(proj)}
                              className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-transform"
                              style={{ backgroundColor: currentColorTheme.primary }}
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>Case Study</span>
                            </button>

                            {proj.liveUrl && (
                              <a
                                href={proj.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Visit ${proj.title}`}
                                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Deck Navigation Controls */}
                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => advanceDeck(-1)}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 shadow-xs active:scale-95 transition-transform"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev</span>
                  </button>

                  <span className="text-[11px] font-mono text-slate-400">
                    Swipe card or tap Next
                  </span>

                  <button
                    type="button"
                    onClick={() => advanceDeck(1)}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-full text-xs font-bold text-white shadow-sm active:scale-95 transition-transform"
                    style={{ backgroundColor: currentColorTheme.primary }}
                  >
                    <span>Next Project</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              /* 2-Column Compact Visual Grid + Tap for Bottom Sheet Details */
              <div className="grid grid-cols-2 gap-3">
                {mobileFilteredProjects.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setDrawerProject(proj)}
                    className="group text-left rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/85 dark:border-slate-800 shadow-xs active:scale-[0.98] transition-transform flex flex-col"
                  >
                    <div className="relative w-full h-28 bg-slate-100 dark:bg-slate-800">
                      <PortfolioImage
                        src={proj.image}
                        alt={proj.title}
                        fill
                        loading="eager"
                        className="object-cover"
                        sizes="46vw"
                      />
                    </div>
                    <div className="p-3 space-y-1">
                      <span
                        className="text-[9.5px] font-mono font-bold uppercase truncate inline-flex items-center gap-1"
                        style={{ color: currentColorTheme.primary }}
                      >
                        {(proj.badge?.toLowerCase().includes("ai") ||
                          proj.title.toLowerCase().includes("ai") ||
                          proj.title.toLowerCase().includes("chessmate")) && (
                          <AiSparkleOrbitBadge className="w-3 h-3 shrink-0" />
                        )}
                        <span className="truncate">
                          {proj.company ? "Noxlay" : proj.badge || "Personal"}
                        </span>
                      </span>
                      <h4 className="text-xs font-extrabold text-slate-900 dark:text-white line-clamp-1">
                        {proj.title}
                      </h4>
                      <span className="text-[10px] text-slate-400 inline-flex items-center gap-1">
                        Case Study <ArrowRight className="w-2.5 h-2.5" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================= 3. Frontend Utility Tools (2x2 Grid on Mobile, 4-Col on Desktop) ================= */}
        {(filter === "all" || filter === "tool") && (
          <div className="mb-16">
            <div className="flex items-center justify-between mb-6 gap-2">
              <div className="flex items-center gap-2">
                <Wrench
                  className="h-5 w-5"
                  style={{ color: currentColorTheme.primary }}
                />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Frontend Utility Tools
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-400">
                100% Client-Side
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {utilityToolsData.map((tool) => (
                <div
                  key={tool.id}
                  className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col justify-between space-y-3 sm:space-y-4 md:hover:-translate-y-1"
                >
                  <div>
                    <span className="inline-block text-[9.5px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 mb-2.5">
                      {tool.tag}
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                      {tool.name}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed line-clamp-3">
                      {tool.description}
                    </p>
                  </div>

                  <a
                    href={tool.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full py-2 sm:py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 hover:bg-primary hover:text-white text-[11px] sm:text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors group"
                  >
                    <span>Open Tool</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= 4. Interactive "How I Build" Data-Flow Pipeline ================= */}
        <div className="p-5 sm:p-10 rounded-3xl bg-slate-50/90 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800/80">
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
            <span
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: currentColorTheme.primary }}
            >
              Interactive Engineering Pipeline
            </span>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              How I Build Production Software
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
              Tap any stage along the pipeline to inspect the tools &amp; deliverables at that phase.
            </p>
          </div>

          {/* Connected Step Nodes */}
          <div className="relative mb-6">
            {/* Animated Blueprint Dashed Track + Tiny Rocket Pulse (Desktop & Mobile) */}
            <PipelineBlueprintTrack
              primaryColor={currentColorTheme.primary}
              accentColor={currentColorTheme.accent}
            />

            {/* Progress Fill Line */}
            <div className="hidden lg:block absolute left-[10%] right-[10%] top-[28px] h-[3px] rounded-full overflow-hidden pointer-events-none">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${currentColorTheme.accent}, ${currentColorTheme.primary})`,
                }}
                initial={false}
                animate={{
                  width: `${((activePipelineStep - 1) / (workflowSteps.length - 1)) * 100}%`,
                }}
                transition={{ type: "spring", stiffness: 280, damping: 28 }}
              />
            </div>

            <div className="grid grid-cols-5 gap-1.5 sm:gap-4 relative z-10">
              {workflowSteps.map((step, idx) => {
                const Icon = workflowIcons[idx];
                const isActive = activePipelineStep === step.step;
                const isPassed = step.step < activePipelineStep;

                return (
                  <button
                    key={step.step}
                    type="button"
                    onClick={() => setActivePipelineStep(step.step)}
                    aria-pressed={isActive}
                    className="group flex flex-col items-center text-center focus:outline-none"
                  >
                    <motion.div
                      animate={
                        isActive
                          ? { scale: [1, 1.18, 1.08], y: [0, -4, 0] }
                          : { scale: 1, y: 0 }
                      }
                      transition={{ duration: 0.38, ease: "easeOut" }}
                      className={`w-11 h-11 sm:w-14 sm:h-14 rounded-2xl border-2 flex items-center justify-center transition-colors duration-200 ${
                        isActive
                          ? "text-white shadow-lg"
                          : isPassed
                            ? "bg-white dark:bg-slate-900 text-primary"
                            : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-400 group-hover:scale-105"
                      }`}
                      style={
                        isActive
                          ? {
                              backgroundColor: currentColorTheme.primary,
                              borderColor: currentColorTheme.primary,
                              boxShadow: `0 12px 28px -4px ${currentColorTheme.primary}99`,
                            }
                          : isPassed
                            ? {
                                borderColor: currentColorTheme.primary,
                                color: currentColorTheme.primary,
                              }
                            : undefined
                      }
                    >
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </motion.div>

                    <span
                      className={`mt-2 text-[10px] sm:text-xs font-mono font-bold ${
                        isActive
                          ? "text-slate-900 dark:text-white"
                          : "text-slate-400 dark:text-slate-500"
                      }`}
                    >
                      0{step.step}
                    </span>
                    <span
                      className={`hidden sm:block text-xs font-bold mt-0.5 leading-tight ${
                        isActive
                          ? "text-slate-900 dark:text-white"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Tooling Inspector */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`pipeline-stage-${activeStepObj.step}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/85 dark:border-slate-800 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-5"
            >
              <div className="space-y-2 max-w-xl">
                <div className="flex items-center gap-2">
                  <span
                    className="text-[10px] font-mono font-extrabold uppercase px-2.5 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: currentColorTheme.primary }}
                  >
                    Stage 0{activeStepObj.step}
                  </span>
                  <h4 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                    {activeStepObj.title}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeStepObj.description}
                </p>
                <p className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                  Output: {activeStageDetail.deliverable}
                </p>
              </div>

              <div className="space-y-3 md:text-right shrink-0">
                <div className="flex flex-wrap md:justify-end gap-1.5">
                  {activeStageDetail.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setActivePipelineStep((prev) =>
                      prev >= workflowSteps.length ? 1 : prev + 1
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
                  style={{ color: currentColorTheme.primary }}
                >
                  <span>
                    {activePipelineStep >= workflowSteps.length
                      ? "Restart Pipeline"
                      : `Next: Stage 0${activePipelineStep + 1}`}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Case Study Slide-Over Drawer (Desktop) / Bottom Sheet (Mobile) */}
      <ProjectCaseStudyDrawer
        project={drawerProject}
        projectsList={projectsData}
        onClose={() => setDrawerProject(null)}
        onSelectProject={setDrawerProject}
      />
    </section>
  );
}
