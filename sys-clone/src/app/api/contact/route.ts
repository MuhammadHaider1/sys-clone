import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const form = await req.formData();

    const gotcha = String(form.get("_gotcha") || "");
    const botcheck = form.get("botcheck");
    if (gotcha || botcheck === "on" || botcheck === "true") {
      return NextResponse.json({
        success: true,
        message: "Thanks — your message has been sent.",
      });
    }

    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Name, email, and message are required." },
        { status: 400 },
      );
    }

    const kind = String(form.get("form_kind") || "enquiry");
    const accessKey =
      kind === "application"
        ? process.env.WEB3FORMS_APPLICATION_KEY || process.env.WEB3FORMS_ACCESS_KEY
        : process.env.WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      console.info("[contact] accepted locally (no WEB3FORMS_ACCESS_KEY)", {
        name,
        email,
        kind,
      });
      return NextResponse.json({
        success: true,
        message:
          "Thanks — your message is with us. A principal engineer will reply within one business day.",
        mocked: true,
      });
    }

    const outbound = new FormData();
    for (const [key, value] of form.entries()) {
      if (["_gotcha", "botcheck"].includes(key)) continue;
      outbound.append(key, value);
    }
    outbound.set("access_key", accessKey);
    if (!outbound.get("subject")) {
      outbound.set(
        "subject",
        `New ${kind} — ${String(form.get("topic") || "Website")} — ${name}`,
      );
    }

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: outbound,
      headers: { Accept: "application/json" },
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || data?.success === false) {
      return NextResponse.json(
        {
          success: false,
          error: data?.message || "The form service rejected the submission.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      success: true,
      message:
        "Thanks — your message is with us. A principal engineer will reply within one business day.",
    });
  } catch (err) {
    console.error("[contact]", err);
    return NextResponse.json(
      { success: false, error: "Unable to send right now." },
      { status: 500 },
    );
  }
}
