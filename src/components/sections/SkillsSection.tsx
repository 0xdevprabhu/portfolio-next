"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { skillCategories } from "@/data/skills";
import { projectsData, utilityToolsData } from "@/data/projects";
import { useTheme } from "../theme/ThemeProvider";
import { SkillItem } from "@/types";
import { GitHubActivityCard } from "./GitHubActivityCard";
import type { GitHubActivityData } from "@/lib/github";
import {
  SkillCategoryLottieIcon,
  SkillsDataFlowHub,
} from "../ui/SkillsLottieSvgs";
import styles from "./SkillsShowcase.module.css";
import {
  Code2,
  Cpu,
  Wrench,
  Layers,
  ExternalLink,
  Sparkles,
  FolderKanban,
  CheckCircle2,
  Zap,
  Compass,
} from "lucide-react";

type CategoryFilterId = "all" | "frontend" | "backend" | "ai" | "devops";

interface CategoryTabMeta {
  id: Exclude<CategoryFilterId, "all">;
  shortLabel: string;
  useCaseLabel: string;
  sourceTitle: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const CATEGORY_TABS: CategoryTabMeta[] = [
  {
    id: "frontend",
    shortLabel: "Frontend",
    useCaseLabel: "Frontend UI",
    sourceTitle: "Frontend & UI Design",
    Icon: Layers,
  },
  {
    id: "backend",
    shortLabel: "Backend",
    useCaseLabel: "Backend / LAMP",
    sourceTitle: "Backend & Database Architecture",
    Icon: Cpu,
  },
  {
    id: "ai",
    shortLabel: "AI & LLM",
    useCaseLabel: "AI & Automation",
    sourceTitle: "Artificial Intelligence & Automation",
    Icon: Sparkles,
  },
  {
    id: "devops",
    shortLabel: "DevOps",
    useCaseLabel: "DevOps & Tooling",
    sourceTitle: "Development Ecosystem & DevOps",
    Icon: Wrench,
  },
];

interface SkillProof {
  tagline: string;
  projectIds: string[];
  toolIds?: string[];
  experienceNote?: string;
}

const SKILL_PROOF_MAP: Record<string, SkillProof> = {
  HTML5: {
    tagline: "Semantic accessible markup & SEO-ready DOM structures.",
    projectIds: ["smartmenu", "sirenpyro", "niranya", "noxlay-corp"],
    toolIds: ["tool-crop", "tool-qr", "tool-pdf-img", "tool-webp"],
    experienceNote: "Core UI foundation across Noxlay client portals",
  },
  CSS3: {
    tagline: "Modern Grid/Flexbox layouts, custom properties & fluid transitions.",
    projectIds: ["niranya", "grocerzap", "smartmenu", "noxlay-corp"],
    toolIds: ["tool-crop", "tool-webp"],
    experienceNote: "Luxury boutique & responsive catalog styling",
  },
  "JavaScript (ES6+)": {
    tagline: "Async client orchestration, DOM state & interactive browser engines.",
    projectIds: ["smartmenu", "factory-buddy", "sirenpyro"],
    toolIds: ["tool-crop", "tool-qr", "tool-pdf-img", "tool-webp"],
    experienceNote: "Interactive wholesale pricing & canvas tools",
  },
  TypeScript: {
    tagline: "End-to-end static typing across React UIs, API contracts & board state.",
    projectIds: ["portfolio-self", "chessmate-ai", "ai-assistant"],
    experienceNote: "Strict TypeScript across Next.js App Router builds",
  },
  "React JS": {
    tagline: "Component architectures, hooks state management & snappy SPAs.",
    projectIds: ["zipzap-jobs-portal", "mern-todo", "portfolio-self", "chessmate-ai"],
    experienceNote: "Modern Next.js & MERN web interfaces",
  },
  "Next.js": {
    tagline: "App Router SSR/ISR, API route handlers, dynamic SEO & code-splitting.",
    projectIds: ["portfolio-self", "chessmate-ai", "ai-assistant"],
    experienceNote: "Production Next.js portfolios, AI apps & SEO portals",
  },
  "Tailwind CSS": {
    tagline: "Design-token utility styling, dark-mode theming & responsive bento grids.",
    projectIds: ["portfolio-self", "zipzap-jobs-portal", "mern-todo", "chessmate-ai"],
    experienceNote: "Rapid UI prototyping & multi-theme systems",
  },
  Bootstrap: {
    tagline: "Production-grade responsive grids for commercial dashboards & admin suites.",
    projectIds: ["grocerzap", "niranya", "foodcher", "agent-platform"],
    experienceNote: "Enterprise LAMP admin panels & storefronts",
  },
  "Canva UI": {
    tagline: "Visual brand kits, storefront banners, mockups & UI concepting.",
    projectIds: ["noxlay-corp", "niranya", "sirenpyro"],
    experienceNote: "Brand assets & launch visuals",
  },
  PHP: {
    tagline: "Hardened server-side business logic, PDO APIs & e-commerce engines.",
    projectIds: ["grocerzap", "agent-platform", "smartmenu", "niranya", "sirenpyro", "factory-buddy", "foodcher"],
    experienceNote: "Primary backend stack at Noxlay Cyber Tech",
  },
  MySQL: {
    tagline: "Normalized relational schemas, indexed queries & inventory ledgers.",
    projectIds: ["grocerzap", "agent-platform", "niranya", "sirenpyro", "foodcher"],
    experienceNote: "Production order & catalog databases",
  },
  Python: {
    tagline: "Automated scraping pipelines, ML prototypes & Stockfish UCI backends.",
    projectIds: ["chessmate-ai", "zipzap-jobs-portal"],
    experienceNote: "Gradtwin ML internship & cloud automation scripts",
  },
  FastAPI: {
    tagline: "High-speed async Python REST APIs powering compute-heavy chess analysis.",
    projectIds: ["chessmate-ai"],
    experienceNote: "Decoupled engine evaluation backend",
  },
  Firebase: {
    tagline: "Cloud Firestore real-time syncing & serverless persistence for dashboards.",
    projectIds: ["zipzap-jobs-portal"],
    experienceNote: "Deduplicated daily job feed storage",
  },
  "Linux Server": {
    tagline: "Ubuntu/VPS server hardening, SSH workflows & production deployment.",
    projectIds: ["grocerzap", "agent-platform", "sirenpyro"],
    experienceNote: "Live client hosting & server administration",
  },
  "Apache HTTPD": {
    tagline: "Virtual hosts, .htaccess URL rewriting, SSL & LAMP request routing.",
    projectIds: ["sirenpyro", "foodcher", "noxlay-corp"],
    experienceNote: "Production LAMP web server tuning",
  },
  Laravel: {
    tagline: "Clean MVC routing, Eloquent ORM patterns & structured REST backends.",
    projectIds: ["agent-platform", "grocerzap"],
    experienceNote: "Scalable PHP framework architecture",
  },
  "Google Gemini API": {
    tagline: "Context-aware conversational AI & structured intelligent workflows.",
    projectIds: ["ai-assistant", "portfolio-self", "agent-platform"],
    experienceNote: "Portfolio AI chat & automated enterprise flows",
  },
  "Claude AI": {
    tagline: "System architecture review, complex refactoring & deep code synthesis.",
    projectIds: ["chessmate-ai", "portfolio-self", "zipzap-jobs-portal"],
    experienceNote: "AI-accelerated full-stack engineering",
  },
  "ChatGPT (OpenAI)": {
    tagline: "Prompt engineering, API prototyping & rapid documentation pipelines.",
    projectIds: ["agent-platform", "chessmate-ai", "ai-assistant"],
    experienceNote: "Workflow automation & AI feature R&D",
  },
  "xAI Grok": {
    tagline: "Real-time reasoning exploration & rapid technical research.",
    projectIds: ["ai-assistant", "zipzap-jobs-portal"],
    experienceNote: "Multi-model LLM evaluation",
  },
  "GitHub Copilot": {
    tagline: "In-editor autocomplete & boilerplate acceleration during sprint delivery.",
    projectIds: ["chessmate-ai", "mern-todo", "portfolio-self"],
    experienceNote: "Daily IDE pair-programming workflow",
  },
  "VS Code": {
    tagline: "Primary multi-language IDE configured for TypeScript, React & PHP.",
    projectIds: ["portfolio-self", "chessmate-ai", "grocerzap", "zipzap-jobs-portal"],
    experienceNote: "Daily engineering command center",
  },
  "Git & GitHub": {
    tagline: "Branch workflows, GitHub Actions CI/CD cron jobs & clean commit history.",
    projectIds: ["zipzap-jobs-portal", "chessmate-ai", "mern-todo", "portfolio-self"],
    experienceNote: "Automated job scraping & open-source repos",
  },
  "Google Antigravity": {
    tagline: "Agentic AI engineering & autonomous full-stack build orchestration.",
    projectIds: ["portfolio-self", "chessmate-ai"],
    experienceNote: "Next-gen AI-assisted UI/UX & architecture",
  },
  "XAMPP Stack": {
    tagline: "Rapid local Apache + MySQL + PHP sandboxing before VPS staging.",
    projectIds: ["grocerzap", "smartmenu", "sirenpyro", "niranya"],
    experienceNote: "Local LAMP stack testing & DB prototyping",
  },
  phpMyAdmin: {
    tagline: "Visual MySQL table inspection, SQL exports & query optimization.",
    projectIds: ["grocerzap", "sirenpyro", "niranya", "foodcher"],
    experienceNote: "Database administration & schema migrations",
  },
};

interface EnrichedSkill extends SkillItem {
  categoryId: Exclude<CategoryFilterId, "all">;
  categoryLabel: string;
}

interface SkillCardProps {
  skill: EnrichedSkill;
  isSelected: boolean;
  primaryColor: string;
  projectCount: number;
  onSelect: () => void;
}

function SkillMatrixCard({
  skill,
  isSelected,
  primaryColor,
  projectCount,
  onSelect,
}: SkillCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const isActive = isSelected || isHovered;
  const radius = 34;
  const arcLength = Math.PI * radius;
  const level = skill.level ?? 85;
  const strokeOffset = isActive ? arcLength * (1 - level / 100) : arcLength;

  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-pressed={isSelected}
      className={`group relative flex flex-col items-center justify-center p-3.5 sm:p-4 pt-5 pb-3.5 rounded-2xl border text-center transition-all duration-200 cursor-pointer focus:outline-none ${
        isSelected
          ? "bg-white dark:bg-slate-900 shadow-lg -translate-y-0.5"
          : "bg-slate-50/90 dark:bg-slate-900/65 border-slate-200/75 dark:border-slate-800/80 hover:bg-white dark:hover:bg-slate-900 hover:shadow-md hover:-translate-y-0.5"
      }`}
      style={
        isSelected
          ? {
              borderColor: primaryColor,
              boxShadow: `0 12px 26px -12px ${primaryColor}55`,
            }
          : isHovered
            ? { borderColor: `${primaryColor}66` }
            : undefined
      }
    >
      {skill.badge && (
        <span className="absolute top-2 right-2 text-[8.5px] font-bold px-1.5 py-0.5 rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30 z-20">
          {skill.badge}
        </span>
      )}

      {/* Selected indicator dot */}
      {isSelected && (
        <span
          className="absolute top-2.5 left-2.5 w-2 h-2 rounded-full animate-pulse z-20"
          style={{ backgroundColor: primaryColor }}
        />
      )}

      <div className="relative w-20 h-20 flex items-center justify-center mb-1">
        {/* Level % Pill */}
        <div
          className={`absolute -top-1 left-1/2 -translate-x-1/2 z-20 pointer-events-none transition-all duration-200 transform ${
            isActive
              ? "opacity-100 -translate-y-1.5 scale-100"
              : "opacity-0 translate-y-1 scale-75"
          }`}
        >
          <span
            className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-full text-white shadow-md flex items-center justify-center whitespace-nowrap tracking-tight"
            style={{ backgroundColor: primaryColor }}
          >
            {level}%
          </span>
        </div>

        {/* Semicircle SVG Gauge */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 6 40 A 34 34 0 0 1 74 40"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            className={`text-slate-200 dark:text-slate-700/60 transition-opacity duration-200 ${
              isActive ? "opacity-100" : "opacity-35"
            }`}
          />
          <path
            d="M 6 40 A 34 34 0 0 1 74 40"
            stroke={primaryColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={arcLength}
            strokeDashoffset={strokeOffset}
            style={{
              transition:
                "stroke-dashoffset 0.55s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease",
            }}
            className={`transition-opacity duration-200 ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          />
        </svg>

        <div className="relative z-10 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
          <Image
            src={skill.icon}
            alt={skill.name}
            width={40}
            height={40}
            loading="eager"
            decoding="async"
            className="object-contain h-9 w-9 sm:h-10 sm:w-10"
          />
        </div>
      </div>

      <span
        className="text-xs sm:text-[13px] font-bold text-slate-800 dark:text-slate-100 text-center leading-tight transition-colors"
        style={{
          color: isActive ? primaryColor : undefined,
        }}
      >
        {skill.name}
      </span>

      <span className="mt-1 text-[10px] font-mono text-slate-400 dark:text-slate-500">
        {projectCount} {projectCount === 1 ? "project" : "projects"}
      </span>
    </button>
  );
}

interface SkillsSectionProps {
  initialGitHubData?: GitHubActivityData;
}

export function SkillsSection({ initialGitHubData }: SkillsSectionProps) {
  const { currentColorTheme } = useTheme();

  // Flatten and enrich skills with category IDs
  const allEnrichedSkills = useMemo<EnrichedSkill[]>(() => {
    const out: EnrichedSkill[] = [];
    for (const cat of skillCategories) {
      const tabMeta =
        CATEGORY_TABS.find((t) => t.sourceTitle === cat.title) ?? CATEGORY_TABS[0];
      for (const s of cat.skills) {
        out.push({
          ...s,
          categoryId: tabMeta.id,
          categoryLabel: tabMeta.useCaseLabel,
        });
      }
    }
    return out;
  }, []);

  const [desktopFilter, setDesktopFilter] = useState<CategoryFilterId>("all");
  const [mobileCategory, setMobileCategory] =
    useState<Exclude<CategoryFilterId, "all">>("frontend");
  const [selectedSkillName, setSelectedSkillName] = useState<string>("PHP");

  // Desktop filtered skills
  const desktopSkills = useMemo(() => {
    if (desktopFilter === "all") return allEnrichedSkills;
    return allEnrichedSkills.filter((s) => s.categoryId === desktopFilter);
  }, [allEnrichedSkills, desktopFilter]);

  // Mobile filtered skills (always scoped to active tab for clean compact layout)
  const mobileSkills = useMemo(
    () => allEnrichedSkills.filter((s) => s.categoryId === mobileCategory),
    [allEnrichedSkills, mobileCategory]
  );

  // Selected skill object (falls back to first available)
  const inspectedSkill = useMemo(() => {
    return (
      allEnrichedSkills.find((s) => s.name === selectedSkillName) ??
      allEnrichedSkills[0]
    );
  }, [allEnrichedSkills, selectedSkillName]);

  const getProofForSkill = (skillName: string) => {
    const proof = SKILL_PROOF_MAP[skillName];
    const matchedProjects = (proof?.projectIds ?? [])
      .map((id) => projectsData.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
    const matchedTools = (proof?.toolIds ?? [])
      .map((id) => utilityToolsData.find((t) => t.id === id))
      .filter((t): t is NonNullable<typeof t> => Boolean(t));

    return {
      tagline:
        proof?.tagline ??
        "Production-ready technology applied across full-stack architectures.",
      experienceNote: proof?.experienceNote,
      projects: matchedProjects,
      tools: matchedTools,
      totalCount: matchedProjects.length + matchedTools.length,
    };
  };

  const inspectedProof = getProofForSkill(inspectedSkill.name);

  // Split skills into 2 balanced rows for opposing marquee ribbons
  const midpoint = Math.ceil(allEnrichedSkills.length / 2);
  const marqueeRowA = allEnrichedSkills.slice(0, midpoint);
  const marqueeRowB = allEnrichedSkills.slice(midpoint);

  const handleDesktopFilterChange = (nextFilter: CategoryFilterId) => {
    setDesktopFilter(nextFilter);
    const nextList =
      nextFilter === "all"
        ? allEnrichedSkills
        : allEnrichedSkills.filter((s) => s.categoryId === nextFilter);
    if (!nextList.some((s) => s.name === selectedSkillName) && nextList[0]) {
      setSelectedSkillName(nextList[0].name);
    }
  };

  const handleMobileTabChange = (nextCat: Exclude<CategoryFilterId, "all">) => {
    setMobileCategory(nextCat);
    const nextList = allEnrichedSkills.filter((s) => s.categoryId === nextCat);
    if (nextList[0]) {
      setSelectedSkillName(nextList[0].name);
    }
  };

  const inspectedLevel = inspectedSkill.level ?? 85;
  const ringRadius = 26;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - inspectedLevel / 100);

  return (
    <section
      id="skills"
      className="contain-section relative py-20 px-4 sm:px-6 lg:px-8 w-full max-w-full overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-primary/10"
            style={{ color: currentColorTheme.primary }}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>My Arsenal</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-3">
            Technical Skills &amp; Technologies
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2">
            Click or tap any technology to inspect proficiency and real production projects built with it.
          </p>
          <div
            className="h-1 w-12 mx-auto rounded-full mt-3"
            style={{ backgroundColor: currentColorTheme.primary }}
          />
        </div>

        {/* ================= OPPOSING DUAL MARQUEE TECH RIBBONS ================= */}
        <div
          aria-hidden="true"
          className="mb-8 sm:mb-10 space-y-2.5 select-none opacity-85"
        >
          <div className={styles.marqueeMask}>
            <div className={styles.marqueeTrackLeft}>
              {[...marqueeRowA, ...marqueeRowA].map((s, idx) => (
                <button
                  key={`ribbon-a-${s.name}-${idx}`}
                  type="button"
                  tabIndex={-1}
                  onClick={() => {
                    setSelectedSkillName(s.name);
                    setDesktopFilter("all");
                  }}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-sm text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-primary transition-colors cursor-pointer"
                >
                  <Image
                    src={s.icon}
                    alt=""
                    width={16}
                    height={16}
                    className="w-4 h-4 object-contain"
                  />
                  <span className="whitespace-nowrap">{s.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.marqueeMask}>
            <div className={styles.marqueeTrackRight}>
              {[...marqueeRowB, ...marqueeRowB].map((s, idx) => (
                <button
                  key={`ribbon-b-${s.name}-${idx}`}
                  type="button"
                  tabIndex={-1}
                  onClick={() => {
                    setSelectedSkillName(s.name);
                    setDesktopFilter("all");
                  }}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50/90 dark:bg-slate-900/75 border border-slate-200/70 dark:border-slate-800 shadow-sm text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-primary transition-colors cursor-pointer"
                >
                  <Image
                    src={s.icon}
                    alt=""
                    width={16}
                    height={16}
                    className="w-4 h-4 object-contain"
                  />
                  <span className="whitespace-nowrap">{s.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ================= DESKTOP: Interactive Stack Matrix + Skill Inspector ================= */}
        <div className="hidden md:block mb-12">
          {/* Live Data-Flow Connector SVG Hub */}
          <SkillsDataFlowHub
            activeCategory={desktopFilter}
            primaryColor={currentColorTheme.primary}
            accentColor={currentColorTheme.accent}
            onSelectCategory={(cat) => handleDesktopFilterChange(cat)}
          />

          {/* Use-Case Filter Tabs */}
          <div className="flex items-center justify-center gap-2 flex-wrap mb-7">
            <button
              type="button"
              onClick={() => handleDesktopFilterChange("all")}
              className={`relative px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                desktopFilter === "all"
                  ? "text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {desktopFilter === "all" && (
                <motion.span
                  layoutId="desktop-skill-filter"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-full shadow-sm -z-10"
                  style={{ backgroundColor: currentColorTheme.primary }}
                />
              )}
              <span>All Arsenal ({allEnrichedSkills.length})</span>
            </button>

            {CATEGORY_TABS.map((tab) => {
              const isSelected = desktopFilter === tab.id;
              const count = allEnrichedSkills.filter(
                (s) => s.categoryId === tab.id
              ).length;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleDesktopFilterChange(tab.id)}
                  className={`relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                    isSelected
                      ? "text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="desktop-skill-filter"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-full shadow-sm -z-10"
                      style={{ backgroundColor: currentColorTheme.primary }}
                    />
                  )}
                  <SkillCategoryLottieIcon category={tab.id} className="w-4 h-4 shrink-0" />
                  <span>
                    {tab.useCaseLabel} ({count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Matrix + Sticky Skill Inspector Grid */}
          <div className="grid grid-cols-12 gap-6 items-start">
            {/* LEFT (7 cols): Interactive Constellation Grid */}
            <div className="col-span-7 lg:col-span-8 p-5 lg:p-6 rounded-3xl bg-white/95 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Compass
                    className="w-3.5 h-3.5"
                    style={{ color: currentColorTheme.primary }}
                  />
                  <span>Interactive Stack Matrix</span>
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  Click any skill to inspect proof &rarr;
                </span>
              </div>

              <div className="grid grid-cols-3 lg:grid-cols-4 gap-3.5">
                {desktopSkills.map((skill) => {
                  const count = getProofForSkill(skill.name).totalCount;
                  return (
                    <SkillMatrixCard
                      key={skill.name}
                      skill={skill}
                      isSelected={inspectedSkill.name === skill.name}
                      primaryColor={currentColorTheme.primary}
                      projectCount={count}
                      onSelect={() => setSelectedSkillName(skill.name)}
                    />
                  );
                })}
              </div>
            </div>

            {/* RIGHT (5 cols): Live Sticky Skill Inspector */}
            <div className="col-span-5 lg:col-span-4 sticky top-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={inspectedSkill.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="relative rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/85 dark:border-slate-800 shadow-xl overflow-hidden p-6 space-y-5"
                >
                  {/* Soft Internal Radial Accent */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 w-48 h-48 rounded-full opacity-15"
                    style={{
                      background: `radial-gradient(circle, ${currentColorTheme.primary} 0%, transparent 70%)`,
                    }}
                  />

                  {/* Skill Header + Circular Proficiency Ring */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-center shrink-0 p-2">
                        <Image
                          src={inspectedSkill.icon}
                          alt={inspectedSkill.name}
                          width={32}
                          height={32}
                          className="w-8 h-8 object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <span
                          className="text-[10px] font-mono font-bold uppercase tracking-wider block"
                          style={{ color: currentColorTheme.primary }}
                        >
                          {inspectedSkill.categoryLabel}
                        </span>
                        <h3 className="text-lg font-black text-slate-900 dark:text-white truncate">
                          {inspectedSkill.name}
                        </h3>
                      </div>
                    </div>

                    {/* Circular Ring Gauge */}
                    <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
                      <svg className="w-14 h-14 -rotate-90" viewBox="0 0 60 60">
                        <circle
                          cx="30"
                          cy="30"
                          r={ringRadius}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="4"
                          className="text-slate-100 dark:text-slate-800"
                        />
                        <circle
                          cx="30"
                          cy="30"
                          r={ringRadius}
                          fill="none"
                          stroke={currentColorTheme.primary}
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeDasharray={ringCircumference}
                          strokeDashoffset={ringOffset}
                          style={{
                            transition: "stroke-dashoffset 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                          }}
                        />
                      </svg>
                      <span className="absolute text-[11px] font-black font-mono text-slate-900 dark:text-white">
                        {inspectedLevel}%
                      </span>
                    </div>
                  </div>

                  {/* Role Summary */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {inspectedProof.tagline}
                  </p>

                  {inspectedProof.experienceNote && (
                    <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 flex items-start gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: currentColorTheme.primary }}
                      />
                      <span>{inspectedProof.experienceNote}</span>
                    </div>
                  )}

                  {/* Real Projects Proof List */}
                  <div className="space-y-2.5 pt-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <FolderKanban
                          className="w-3.5 h-3.5"
                          style={{ color: currentColorTheme.primary }}
                        />
                        <span>Used In ({inspectedProof.totalCount})</span>
                      </span>
                      <a
                        href="#projects"
                        className="text-[11px] font-bold hover:underline"
                        style={{ color: currentColorTheme.primary }}
                      >
                        All Projects &rarr;
                      </a>
                    </div>

                    <div className="space-y-2 max-h-[260px] overflow-y-auto pr-0.5">
                      {inspectedProof.projects.map((proj) => (
                        <a
                          key={proj.id}
                          href={proj.liveUrl || proj.githubUrl || "#projects"}
                          target={proj.liveUrl || proj.githubUrl ? "_blank" : undefined}
                          rel={proj.liveUrl || proj.githubUrl ? "noopener noreferrer" : undefined}
                          className="group flex items-center justify-between gap-2.5 p-2.5 rounded-xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/75 dark:border-slate-700/75 hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors truncate">
                              {proj.title}
                            </p>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                              {proj.company ? proj.company : proj.badge || "Personal Build"}
                            </p>
                          </div>
                          <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-primary shrink-0" />
                        </a>
                      ))}

                      {inspectedProof.tools.map((tool) => (
                        <a
                          key={tool.id}
                          href={tool.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-2.5 p-2.5 rounded-xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/75 dark:border-slate-700/75 hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors truncate">
                              {tool.name}
                            </p>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                              {tool.tag}
                            </p>
                          </div>
                          <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-primary shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ================= MOBILE: Category Tabs + Tap-to-Reveal Gauge + Inline Proof ================= */}
        <div className="md:hidden mb-10 space-y-4">
          {/* Compact Live Data-Flow Connector SVG Hub */}
          <SkillsDataFlowHub
            activeCategory={mobileCategory}
            primaryColor={currentColorTheme.primary}
            accentColor={currentColorTheme.accent}
            onSelectCategory={(cat) => handleMobileTabChange(cat)}
          />

          {/* Category Segmented Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {CATEGORY_TABS.map((tab) => {
              const isSelected = mobileCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleMobileTabChange(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold shrink-0 transition-all active:scale-95 ${
                    isSelected
                      ? "text-white shadow-sm"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  }`}
                  style={
                    isSelected
                      ? { backgroundColor: currentColorTheme.primary }
                      : undefined
                  }
                >
                  <SkillCategoryLottieIcon category={tab.id} className="w-4 h-4 shrink-0" />
                  <span>{tab.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Tap any skill to animate gauge
            </span>
            <span
              className="text-[11px] font-mono font-bold"
              style={{ color: currentColorTheme.primary }}
            >
              {mobileSkills.length} skills
            </span>
          </div>

          {/* Compact 2-Col Tap Grid */}
          <div className="grid grid-cols-2 gap-3">
            {mobileSkills.map((skill) => {
              const count = getProofForSkill(skill.name).totalCount;
              return (
                <SkillMatrixCard
                  key={skill.name}
                  skill={skill}
                  isSelected={inspectedSkill.name === skill.name}
                  primaryColor={currentColorTheme.primary}
                  projectCount={count}
                  onSelect={() => setSelectedSkillName(skill.name)}
                />
              );
            })}
          </div>

          {/* Mobile Selected Skill Proof Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`mobile-proof-${inspectedSkill.name}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/85 dark:border-slate-800 shadow-md space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Image
                    src={inspectedSkill.icon}
                    alt={inspectedSkill.name}
                    width={24}
                    height={24}
                    className="w-6 h-6 object-contain shrink-0"
                  />
                  <div className="min-w-0">
                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                      {inspectedSkill.name}
                    </h4>
                    <p className="text-[10.5px] font-mono text-slate-400">
                      Proficiency: {inspectedLevel}% &bull; Used in{" "}
                      {inspectedProof.totalCount} builds
                    </p>
                  </div>
                </div>
                <Zap
                  className="w-4 h-4 shrink-0"
                  style={{ color: currentColorTheme.primary }}
                />
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {inspectedProof.tagline}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {inspectedProof.projects.map((proj) => (
                  <a
                    key={proj.id}
                    href={proj.liveUrl || proj.githubUrl || "#projects"}
                    target={proj.liveUrl || proj.githubUrl ? "_blank" : undefined}
                    rel={proj.liveUrl || proj.githubUrl ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-200"
                  >
                    <span>{proj.title}</span>
                    <ExternalLink className="w-2.5 h-2.5 opacity-70" />
                  </a>
                ))}
                {inspectedProof.tools.map((tool) => (
                  <a
                    key={tool.id}
                    href={tool.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-200"
                  >
                    <span>{tool.name}</span>
                    <ExternalLink className="w-2.5 h-2.5 opacity-70" />
                  </a>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Live GitHub Open Source Activity Wall */}
        <GitHubActivityCard initialData={initialGitHubData} />
      </div>
    </section>
  );
}
