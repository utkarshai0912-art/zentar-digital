import { NextResponse } from "next/server";

// Simple in-memory rate limiter
const rateLimit = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW = 60_000; // 1 minute
const RATE_LIMIT_MAX = 5; // 5 requests per minute per IP

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimit.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimit.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }

  entry.count++;
  return true;
}

export async function POST(request: Request) {
  try {
    // Rate limiting
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { name, email, phone, company, message, type } = body;

    const isNewsletter = type === "newsletter";

    if (isNewsletter) {
      if (!email) {
        return NextResponse.json(
          { error: "Email address is required" },
          { status: 400 }
        );
      }
    } else if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    // Sanitize and trim inputs
    const sanitized = {
      name: String(name || (isNewsletter ? "Newsletter Subscriber" : "")).trim().slice(0, 100),
      email: String(email).trim().toLowerCase().slice(0, 254),
      phone: String(phone || "").trim().slice(0, 30),
      company: String(company || "").trim().slice(0, 100),
      message: String(message || (isNewsletter ? "Newsletter signup" : "")).trim().slice(0, 2000),
    };

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(sanitized.email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    const appsScriptUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

    if (!appsScriptUrl || appsScriptUrl.includes("YOUR_SCRIPT_ID")) {
      console.warn("GOOGLE_SHEETS_WEBHOOK_URL not configured — returning WhatsApp fallback");
      return NextResponse.json({
        success: true,
        delivered: false,
        fallback: "whatsapp",
      });
    }

    const response = await fetch(appsScriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: sanitized.name,
        email: sanitized.email,
        phone: sanitized.phone,
        company: sanitized.company,
        message: sanitized.message,
        type: isNewsletter ? "newsletter" : "contact",
        timestamp: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error(`Webhook responded with ${response.status}`);
    }

    return NextResponse.json({ success: true, delivered: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to submit form. Please try again." },
      { status: 500 }
    );
  }
}
