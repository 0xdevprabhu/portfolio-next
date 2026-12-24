import { NextRequest, NextResponse } from "next/server";
import path from "node:path";
import nodemailer from "nodemailer";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const ALLOWED_EXTENSIONS = new Set([".pdf", ".doc", ".docx"]);
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/octet-stream",
]);

// Best-effort in-memory rate limit (for multi-instance serverless production, swap with Redis/Upstash).
const rateLimitStore = new Map<string, number[]>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateLimitStore.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimitStore.set(ip, recent);

  // Prevent unbounded growth on long-running processes
  if (rateLimitStore.size > 1000) {
    rateLimitStore.forEach((timestamps, key) => {
      if (timestamps.every((ts) => now - ts >= RATE_LIMIT_WINDOW_MS)) {
        rateLimitStore.delete(key);
      }
    });
  }
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderValue(value: string, maxLength = 160): string {
  return value
    .replace(/[\r\n\t\0]+/g, " ")
    .replace(/["<>]/g, "")
    .trim()
    .slice(0, maxLength);
}

function sanitizeFilename(rawName: string): string {
  const base = path.basename(rawName || "offer-letter.pdf");
  const cleaned = base.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120);
  return cleaned || "offer-letter.pdf";
}

function matchesMagicBytes(ext: string, buffer: Buffer): boolean {
  if (buffer.length < 4) return false;
  if (ext === ".pdf") {
    return (
      buffer[0] === 0x25 && // %
      buffer[1] === 0x50 && // P
      buffer[2] === 0x44 && // D
      buffer[3] === 0x46    // F
    );
  }
  if (ext === ".doc") {
    // OLE2 Compound File Binary Format: D0 CF 11 E0
    return (
      buffer[0] === 0xd0 &&
      buffer[1] === 0xcf &&
      buffer[2] === 0x11 &&
      buffer[3] === 0xe0
    );
  }
  if (ext === ".docx") {
    // OOXML ZIP header: PK 03 04
    return (
      buffer[0] === 0x50 &&
      buffer[1] === 0x4b &&
      buffer[2] === 0x03 &&
      buffer[3] === 0x04
    );
  }
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const clientIp = getClientIp(req);
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          status: "error",
          message: "Too many submissions. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    const contentType = req.headers.get("content-type") || "";

    let name = "";
    let email = "";
    let subject = "";
    let message = "";
    let honeypot = "";
    let isOffer = false;
    let hrEmail = "";
    let fileBuffer: Buffer | null = null;
    let fileName = "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      honeypot = String(formData.get("website") || "").trim();
      isOffer = formData.get("is_offer") === "yes";

      if (isOffer) {
        hrEmail = String(formData.get("hr_email") || "").trim();
        const file = formData.get("offer_file") as File | null;
        if (file && file.size > 0) {
          if (file.size > MAX_FILE_SIZE_BYTES) {
            return NextResponse.json(
              { status: "error", message: "File exceeds 5MB size limit." },
              { status: 400 }
            );
          }
          const ext = path.extname(file.name || "").toLowerCase();
          if (!ALLOWED_EXTENSIONS.has(ext)) {
            return NextResponse.json(
              {
                status: "error",
                message: "Unsupported file format. Only .pdf, .doc, and .docx files are allowed.",
              },
              { status: 400 }
            );
          }
          if (file.type && !ALLOWED_MIME_TYPES.has(file.type)) {
            return NextResponse.json(
              {
                status: "error",
                message: "Invalid file MIME type. Please upload a valid PDF or Word document.",
              },
              { status: 400 }
            );
          }
          const arrayBuffer = await file.arrayBuffer();
          const candidateBuffer = Buffer.from(arrayBuffer);
          if (!matchesMagicBytes(ext, candidateBuffer)) {
            return NextResponse.json(
              {
                status: "error",
                message: "Uploaded file content does not match a valid PDF or Word document.",
              },
              { status: 400 }
            );
          }
          fileBuffer = candidateBuffer;
          fileName = sanitizeFilename(file.name);
        }
      } else {
        name = String(formData.get("name") || "").trim();
        email = String(formData.get("email") || "").trim();
        subject = String(formData.get("subject") || "").trim();
        message = String(formData.get("message") || "").trim();
      }
    } else {
      const body = await req.json();
      honeypot = typeof body?.website === "string" ? body.website.trim() : "";
      isOffer = body?.is_offer === "yes";
      if (isOffer) {
        hrEmail = typeof body?.hr_email === "string" ? body.hr_email.trim() : "";
      } else {
        name = typeof body?.name === "string" ? body.name.trim() : "";
        email = typeof body?.email === "string" ? body.email.trim() : "";
        subject = typeof body?.subject === "string" ? body.subject.trim() : "";
        message = typeof body?.message === "string" ? body.message.trim() : "";
      }
    }

    // Silent drop for automated bots filling the hidden honeypot field
    if (honeypot) {
      return NextResponse.json({
        status: "success",
        message: "Message sent successfully! Thank you for reaching out.",
      });
    }

    // Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (isOffer) {
      if (!hrEmail || hrEmail.length > 254 || !emailRegex.test(hrEmail)) {
        return NextResponse.json(
          { status: "error", message: "Please provide a valid HR email address." },
          { status: 400 }
        );
      }
      if (!fileBuffer) {
        return NextResponse.json(
          { status: "error", message: "Please attach the offer letter document." },
          { status: 400 }
        );
      }
    } else {
      if (!name || !email || !subject || !message) {
        return NextResponse.json(
          { status: "error", message: "All fields are required." },
          { status: 400 }
        );
      }
      if (email.length > 254 || !emailRegex.test(email)) {
        return NextResponse.json(
          { status: "error", message: "Please provide a valid email address." },
          { status: 400 }
        );
      }
      if (name.length > 120 || subject.length > 200 || message.length > 5000) {
        return NextResponse.json(
          {
            status: "error",
            message: "Input exceeds maximum allowed length (name 120, subject 200, message 5000 chars).",
          },
          { status: 400 }
        );
      }
    }

    // SMTP Configuration from Environment Variables
    const smtpEmail = process.env.SMTP_EMAIL;
    const smtpPassword = process.env.SMTP_PASSWORD;
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
    const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL || "0xdevprabhu@gmail.com";

    if (!smtpEmail || !smtpPassword) {
      console.warn(
        "[API/CONTACT] SMTP credentials are not configured (SMTP_EMAIL / SMTP_PASSWORD)."
      );
      return NextResponse.json(
        {
          status: "error",
          message:
            "Email service is currently unavailable. Please email 0xdevprabhu@gmail.com directly.",
        },
        { status: 503 }
      );
    }

    const cleanEmail = smtpEmail.trim();
    const cleanPassword = smtpPassword.trim().replace(/\s+/g, "");

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: cleanEmail,
        pass: cleanPassword,
      },
    });

    if (isOffer) {
      const safeHrHeader = sanitizeHeaderValue(hrEmail, 160);
      const safeHrHtml = escapeHtml(hrEmail);
      const safeMailtoHref = `mailto:${encodeURIComponent(hrEmail)}`;

      await transporter.sendMail({
        from: `"${safeHrHeader}" <${cleanEmail}>`,
        to: recipientEmail,
        replyTo: safeHrHeader,
        subject: "HURRAY! You received an Offer Letter!",
        text: `Congratulations Prabhu!\n\nA recruiter submitted an offer letter via your portfolio dropzone.\nHR Email: ${hrEmail}\nAttachment: ${fileName}`,
        html: `
          <div style="font-family: sans-serif; padding: 20px; line-height: 1.6;">
            <h2 style="color: #10b981;">Congratulations Prabhu!</h2>
            <p>A recruiter has submitted an offer letter via your portfolio website dropzone.</p>
            <p><strong>HR Email:</strong> <a href="${safeMailtoHref}">${safeHrHtml}</a></p>
            <p>Please review the attached document.</p>
          </div>
        `,
        attachments: fileBuffer
          ? [
              {
                filename: fileName || "offer-letter.pdf",
                content: fileBuffer,
              },
            ]
          : [],
      });
    } else {
      const safeNameHeader = sanitizeHeaderValue(name, 100);
      const safeEmailHeader = sanitizeHeaderValue(email, 160);
      const safeSubjectHeader = sanitizeHeaderValue(subject, 160);

      const safeNameHtml = escapeHtml(name);
      const safeEmailHtml = escapeHtml(email);
      const safeSubjectHtml = escapeHtml(subject);
      const safeMessageHtml = escapeHtml(message);
      const safeMailtoHref = `mailto:${encodeURIComponent(email)}`;

      await transporter.sendMail({
        from: `"${safeNameHeader}" <${cleanEmail}>`,
        to: recipientEmail,
        replyTo: safeEmailHeader,
        subject: `New Portfolio Message: ${safeSubjectHeader}`,
        text: `New Message from Portfolio Website\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: sans-serif; padding: 20px; line-height: 1.6;">
            <h2 style="color: #0284c7;">New Message from Portfolio Website</h2>
            <p><strong>Name:</strong> ${safeNameHtml}</p>
            <p><strong>Email:</strong> <a href="${safeMailtoHref}">${safeEmailHtml}</a></p>
            <p><strong>Subject:</strong> ${safeSubjectHtml}</p>
            <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap; background: #f8fafc; padding: 15px; border-radius: 8px;">${safeMessageHtml}</p>
          </div>
        `,
      });
    }

    return NextResponse.json({
      status: "success",
      message: isOffer
        ? "Offer Letter sent successfully! I will review it immediately."
        : "Message sent successfully! Thank you for reaching out.",
    });
  } catch (error: unknown) {
    console.error("[API/CONTACT Error]:", error);
    return NextResponse.json(
      {
        status: "error",
        message:
          "Failed to send message right now. Please try again later or email 0xdevprabhu@gmail.com directly.",
      },
      { status: 500 }
    );
  }
}
