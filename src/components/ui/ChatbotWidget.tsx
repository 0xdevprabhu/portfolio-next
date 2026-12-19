"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "../theme/ThemeProvider";
import { X } from "lucide-react";
import { LivingBotSvg } from "./LivingBotSvg";

const ChatbotDialog = dynamic(
  () => import("./ChatbotDialog").then((m) => m.ChatbotDialog),
  { ssr: false }
);

interface ChatbotWidgetProps {
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function ChatbotWidget({
  isOpen: controlledOpen,
  onOpenChange,
}: ChatbotWidgetProps = {}) {
  const { currentColorTheme } = useTheme();
  const [internalOpen, setInternalOpen] = useState(false);

  const isControlled = typeof controlledOpen === "boolean";
  const isOpen = isControlled ? controlledOpen : internalOpen;

  const setOpen = (next: boolean) => {
    if (!isControlled) {
      setInternalOpen(next);
    }
    onOpenChange?.(next);
  };

  return (
    <>
      {/* Desktop Floating AI Assistant Trigger (Mobile accesses AI Chat via Thumb-Zone Radial Fan-Out) */}
      <button
        type="button"
        onClick={() => setOpen(!isOpen)}
        aria-label="Toggle AI Assistant"
        className="hidden lg:flex fixed bottom-6 right-6 z-40 h-12 w-12 items-center justify-center rounded-full text-white shadow-xl transition-transform duration-200 hover:scale-110 active:scale-95 group focus:outline-none focus:ring-4 focus:ring-primary/40"
        style={{
          backgroundColor: currentColorTheme.primary,
          boxShadow: `0 8px 25px ${currentColorTheme.primary}66`,
        }}
      >
        {isOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <LivingBotSvg className="h-7 w-7" />
        )}
      </button>

      {isOpen && <ChatbotDialog onClose={() => setOpen(false)} />}
    </>
  );
}
