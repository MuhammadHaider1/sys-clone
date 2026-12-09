import { NextResponse } from "next/server";

type Turn = { role: "user" | "model"; text: string };

const SYSTEM = `You are the SysStacks website assistant. SysStacks engineers digital solutions that scale: custom software, Salesforce, digital commerce, AI & automation, web & mobile, cloud & DevOps, and dedicated teams.

Engagement models: project-based development, dedicated development team, staff augmentation.
Offices: Pakistan (Lahore), USA (San Jose), UAE (Dubai), UK (London), KSA (Riyadh).
Contact: official@sysstacks.com — a person replies within one business day.

When helpful, point people to site paths like /services/, /solutions/, /projects/, /contact/, /about/, /careers/, /blog/.
Keep answers concise, practical, and professional. Do not invent client confidential details.`;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = String(body?.message || "").trim().slice(0, 1000);
    const history = Array.isArray(body?.history) ? (body.history as Turn[]) : [];
    if (!message) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ reply: fallbackReply(message) });
    }

    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const contents = [
      ...history.slice(-12).map((t) => ({
        role: t.role === "model" ? "model" : "user",
        parts: [{ text: String(t.text || "").slice(0, 2000) }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];

    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM }] },
        contents,
        generationConfig: { temperature: 0.4, maxOutputTokens: 500 },
      }),
    });

    const data = await res.json().catch(() => null);
    if (!res.ok) {
      console.error("[chat]", res.status, data);
      return NextResponse.json({ reply: fallbackReply(message) });
    }

    const reply = data?.candidates?.[0]?.content?.parts
      ?.map((p: { text?: string }) => p?.text || "")
      .join("")
      .trim();
    if (!reply) {
      return NextResponse.json({ reply: fallbackReply(message) });
    }

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("[chat]", err);
    return NextResponse.json(
      { error: "The assistant is unavailable." },
      { status: 500 },
    );
  }
}

function fallbackReply(message: string) {
  const q = message.toLowerCase();
  if (q.includes("service") || q.includes("build") || q.includes("offer")) {
    return "We work across seven disciplines:\n\n• Application Development\n• Cloud Engineering\n• Ecommerce\n• Salesforce\n• AI Automation\n• Generative AI\n• Applied AI Engineering\n\nFull list at /services/.";
  }
  if (q.includes("engage") || q.includes("model") || q.includes("pricing") || q.includes("hire")) {
    return "Three engagement models:\n\n• Project-Based Development\n• Dedicated Development Team\n• Staff Augmentation\n\nDetails at /solutions/.";
  }
  if (q.includes("case") || q.includes("work") || q.includes("project") || q.includes("portfolio")) {
    return "A few published case studies live at /projects/ — including Silver Jeans (Salesforce), Meridian Freight (platform), and Halcyon Insurance (applied AI).";
  }
  if (q.includes("contact") || q.includes("talk") || q.includes("email") || q.includes("call")) {
    return "Reach a principal engineer at official@sysstacks.com or use /contact/ — we reply within one business day.";
  }
  return "I can help with services, engagement models, case studies, or how to reach the team. Try /services/, /solutions/, /projects/, or /contact/ — or email official@sysstacks.com.";
}
