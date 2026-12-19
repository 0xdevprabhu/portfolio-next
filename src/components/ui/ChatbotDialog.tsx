"use client";

import React, { useState, useRef, useEffect } from "react";
import { useTheme } from "../theme/ThemeProvider";
import { navigateToSection } from "@/lib/scrollSpy";
import {
  Send,
  Sparkles,
  User,
  Minimize2,
  Mic,
  MicOff,
  Trash2,
  Check,
  ExternalLink,
  FileText,
  Palette,
  ArrowDownRight,
  Copy,
  Briefcase,
  Globe,
  Code2,
} from "lucide-react";
import { LivingBotSvg, ThinkingDotsSvg } from "./LivingBotSvg";

type PersonaMode = "recruiter" | "client" | "dev";

interface ChatAction {
  type: "navigate" | "theme" | "resume" | "copy_email" | "external";
  label: string;
  value: string;
}

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  actions?: ChatAction[];
}

const PERSONA_TABS: {
  id: PersonaMode;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "recruiter", label: "Recruiter", Icon: Briefcase },
  { id: "client", label: "Client", Icon: Globe },
  { id: "dev", label: "Dev", Icon: Code2 },
];

const INITIAL_FOLLOW_UPS = [
  "Show AI projects",
  "Shuffle color theme",
  "Open resume",
  "Hire Prabhu",
];

function renderFormattedText(text: string) {
  // Lightweight inline bold (**text**) + italic (*text*) + line breaks (zero markdown library bloat)
  const lines = text.split("\n");
  return lines.map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return (
      <React.Fragment key={lineIdx}>
        {lineIdx > 0 && <br />}
        {parts.map((part, idx) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong key={idx} className="font-bold">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith("*") && part.endsWith("*")) {
            return (
              <em key={idx} className="italic opacity-90">
                {part.slice(1, -1)}
              </em>
            );
          }
          return <React.Fragment key={idx}>{part}</React.Fragment>;
        })}
      </React.Fragment>
    );
  });
}

export function ChatbotDialog({ onClose }: { onClose: () => void }) {
  const { currentColorTheme, setDarkMode, toggleDarkMode, randomizeTheme } =
    useTheme();

  const [persona, setPersona] = useState<PersonaMode>("recruiter");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hi! I'm **Prabhu's Agentic AI v2**. I can answer questions AND **control this site live** — try *open resume*, *switch to dark mode*, or *shuffle theme*!",
      actions: [
        { type: "navigate", label: "View Projects", value: "#projects" },
        { type: "theme", label: "Shuffle Theme", value: "shuffle" },
      ],
    },
  ]);
  const [followUps, setFollowUps] = useState<string[]>(INITIAL_FOLLOW_UPS);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [supportsVoice, setSupportsVoice] = useState(false);
  const [typingText, setTypingText] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const win = window as unknown as {
      SpeechRecognition?: unknown;
      webkitSpeechRecognition?: unknown;
    };
    setSupportsVoice(Boolean(win.SpeechRecognition || win.webkitSpeechRecognition));
    return () => {
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading, typingText]);

  const executeAction = (action: {
    type: ChatAction["type"];
    value: string;
  }) => {
    switch (action.type) {
      case "navigate":
        navigateToSection(action.value, true);
        break;
      case "theme":
        if (action.value === "dark") setDarkMode(true);
        else if (action.value === "light") setDarkMode(false);
        else if (action.value === "toggle") toggleDarkMode();
        else randomizeTheme();
        break;
      case "resume":
        window.open(action.value, "_blank", "noopener,noreferrer");
        break;
      case "copy_email":
        navigator.clipboard?.writeText(action.value).catch(() => {});
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
        break;
      case "external":
        window.open(action.value, "_blank", "noopener,noreferrer");
        break;
    }
  };

  const revealBotReply = (
    fullText: string,
    actions: ChatAction[] | undefined,
    nextFollowUps: string[]
  ) => {
    if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    let idx = 0;
    const step = Math.max(2, Math.ceil(fullText.length / 26));
    setTypingText("");

    typingTimerRef.current = setInterval(() => {
      idx += step;
      if (idx >= fullText.length) {
        if (typingTimerRef.current) clearInterval(typingTimerRef.current);
        typingTimerRef.current = null;
        setTypingText(null);
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            sender: "bot",
            text: fullText,
            actions,
          },
        ]);
        setFollowUps(nextFollowUps);
      } else {
        setTypingText(fullText.slice(0, idx));
      }
    }, 18);
  };

  const sendQuery = async (rawText: string) => {
    const query = rawText.trim();
    if (!query || isLoading || typingText !== null) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: query,
    };

    const historyPayload = messages.slice(-6).map((m) => ({
      sender: m.sender,
      text: m.text,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          persona,
          history: historyPayload,
        }),
      });

      const data = await res.json();
      setIsLoading(false);

      if (data.autoAction) {
        executeAction(data.autoAction);
      }

      revealBotReply(
        data.reply || "I couldn't process that right now. Please try again!",
        Array.isArray(data.actions) ? data.actions : undefined,
        Array.isArray(data.followUps) && data.followUps.length > 0
          ? data.followUps
          : INITIAL_FOLLOW_UPS
      );
    } catch {
      setIsLoading(false);
      revealBotReply(
        "Connection error. Reach Prabhu directly at **0xdevprabhu@gmail.com**!",
        [{ type: "copy_email", label: "Copy Email", value: "0xdevprabhu@gmail.com" }],
        INITIAL_FOLLOW_UPS
      );
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuery(inputValue);
  };

  const handleVoiceInput = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec || isListening) return;

    const rec = new SpeechRec();
    rec.lang = "en-IN";
    rec.interimResults = false;
    setIsListening(true);
    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (transcript) {
        setInputValue(transcript);
        sendQuery(transcript);
      }
    };
    rec.onerror = () => setIsListening(false);
    rec.onend = () => setIsListening(false);
    rec.start();
  };

  const handleClearChat = () => {
    if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    setTypingText(null);
    setMessages([
      {
        id: "welcome-" + Date.now(),
        sender: "bot",
        text: "Chat cleared! Ask me anything or try **Shuffle theme**, **Open resume**, or **Show projects**.",
        actions: [
          { type: "navigate", label: "View Projects", value: "#projects" },
          { type: "theme", label: "Shuffle Theme", value: "shuffle" },
        ],
      },
    ]);
    setFollowUps(INITIAL_FOLLOW_UPS);
  };

  const renderActionIcon = (type: ChatAction["type"]) => {
    switch (type) {
      case "navigate":
        return <ArrowDownRight className="w-3 h-3 shrink-0" />;
      case "theme":
        return <Palette className="w-3 h-3 shrink-0" />;
      case "resume":
        return <FileText className="w-3 h-3 shrink-0" />;
      case "copy_email":
        return copiedEmail ? (
          <Check className="w-3 h-3 text-emerald-500 shrink-0" />
        ) : (
          <Copy className="w-3 h-3 shrink-0" />
        );
      case "external":
        return <ExternalLink className="w-3 h-3 shrink-0" />;
    }
  };

  return (
    <div
      role="dialog"
      aria-label="AI Chat Assistant"
      className="fixed bottom-20 inset-x-3 sm:inset-x-auto sm:right-6 lg:bottom-24 z-[70] w-auto sm:w-[400px] h-[min(72dvh,500px)] sm:h-[520px] rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden text-slate-900 dark:text-slate-100 animate-slideUp"
    >
      {/* Header + Live Persona Switcher */}
      <div
        className="px-4 pt-3 pb-2.5 text-white space-y-2.5"
        style={{ backgroundColor: currentColorTheme.primary }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1 rounded-full bg-white/20">
              <LivingBotSvg className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm leading-tight flex items-center gap-1.5">
                <span>Prabhu&apos;s AI Agent</span>
                <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded-full bg-white/20">
                  v2
                </span>
                <Sparkles className="h-3 w-3 text-yellow-300" />
              </h4>
              <span className="text-[10px] text-white/80">
                Can answer &amp; control this site live
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleClearChat}
              className="p-1.5 rounded-lg hover:bg-white/20 text-white/90 transition-colors"
              aria-label="Clear chat"
              title="Clear chat"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-white/20 text-white transition-colors"
              aria-label="Minimize chat"
            >
              <Minimize2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 3 Smart Persona Modes */}
        <div className="grid grid-cols-3 gap-1 p-0.5 rounded-xl bg-black/15">
          {PERSONA_TABS.map(({ id, label, Icon }) => {
            const active = persona === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setPersona(id)}
                className={`inline-flex items-center justify-center gap-1 py-1 rounded-lg text-[10.5px] font-bold transition-all ${
                  active
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-white/85 hover:bg-white/10"
                }`}
              >
                <Icon className="w-3 h-3" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-grow p-3.5 overflow-y-auto space-y-3 bg-slate-50/70 dark:bg-slate-950/60 text-xs sm:text-[13px]">
        {messages.map((msg) => (
          <div key={msg.id} className="space-y-1.5">
            <div
              className={`flex gap-2 ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.sender === "bot" && (
                <div
                  className="h-6 w-6 rounded-full flex items-center justify-center text-white shrink-0"
                  style={{ backgroundColor: currentColorTheme.primary }}
                >
                  <LivingBotSvg className="h-4 w-4" />
                </div>
              )}

              <div
                className={`p-3 rounded-2xl max-w-[82%] leading-relaxed ${
                  msg.sender === "user"
                    ? "text-white rounded-tr-none shadow-xs"
                    : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-tl-none text-slate-800 dark:text-slate-200 shadow-xs"
                }`}
                style={
                  msg.sender === "user"
                    ? { backgroundColor: currentColorTheme.primary }
                    : {}
                }
              >
                {renderFormattedText(msg.text)}
              </div>

              {msg.sender === "user" && (
                <div className="h-6 w-6 rounded-full bg-slate-300 dark:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 shrink-0">
                  <User className="h-3.5 w-3.5" />
                </div>
              )}
            </div>

            {/* Interactive Agentic Action Chips */}
            {msg.sender === "bot" && msg.actions && msg.actions.length > 0 && (
              <div className="pl-8 flex flex-wrap gap-1.5">
                {msg.actions.map((action) => (
                  <button
                    key={`${msg.id}-${action.label}`}
                    type="button"
                    onClick={() => executeAction(action)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10.5px] font-semibold text-slate-700 dark:text-slate-200 hover:border-primary hover:text-primary transition-colors shadow-2xs"
                  >
                    {renderActionIcon(action.type)}
                    <span>
                      {action.type === "copy_email" && copiedEmail
                        ? "Copied!"
                        : action.label}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Live Typewriter Bubble */}
        {typingText !== null && (
          <div className="flex gap-2 justify-start">
            <div
              className="h-6 w-6 rounded-full flex items-center justify-center text-white shrink-0"
              style={{ backgroundColor: currentColorTheme.primary }}
            >
              <LivingBotSvg className="h-4 w-4" />
            </div>
            <div className="p-3 rounded-2xl rounded-tl-none max-w-[82%] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 text-slate-800 dark:text-slate-200 shadow-xs leading-relaxed">
              {renderFormattedText(typingText)}
              <span className="inline-block w-1.5 h-3.5 ml-0.5 align-middle bg-primary animate-pulse" />
            </div>
          </div>
        )}

        {/* Thinking Indicator */}
        {isLoading && (
          <div className="flex gap-2 items-center text-slate-400 text-xs">
            <div
              className="h-6 w-6 rounded-full flex items-center justify-center text-white shrink-0"
              style={{ backgroundColor: currentColorTheme.primary }}
            >
              <LivingBotSvg className="h-4 w-4" />
            </div>
            <div className="px-3 py-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center gap-1.5">
              <ThinkingDotsSvg
                color={currentColorTheme.primary}
                className="w-8 h-3.5"
              />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Adaptive Follow-Up Chips */}
      {!isLoading && typingText === null && followUps.length > 0 && (
        <div className="px-3 py-2 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {followUps.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => sendQuery(chip)}
              className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-primary/10 text-[10.5px] font-semibold text-slate-600 dark:text-slate-300 shrink-0 transition-colors"
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      {/* Input Form with Optional Voice Mic */}
      <form
        onSubmit={handleFormSubmit}
        className="p-2.5 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-1.5"
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={`Ask in ${persona} mode...`}
          className="flex-grow min-w-0 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
        {supportsVoice && (
          <button
            type="button"
            onClick={handleVoiceInput}
            aria-label={isListening ? "Listening..." : "Voice input"}
            className={`p-2.5 rounded-xl border transition-colors shrink-0 ${
              isListening
                ? "bg-rose-500 text-white border-rose-500 animate-pulse"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:text-primary"
            }`}
          >
            {isListening ? (
              <MicOff className="h-4 w-4" />
            ) : (
              <Mic className="h-4 w-4" />
            )}
          </button>
        )}
        <button
          type="submit"
          disabled={isLoading || typingText !== null || !inputValue.trim()}
          aria-label="Send message"
          className="p-2.5 rounded-xl text-white shadow-xs transition-opacity hover:opacity-90 disabled:opacity-50 shrink-0"
          style={{ backgroundColor: currentColorTheme.primary }}
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
