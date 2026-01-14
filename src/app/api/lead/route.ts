import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

async function sendWhatsAppTwilio(text: string) {
  const sid = process.env.TWILIO_ACCOUNT_SID!;
  console.log("TWILIO SID:", process.env.TWILIO_ACCOUNT_SID);
  const token = process.env.TWILIO_AUTH_TOKEN!;
  const from = process.env.TWILIO_WHATSAPP_FROM!;
  const to = process.env.TWILIO_WHATSAPP_TO!;

  if (!sid || !token || !from || !to) {
    throw new Error("Missing Twilio env vars (TWILIO_ACCOUNT_SID/AUTH_TOKEN/WHATSAPP_FROM/WHATSAPP_TO)");
  }

  const url = `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`;

  const body = new URLSearchParams();
  body.set("From", from);
  body.set("To", to);
  body.set("Body", text);

  const auth = Buffer.from(`${sid}:${token}`).toString("base64");

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Twilio error: ${res.status} ${errText}`);
  }
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const payload = Object.fromEntries(formData.entries());

    const supabase = createClient(
      process.env.SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    // 1) Save lead to Supabase (always)
    const { error } = await supabase.from("leads").insert([
      {
        lang: payload.lang ?? null,
        clinic: payload.clinic ?? null,
        name: payload.name ?? null,
        email: payload.email ?? null,
        phone: payload.phone ?? null,
        city: payload.city ?? null,
        notes: payload.notes ?? null,
        submitted_at: new Date().toISOString(),
      },
    ]);

    if (error) {
      console.error("SUPABASE INSERT ERROR:", error);
      return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    }

    // 2) Send WhatsApp (do NOT block if it fails)
    try {
      await sendWhatsAppTwilio(
        `🦷 New Dentalflow lead\n` +
          `Lang: ${payload.lang ?? "-"}\n` +
          `Clinic: ${payload.clinic ?? "-"}\n` +
          `Name: ${payload.name ?? "-"}\n` +
          `Phone: ${payload.phone ?? "-"}\n` +
          `Email: ${payload.email ?? "-"}\n` +
          `City: ${payload.city ?? "-"}`
      );
    } catch (twErr) {
      console.error("TWILIO WHATSAPP ERROR:", twErr);
      // still return ok because lead is saved
    }

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    console.error("LEAD API ERROR:", e);
    return NextResponse.json({ ok: false, error: e?.message ?? "Unknown error" }, { status: 500 });
  }
}