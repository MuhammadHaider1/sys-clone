import { NextResponse } from "next/server";

function crmBase() {
  return (
    process.env.CRM_BASE_URL ||
    "https://crm.sysstacks.com/api/method/sysstacks_custom.recruitment.public_api"
  ).replace(/\/$/, "");
}

export async function GET() {
  try {
    const res = await fetch(`${crmBase()}.job_openings`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 300 },
    });
    if (!res.ok) {
      return NextResponse.json({ message: [] });
    }
    const data = await res.json();
    return NextResponse.json({ message: Array.isArray(data?.message) ? data.message : [] });
  } catch (err) {
    console.error("[careers]", err);
    return NextResponse.json({ message: [] });
  }
}

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const res = await fetch(`${crmBase()}.apply`, {
      method: "POST",
      body: form,
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || data?.message?.success !== true) {
      return NextResponse.json(
        {
          success: false,
          error: data?.message?.error || "CRM did not store the application.",
        },
        { status: 502 },
      );
    }
    return NextResponse.json({ success: true, message: data.message });
  } catch (err) {
    console.error("[careers apply]", err);
    return NextResponse.json(
      { success: false, error: "Unable to submit application." },
      { status: 500 },
    );
  }
}
