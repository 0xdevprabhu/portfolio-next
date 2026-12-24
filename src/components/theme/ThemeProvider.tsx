"use client";

import React, { createContext, useContext, useEffect, useLayoutEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { curatedThemes, radiusPresets, fullColorSwatches } from "@/data/themes";
import { ColorTheme, RadiusTheme } from "@/types";
import { applyDynamicThemeCursors } from "@/lib/dynamicCursors";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const COLOR_ID_KEY = "prabhu_portfolio_color_id";
const COLOR_LOCKED_KEY = "prabhu_portfolio_color_locked";
const RADIUS_ID_KEY = "prabhu_portfolio_radius_id";

function hexToRgb(hex: string): [number, number, number] | null {
  const clean = hex.replace("#", "").trim();
  if (!/^[0-9a-f]{6}$/i.test(clean)) return null;
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function hexToGlow(hex: string, alpha = 0.4): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return `rgba(2, 132, 199, ${alpha})`;
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
}

function shiftHex(hex: string, delta: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  const clamp = (n: number) => Math.max(0, Math.min(255, n + delta));
  const toHex = (n: number) => clamp(n).toString(16).padStart(2, "0");
  return `#${toHex(rgb[0])}${toHex(rgb[1])}${toHex(rgb[2])}`;
}

function resolveColorThemeById(id: string): ColorTheme | undefined {
  const curated = curatedThemes.find((t) => t.id === id);
  if (curated) return curated;

  const swatch = fullColorSwatches.find((s) => s.id === id);
  if (swatch) {
    return {
      id: swatch.id,
      name: swatch.id,
      primary: swatch.p,
      dark: swatch.d,
      accent: swatch.a,
      glow: hexToGlow(swatch.p, 0.4),
    };
  }

  if (id.startsWith("custom-")) {
    const rawHex = `#${id.slice("custom-".length)}`;
    if (/^#[0-9a-f]{6}$/i.test(rawHex)) {
      return {
        id,
        name: `Custom ${rawHex}`,
        primary: rawHex,
        dark: shiftHex(rawHex, -36),
        accent: shiftHex(rawHex, 42),
        glow: hexToGlow(rawHex, 0.4),
      };
    }
  }

  return undefined;
}

interface ThemeContextType {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (dark: boolean) => void;
  currentColorTheme: ColorTheme;
  setColorThemeById: (id: string) => void;
  setCustomHexColor: (hex: string) => void;
  currentRadius: RadiusTheme;
  setRadiusById: (id: string) => void;
  randomizeTheme: () => void;
  isThemeCustomizerOpen: boolean;
  setIsThemeCustomizerOpen: (open: boolean) => void;
  isFastTrack: boolean;
  toggleFastTrack: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [currentColorTheme, setCurrentColorTheme] = useState<ColorTheme>(curatedThemes[0]);
  const [currentRadius, setCurrentRadius] = useState<RadiusTheme>(radiusPresets[3]); // curved by default
  const [isThemeCustomizerOpen, setIsThemeCustomizerOpen] = useState<boolean>(false);
  const [isFastTrack, setIsFastTrack] = useState<boolean>(false);

  // Apply CSS Variables to root (including dynamic theme-matched native SVG cursors)
  const applyColorThemeVariables = (theme: ColorTheme, darkOverride?: boolean) => {
    const root = document.documentElement;
    root.style.setProperty("--primary", theme.primary);
    root.style.setProperty("--primary-dark", theme.dark);
    root.style.setProperty("--primary-light", theme.accent);
    root.style.setProperty("--accent", theme.accent);
    root.style.setProperty("--shadow-glow", theme.glow);
    const activeDark =
      typeof darkOverride === "boolean"
        ? darkOverride
        : root.classList.contains("dark");
    applyDynamicThemeCursors(theme.primary, theme.accent, activeDark);
  };

  const applyRadiusVariables = (radius: RadiusTheme) => {
    const root = document.documentElement;
    Object.entries(radius.values).forEach(([key, val]) => {
      root.style.setProperty(key, val);
    });
  };

  // On initial mount, read preferences before first paint to avoid color flash
  useIsomorphicLayoutEffect(() => {
    try {
      // 1. Dark Mode: default to false (Light Mode)
      const savedDark = localStorage.getItem("prabhu_portfolio_dark");
      if (savedDark !== null) {
        const isDark = savedDark === "true";
        setIsDarkMode(isDark);
        if (isDark) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      } else {
        document.documentElement.classList.remove("dark");
      }

      // 2. Color Theme: honor explicitly chosen theme across refreshes; auto-shuffle otherwise
      const lastColorId = localStorage.getItem(COLOR_ID_KEY);
      const isColorLocked = localStorage.getItem(COLOR_LOCKED_KEY) === "true";
      const restoredTheme =
        isColorLocked && lastColorId ? resolveColorThemeById(lastColorId) : undefined;

      if (restoredTheme) {
        setCurrentColorTheme(restoredTheme);
        applyColorThemeVariables(restoredTheme);
      } else {
        const availableThemes = curatedThemes.filter((t) => t.id !== lastColorId);
        const chosenTheme =
          availableThemes.length > 0
            ? availableThemes[Math.floor(Math.random() * availableThemes.length)]
            : curatedThemes[Math.floor(Math.random() * curatedThemes.length)];
        setCurrentColorTheme(chosenTheme);
        applyColorThemeVariables(chosenTheme);
        try {
          localStorage.setItem(COLOR_ID_KEY, chosenTheme.id);
        } catch {}
      }

      // 3. Corner Radius: restore saved preset if present, otherwise default to Curved
      const savedRadiusId = localStorage.getItem(RADIUS_ID_KEY);
      const resolvedRadius =
        radiusPresets.find((r) => r.id === savedRadiusId) ??
        radiusPresets.find((r) => r.id === "curved") ??
        radiusPresets[3];
      setCurrentRadius(resolvedRadius);
      applyRadiusVariables(resolvedRadius);

      // 4. Fast Track
      const savedFastTrack = localStorage.getItem("fastTrackMode");
      if (savedFastTrack === "true") {
        setIsFastTrack(true);
      }
    } catch {
      applyColorThemeVariables(curatedThemes[0]);
      applyRadiusVariables(radiusPresets[3]);
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      try {
        localStorage.setItem("prabhu_portfolio_dark", String(next));
      } catch {}
      applyDynamicThemeCursors(currentColorTheme.primary, currentColorTheme.accent, next);
      return next;
    });
  };

  const setDarkMode = (dark: boolean) => {
    setIsDarkMode(dark);
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    try {
      localStorage.setItem("prabhu_portfolio_dark", String(dark));
    } catch {}
    applyDynamicThemeCursors(currentColorTheme.primary, currentColorTheme.accent, dark);
  };

  const setColorThemeById = (id: string) => {
    const themeToSet = resolveColorThemeById(id);
    if (themeToSet) {
      setCurrentColorTheme(themeToSet);
      applyColorThemeVariables(themeToSet);
      try {
        localStorage.setItem(COLOR_ID_KEY, themeToSet.id);
        localStorage.setItem(COLOR_LOCKED_KEY, "true");
      } catch {}
    }
  };

  const setCustomHexColor = (hex: string) => {
    const normalized = hex.startsWith("#") ? hex : `#${hex}`;
    const customTheme: ColorTheme = {
      id: `custom-${normalized.slice(1).toLowerCase()}`,
      name: `Custom ${normalized}`,
      primary: normalized,
      dark: shiftHex(normalized, -36),
      accent: shiftHex(normalized, 42),
      glow: hexToGlow(normalized, 0.4),
    };
    setCurrentColorTheme(customTheme);
    applyColorThemeVariables(customTheme);
    try {
      localStorage.setItem(COLOR_ID_KEY, customTheme.id);
      localStorage.setItem(COLOR_LOCKED_KEY, "true");
    } catch {}
  };

  const setRadiusById = (id: string) => {
    const radius = radiusPresets.find((r) => r.id === id);
    if (radius) {
      setCurrentRadius(radius);
      applyRadiusVariables(radius);
      try {
        localStorage.setItem(RADIUS_ID_KEY, radius.id);
      } catch {}
    }
  };

  const randomizeTheme = () => {
    const availableThemes = curatedThemes.filter((t) => t.id !== currentColorTheme.id);
    const chosenTheme =
      availableThemes.length > 0
        ? availableThemes[Math.floor(Math.random() * availableThemes.length)]
        : curatedThemes[0];

    setCurrentColorTheme(chosenTheme);
    applyColorThemeVariables(chosenTheme);

    try {
      localStorage.setItem(COLOR_ID_KEY, chosenTheme.id);
      localStorage.removeItem(COLOR_LOCKED_KEY);
    } catch {}
  };

  const toggleFastTrack = () => {
    setIsFastTrack((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("fastTrackMode", String(next));
      } catch {}
      return next;
    });
  };

  return (
    <ThemeContext.Provider
      value={{
        isDarkMode,
        toggleDarkMode,
        setDarkMode,
        currentColorTheme,
        setColorThemeById,
        setCustomHexColor,
        currentRadius,
        setRadiusById,
        randomizeTheme,
        isThemeCustomizerOpen,
        setIsThemeCustomizerOpen,
        isFastTrack,
        toggleFastTrack,
      }}
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
