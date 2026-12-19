import { NextRequest, NextResponse } from "next/server";

type PersonaMode = "recruiter" | "client" | "dev";

interface ChatAction {
  type: "navigate" | "theme" | "resume" | "copy_email" | "external";
  label: string;
  value: string;
}

interface ChatResponsePayload {
  reply: string;
  actions: ChatAction[];
  followUps: string[];
  autoAction?: {
    type: "navigate" | "theme" | "resume";
    value: string;
  };
}

interface IncomingHistoryItem {
  sender: "bot" | "user";
  text: string;
}

const PERSONA_INSTRUCTIONS: Record<PersonaMode, string> = {
  recruiter:
    "Speak in Recruiter Mode: concise, structured, hiring-focused bullet points highlighting impact, tech stack, certifications, and availability.",
  client:
    "Speak in Freelance Client Mode: friendly, business-focused, explaining custom websites, e-commerce, B2B portals, AI tools, timelines, and inviting them to message on WhatsApp or email.",
  dev:
    "Speak in Developer Mode: technical and architectural, discussing LAMP (PHP 8, Laravel, MySQL), Next.js App Router, TypeScript, Stockfish 19 UCI, Gemini API, and performance.",
};

const BASE_SYSTEM_PROMPT = `
You are Prabhu's Agentic Portfolio AI Assistant (v2) on 0xdevprabhu.vercel.app.
Prabhu P is an Elite Full Stack Developer, Freelance Web Developer, and LAMP Stack Specialist from Sivakasi, Tamil Nadu, India.

Key Profile:
- Role: Full Stack Developer at Noxlay Cyber Tech & Freelance Web Developer (Available for hire)
- Core Stack: PHP 8, Laravel, MySQL, Linux, Apache, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Python, Google Gemini API, Git
- Notable Projects:
  1. Grocerzap.in - Full-scale grocery e-commerce platform with Stripe payment
  2. ChessMate AI - Over-the-board chess analysis powered by Stockfish 19 UCI & Next.js
  3. ZipZap Jobs Portal - Automated multi-platform job aggregator & career tracker
  4. Sirenpyro.in & Factory Buddy - Fireworks showcase & B2B WhatsApp estimation portal
  5. Smartmenu - Interactive digital dining menu for restaurants
  6. Niranyafashions.in - Flagship apparel boutique e-commerce app
  7. Agent Platform, Foodcher.com & Noxlay.com
  8. Client-side Utility Tools (Image Cropper, QR Generator, PDF to Image, WebP Converter)
- Education: B.E. CSE, PSN College of Engineering & Technology (Anna University)
- Certifications: AWS Academy Cloud Architecting (60 hrs), TCS iON NQT - IT (70.30%), CADD Expert React JS, Noxlay Full Stack & Frontend, Gradtwin ML Intern
- Contact: Email: 0xdevprabhu@gmail.com | Phone/WhatsApp: +91 93440 95995 | GitHub: github.com/0xdevprabhu | LinkedIn: linkedin.com/in/0xdevprabhu

Keep replies concise (2-4 short sentences or crisp bullets), friendly, and helpful. Never fabricate facts.
`;

function detectAgenticIntent(
  message: string,
  persona: PersonaMode
): Omit<ChatResponsePayload, "reply"> & { fallbackReply: string } {
  const q = message.toLowerCase();

  // Theme / Dark / Light control
  if (q.includes("dark mode") || q.includes("dark theme") || q.includes("go dark")) {
    return {
      fallbackReply: "Switching the portfolio to **Dark Mode** now! Looks sleek, right?",
      autoAction: { type: "theme", value: "dark" },
      actions: [
        { type: "theme", label: "Light Mode", value: "light" },
        { type: "theme", label: "Shuffle Color", value: "shuffle" },
      ],
      followUps: ["Shuffle accent color", "Show projects", "Download resume"],
    };
  }

  if (q.includes("light mode") || q.includes("light theme") || q.includes("go light")) {
    return {
      fallbackReply: "Switching the portfolio to **Light Mode** for a crisp daytime view!",
      autoAction: { type: "theme", value: "light" },
      actions: [
        { type: "theme", label: "Dark Mode", value: "dark" },
        { type: "theme", label: "Shuffle Color", value: "shuffle" },
      ],
      followUps: ["Shuffle accent color", "Who is Prabhu?", "Contact Prabhu"],
    };
  }

  if (
    q.includes("change color") ||
    q.includes("shuffle") ||
    q.includes("new theme") ||
    q.includes("change theme") ||
    q.includes("theme")
  ) {
    return {
      fallbackReply:
        "Boom! I just **shuffled the portfolio color theme** — notice how all icons and custom SVG cursors updated too!",
      autoAction: { type: "theme", value: "shuffle" },
      actions: [
        { type: "theme", label: "Shuffle Again", value: "shuffle" },
        { type: "theme", label: "Toggle Dark/Light", value: "toggle" },
      ],
      followUps: ["Switch to dark mode", "Show AI projects", "Open resume"],
    };
  }

  // Resume / CV
  if (q.includes("resume") || q.includes("cv") || q.includes("download")) {
    return {
      fallbackReply:
        "Opening **Prabhu P's Resume PDF** for you! He is a Full Stack Developer (LAMP + Next.js + AI) with AWS Cloud & TCS iON NQT credentials.",
      autoAction: { type: "resume", value: "/assets/documents/Prabhu_P_Resume.pdf" },
      actions: [
        { type: "resume", label: "Open Resume PDF", value: "/assets/documents/Prabhu_P_Resume.pdf" },
        { type: "navigate", label: "View Certifications", value: "#certifications" },
        { type: "copy_email", label: "Copy Email", value: "0xdevprabhu@gmail.com" },
      ],
      followUps: ["What is his experience?", "Contact Prabhu", "Show top projects"],
    };
  }

  // Projects / AI projects
  if (
    q.includes("project") ||
    q.includes("work") ||
    q.includes("chessmate") ||
    q.includes("grocerzap") ||
    q.includes("zipzap") ||
    q.includes("portfolio")
  ) {
    return {
      fallbackReply:
        persona === "dev"
          ? "Prabhu's flagship builds include **ChessMate AI** (Next.js + Stockfish 19 UCI), **Grocerzap.in** (Stripe e-commerce), **ZipZap Jobs Portal** (automated aggregator), and production LAMP portals (**Sirenpyro.in**, **Smartmenu**, **Niranya**)."
          : "I've jumped you to **Projects**! Highlights include **Grocerzap.in**, **ChessMate AI**, **ZipZap Jobs Portal**, **Sirenpyro.in**, and **Smartmenu**.",
      autoAction: { type: "navigate", value: "#projects" },
      actions: [
        { type: "navigate", label: "Jump to Projects", value: "#projects" },
        { type: "external", label: "GitHub Repos", value: "https://github.com/0xdevprabhu" },
      ],
      followUps: ["What tech stack does he use?", "Is he available for hire?", "Open resume"],
    };
  }

  // Skills / Stack
  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("lamp")) {
    return {
      fallbackReply:
        "Prabhu specializes in **Next.js / React / TypeScript / Tailwind**, **Hardened LAMP (PHP 8, Laravel, MySQL, Linux, Apache)**, and **AI Integrations (Gemini API, Stockfish 19)**.",
      autoAction: { type: "navigate", value: "#skills" },
      actions: [
        { type: "navigate", label: "Inspect Skills Matrix", value: "#skills" },
        { type: "navigate", label: "View Projects", value: "#projects" },
      ],
      followUps: ["Show his projects", "Check certifications", "Hire Prabhu"],
    };
  }

  // Experience
  if (q.includes("experience") || q.includes("job") || q.includes("noxlay") || q.includes("company")) {
    return {
      fallbackReply:
        "Prabhu is a **Full Stack Developer at Noxlay Cyber Tech** building production LAMP & e-commerce systems, plus freelance web projects. Previously completed Full Stack & ML internships.",
      autoAction: { type: "navigate", value: "#experience" },
      actions: [
        { type: "navigate", label: "View Git Timeline", value: "#experience" },
        { type: "resume", label: "Open Resume PDF", value: "/assets/documents/Prabhu_P_Resume.pdf" },
      ],
      followUps: ["What certifications does he hold?", "Download CV", "Contact Prabhu"],
    };
  }

  // Certifications
  if (q.includes("cert") || q.includes("aws") || q.includes("tcs") || q.includes("education")) {
    return {
      fallbackReply:
        "Key credentials: **AWS Academy Cloud Architecting (60 hrs)**, **TCS iON NQT - IT (70.30%)**, **CADD Expert React JS**, **Noxlay Full Stack**, and **Gradtwin ML Intern** — B.E. CSE from PSN College (Anna University).",
      autoAction: { type: "navigate", value: "#certifications" },
      actions: [
        { type: "navigate", label: "Inspect Credential Vault", value: "#certifications" },
        { type: "resume", label: "Open Resume PDF", value: "/assets/documents/Prabhu_P_Resume.pdf" },
      ],
      followUps: ["Show projects", "What is his experience?", "Hire Prabhu"],
    };
  }

  // Hire / Freelance / Contact
  if (
    q.includes("hire") ||
    q.includes("freelance") ||
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("phone") ||
    q.includes("whatsapp") ||
    q.includes("price") ||
    q.includes("website")
  ) {
    return {
      fallbackReply:
        persona === "client"
          ? "Yes! Prabhu takes on **freelance websites, e-commerce stores, B2B catalogs & AI apps** from Sivakasi and worldwide. Reach him instantly on **WhatsApp** or **Email**!"
          : "Prabhu is **open to full-time roles & freelance builds**! You can reach him at **0xdevprabhu@gmail.com** or **+91 93440 95995**.",
      autoAction: { type: "navigate", value: "#contact" },
      actions: [
        { type: "copy_email", label: "Copy Email", value: "0xdevprabhu@gmail.com" },
        { type: "external", label: "WhatsApp Chat", value: "https://wa.me/919344095995" },
        { type: "navigate", label: "Go to Contact", value: "#contact" },
      ],
      followUps: ["Open resume", "Show projects", "Shuffle color theme"],
    };
  }

  // Default / About
  return {
    fallbackReply:
      "I'm **Prabhu's Agentic AI v2**! I can answer questions AND **control this site live** — try asking me to *open the resume*, *switch to dark mode*, *shuffle the theme*, or *show his projects*.",
    actions: [
      { type: "navigate", label: "View Projects", value: "#projects" },
      { type: "resume", label: "Open Resume", value: "/assets/documents/Prabhu_P_Resume.pdf" },
      { type: "theme", label: "Shuffle Theme", value: "shuffle" },
    ],
    followUps: ["Show AI projects", "Switch to dark mode", "How can I hire Prabhu?"],
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const persona: PersonaMode =
      body?.persona === "client" || body?.persona === "dev" ? body.persona : "recruiter";
    const history: IncomingHistoryItem[] = Array.isArray(body?.history)
      ? body.history.slice(-6)
      : [];

    if (!message) {
      return NextResponse.json<ChatResponsePayload>({
        reply: "Ask me anything — or tell me to **open resume**, **switch theme**, or **show projects**!",
        actions: [
          { type: "navigate", label: "View Projects", value: "#projects" },
          { type: "theme", label: "Shuffle Theme", value: "shuffle" },
        ],
        followUps: ["Show AI projects", "Open resume", "Hire Prabhu"],
      });
    }

    const intent = detectAgenticIntent(message, persona);
    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      try {
        const formattedHistory = history
          .map((h) => `${h.sender === "user" ? "User" : "Assistant"}: ${h.text}`)
          .join("\n");

        const fullPrompt = `${BASE_SYSTEM_PROMPT}\n${PERSONA_INSTRUCTIONS[persona]}\n\nRecent Conversation:\n${formattedHistory}\n\nUser Question: ${message}`;

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ role: "user", parts: [{ text: fullPrompt }] }],
            }),
          }
        );

        if (response.ok) {
          const data = await response.json();
          const replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (replyText) {
            return NextResponse.json<ChatResponsePayload>({
              reply: replyText.trim(),
              actions: intent.actions,
              followUps: intent.followUps,
              autoAction: intent.autoAction,
            });
          }
        }
      } catch (geminiError) {
        console.warn("[Gemini API failed, using local agentic fallback]:", geminiError);
      }
    }

    return NextResponse.json<ChatResponsePayload>({
      reply: intent.fallbackReply,
      actions: intent.actions,
      followUps: intent.followUps,
      autoAction: intent.autoAction,
    });
  } catch (error) {
    console.error("[Chat API Error]:", error);
    return NextResponse.json<ChatResponsePayload>({
      reply: "Sorry, I hit a snag processing that. Try asking again or email **0xdevprabhu@gmail.com**!",
      actions: [{ type: "copy_email", label: "Copy Email", value: "0xdevprabhu@gmail.com" }],
      followUps: ["Show projects", "Open resume"],
    });
  }
}
