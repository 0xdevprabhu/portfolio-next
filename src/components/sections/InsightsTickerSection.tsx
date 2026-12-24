"use client";

import React from "react";
import Link from "next/link";
import { useTheme } from "../theme/ThemeProvider";
import styles from "./InsightsTickerSection.module.css";
import {
  ArrowUpRight,
  BookOpen,
  Clock,
  Newspaper,
  Terminal,
  Sparkles,
} from "lucide-react";

export interface InsightTickerItem {
  slug: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
  readTime: string;
}

interface InsightsTickerSectionProps {
  notes: InsightTickerItem[];
  totalCount: number;
}

export function InsightsTickerSection({
  notes,
  totalCount,
}: InsightsTickerSectionProps) {
  const { currentColorTheme } = useTheme();

  if (!notes || notes.length === 0) {
    return null;
  }

  const totalNotes = totalCount || notes.length;
  const featuredNote = notes[0];
  const recentNotes = notes.slice(1, 3);
  const tickerItems = notes.slice(0, 5);
  // Duplicate array for seamless infinite loop
  const loopedTickerItems = [...tickerItems, ...tickerItems];

  return (
    <section
      aria-label="Engineering Field Notes"
      className="contain-section max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 my-10 sm:my-14"
    >
      <div className="relative rounded-[28px] overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.14)]">
        {/* ================= TOP: Terminal Newspaper Live Marquee Ticker ================= */}
        <div className="flex items-center bg-slate-950 text-slate-100 border-b border-slate-800/90 h-10 sm:h-11">
          {/* Pinned Left Masthead Tag */}
          <div
            className="shrink-0 h-full px-3 sm:px-4 flex items-center gap-2 border-r border-slate-800 z-10 bg-slate-950"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <Terminal
              className="w-3.5 h-3.5 hidden sm:block"
              style={{ color: currentColorTheme.accent }}
            />
            <span className="text-[10px] sm:text-[11px] font-mono font-extrabold tracking-widest uppercase whitespace-nowrap">
              FIELD NOTES
            </span>
          </div>

          {/* Infinite Scrolling Headlines (Pauses on Hover) */}
          <div className={styles.tickerViewport}>
            <div className={styles.tickerTrack}>
              {loopedTickerItems.map((note, idx) => (
                <Link
                  key={`${note.slug}-${idx}`}
                  href={`/insights/${note.slug}`}
                  className="group inline-flex items-center gap-2.5 px-4 sm:px-5 text-[11px] sm:text-xs font-mono text-slate-300 hover:text-white transition-colors whitespace-nowrap"
                >
                  <span
                    className="px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wider text-slate-950"
                    style={{
                      backgroundColor:
                        idx % tickerItems.length === 0
                          ? "#34d399"
                          : currentColorTheme.accent,
                    }}
                  >
                    {idx % tickerItems.length === 0 ? "NEW" : note.category}
                  </span>
                  <span className="font-semibold group-hover:underline underline-offset-4">
                    {note.title}
                  </span>
                  <span className="text-slate-400 text-[10px]">
                    &bull; {note.readTime}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-slate-600 pl-2 select-none"
                  >
                    ///
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* ================= MAIN: Editorial Terminal Bento Strip ================= */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200/80 dark:divide-slate-800">

          {/* LEFT (7 cols): Featured Editorial Dispatch */}
          <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              {/* Editorial Issue Metadata */}
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="inline-flex items-center gap-2 flex-wrap">
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider"
                    style={{
                      backgroundColor: `${currentColorTheme.primary}14`,
                      color: currentColorTheme.primary,
                    }}
                  >
                    <Newspaper className="w-3 h-3" />
                    <span>Issue #{String(totalNotes).padStart(2, "0")}</span>
                  </span>

                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {featuredNote.publishedAt}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400">
                  <Clock className="w-3 h-3" />
                  <span>{featuredNote.readTime}</span>
                </span>
              </div>

              {/* Headline & Excerpt */}
              <div>
                <Link
                  href={`/insights/${featuredNote.slug}`}
                  className="group inline-block"
                >
                  <h3 className="text-lg sm:text-xl font-black tracking-tight text-slate-900 dark:text-white group-hover:text-primary transition-colors leading-snug">
                    {featuredNote.title}
                  </h3>
                </Link>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                  {featuredNote.summary}
                </p>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between gap-3 pt-1 flex-wrap">
              <Link
                href={`/insights/${featuredNote.slug}`}
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
                style={{
                  background: `linear-gradient(135deg, ${currentColorTheme.accent}, ${currentColorTheme.primary})`,
                }}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Read Field Note</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <span className="text-[10.5px] font-mono text-slate-400 dark:text-slate-500 hidden sm:inline">
                {featuredNote.category} &bull; Hover ticker to pause
              </span>
            </div>
          </div>

          {/* RIGHT (5 cols): Recent Dispatches Mini-Index + All Notes Archive CTA */}
          <div className="lg:col-span-5 p-5 sm:p-6 bg-slate-50/70 dark:bg-slate-950/50 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Sparkles
                    className="w-3 h-3"
                    style={{ color: currentColorTheme.primary }}
                  />
                  <span>More From The Lab</span>
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  {totalNotes} articles
                </span>
              </div>

              <div className="space-y-2">
                {recentNotes.map((note, idx) => (
                  <Link
                    key={note.slug}
                    href={`/insights/${note.slug}`}
                    className="group flex items-start justify-between gap-3 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all hover:-translate-y-0.5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400 mb-0.5">
                        <span style={{ color: currentColorTheme.primary }} className="font-bold">
                          #{String(idx + 2).padStart(2, "0")}
                        </span>
                        <span>&bull;</span>
                        <span>{note.readTime}</span>
                      </div>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-primary transition-colors line-clamp-1">
                        {note.title}
                      </p>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-primary shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/insights"
              className="group w-full py-2.5 px-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-xs font-mono font-bold text-slate-800 dark:text-slate-100 flex items-center justify-between transition-colors"
            >
              <span>Browse All {totalNotes} Field Notes</span>
              <span
                className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-0.5"
                style={{ color: currentColorTheme.primary }}
              >
                <span>/insights</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
