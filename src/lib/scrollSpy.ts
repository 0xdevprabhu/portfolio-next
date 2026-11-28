"use client";

/**
 * Centralized, zero-rerender scroll & section-spy coordinator.
 * Replaces multiple competing window scroll listeners and layout-thrashing
 * getBoundingClientRect() loops across Navbar, BreadcrumbNav, ScrollProgress, and Footer.
 */

export const SECTION_IDS = [
  "home",
  "about",
  "skills",
  "experience",
  "projects",
  "certifications",
  "contact",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export interface ScrollMetrics {
  scrollY: number;
  progress: number;
  isScrolled: boolean;
}

type SectionListener = (section: SectionId) => void;
type MetricsListener = (metrics: ScrollMetrics) => void;

let currentSection: SectionId = "home";
let currentMetrics: ScrollMetrics = { scrollY: 0, progress: 0, isScrolled: false };

const sectionListeners = new Set<SectionListener>();
const metricsListeners = new Set<MetricsListener>();

let isInitialized = false;
let rafId: number | null = null;
let intersectionObserver: IntersectionObserver | null = null;
const sectionRatios = new Map<SectionId, number>();

let scrollLock: { target: SectionId; targetTop: number; expiresAt: number } | null = null;

function computeMetrics(): ScrollMetrics {
  const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
  const docHeight =
    document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress =
    docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
  return {
    scrollY,
    progress,
    isScrolled: scrollY > 15,
  };
}

function notifySection(next: SectionId) {
  if (next === currentSection) return;
  currentSection = next;
  sectionListeners.forEach((cb) => cb(next));
}

function evaluateActiveSection(scrollY: number) {
  if (scrollLock) {
    if (
      Math.abs(scrollY - scrollLock.targetTop) <= 12 ||
      Date.now() > scrollLock.expiresAt
    ) {
      scrollLock = null;
    } else {
      return;
    }
  }

  if (scrollY < 60) {
    notifySection("home");
    return;
  }

  const nearBottom =
    window.innerHeight + scrollY >= document.documentElement.scrollHeight - 60;
  if (nearBottom) {
    notifySection("contact");
    return;
  }

  // Pick the section with highest visible ratio; fallback to last visible intersecting section
  let bestId: SectionId | null = null;
  let bestRatio = 0;
  for (const id of SECTION_IDS) {
    const ratio = sectionRatios.get(id) ?? 0;
    if (ratio > bestRatio) {
      bestRatio = ratio;
      bestId = id;
    }
  }
  if (bestId) {
    notifySection(bestId);
  }
}

function flushScrollFrame() {
  rafId = null;
  const next = computeMetrics();
  currentMetrics = next;
  metricsListeners.forEach((cb) => cb(next));
  evaluateActiveSection(next.scrollY);
}

function onScrollOrResize() {
  if (rafId !== null) return;
  rafId = requestAnimationFrame(flushScrollFrame);
}

function clearScrollLock() {
  scrollLock = null;
}

function ensureInitialized() {
  if (isInitialized || typeof window === "undefined") return;
  isInitialized = true;

  // Observe sections using passive IntersectionObserver instead of polling getBoundingClientRect()
  if ("IntersectionObserver" in window) {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          sectionRatios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        evaluateActiveSection(window.scrollY || 0);
      },
      {
        rootMargin: "-18% 0px -45% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) intersectionObserver.observe(el);
    }
  }

  window.addEventListener("scroll", onScrollOrResize, { passive: true });
  window.addEventListener("resize", onScrollOrResize, { passive: true });
  window.addEventListener("wheel", clearScrollLock, { passive: true });
  window.addEventListener("touchstart", clearScrollLock, { passive: true });

  currentMetrics = computeMetrics();
  evaluateActiveSection(currentMetrics.scrollY);
}

export function subscribeActiveSection(cb: SectionListener): () => void {
  ensureInitialized();
  sectionListeners.add(cb);
  cb(currentSection);
  return () => {
    sectionListeners.delete(cb);
  };
}

export function subscribeScrollMetrics(cb: MetricsListener): () => void {
  ensureInitialized();
  metricsListeners.add(cb);
  cb(currentMetrics);
  return () => {
    metricsListeners.delete(cb);
  };
}

export function navigateToSection(href: string, updateHash = false) {
  if (!href.startsWith("#")) return;
  const sectionId = href.substring(1) as SectionId;
  notifySection(sectionId);

  const el = document.getElementById(sectionId);
  const targetTop =
    sectionId === "home" || !el
      ? 0
      : Math.max(0, el.getBoundingClientRect().top + window.scrollY - 24);

  scrollLock = {
    target: sectionId,
    targetTop,
    expiresAt: Date.now() + 900,
  };

  window.scrollTo({ top: targetTop, behavior: "smooth" });
  if (updateHash && typeof window !== "undefined") {
    window.history.replaceState(null, "", href);
  }
}
