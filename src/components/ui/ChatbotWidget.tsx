"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "../theme/ThemeProvider";
import { Bot, X } from "lucide-react";

const ChatbotDialog = dynamic(
  () => import("./ChatbotDialog").then((m) => m.ChatbotDialog),
  { ssr: false }
);

export function ChatbotWidget() {
  const { currentColorTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle AI Assistant"
        className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full text-white shadow-xl transition-transform duration-200 hover:scale-110 active:scale-95 group focus:outline-none focus:ring-4 focus:ring-primary/40"
        style={{
          backgroundColor: currentColorTheme.primary,
          boxShadow: `0 8px 25px ${currentColorTheme.primary}66`,
        }}
      >
        {isOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <Bot className="h-5 w-5 transition-transform group-hover:rotate-12" />
        )}
      </button>

      {isOpen && <ChatbotDialog onClose={() => setIsOpen(false)} />}
    </>
  );
}
