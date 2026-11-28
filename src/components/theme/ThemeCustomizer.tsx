"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useTheme } from "./ThemeProvider";
import { Palette } from "lucide-react";

const ThemeCustomizerModal = dynamic(
  () => import("./ThemeCustomizerModal").then((m) => m.ThemeCustomizerModal),
  { ssr: false }
);

export function ThemeCustomizer() {
  const {
    currentColorTheme,
    isThemeCustomizerOpen,
    setIsThemeCustomizerOpen,
  } = useTheme();

  return (
    <>
      <button
        onClick={() => setIsThemeCustomizerOpen(true)}
        aria-label="Customize Theme & Appearance"
        className="fixed bottom-36 lg:bottom-24 right-4 sm:right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full text-white shadow-xl transition-transform duration-200 hover:scale-110 active:scale-95 group focus:outline-none focus:ring-4 focus:ring-primary/40"
        style={{
          backgroundColor: currentColorTheme.primary,
          boxShadow: `0 8px 25px ${currentColorTheme.primary}66`,
        }}
      >
        <Palette className="h-5 w-5 transition-transform group-hover:rotate-45" />
        <span className="sr-only">Customize theme</span>
      </button>

      {isThemeCustomizerOpen && <ThemeCustomizerModal />}
    </>
  );
}
