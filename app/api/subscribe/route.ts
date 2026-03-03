import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const SUBS_FILE = path.join(process.cwd(), "subscribers.json");
const RESEND_API_KEY = process.env.RESEND_API_KEY || "";

function getSubscribers(): string[] {
  try {
    if (fs.existsSync(SUBS_FILE)) {
      return JSON.parse(fs.readFileSync(SUBS_FILE, "utf-8"));
    }
  } catch {}
  return [];
}

function saveSubscribers(subs: string[]) {
  fs.writeFileSync(SUBS_FILE, JSON.stringify(subs, null, 2));
}

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ ok: false, error: "Invalid email." }, { status: 400 });
    }

    const normalized = email.toLowerCase().trim();
    const subs = getSubscribers();

    if (subs.includes(normalized)) {
      return NextResponse.json({ ok: true, message: "Already subscribed." });
    }

    subs.push(normalized);
    saveSubscribers(subs);

    // Send welcome email via Resend if key is set
    if (RESEND_API_KEY) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${RESEND_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "The Grift Alert <alerts@thegriftalert.com>",
            to: normalized,
            subject: "🧾 You're In — The Grift Alert",
            html: `
              <div style="background:#0a0a0a;color:#e5e5e5;padding:40px 20px;font-family:system-ui,sans-serif;">
                <div style="max-width:500px;margin:0 auto;">
                  <h1 style="color:#fff;font-size:24px;margin-bottom:8px;">🧾 The Grift Alert</h1>
                  <p style="color:#cc0000;font-size:12px;text-transform:uppercase;letter-spacing:2px;margin-bottom:24px;">We Keep Receipts</p>
                  <p style="color:#e5e5e5;line-height:1.6;">Welcome to the receipts club. When we expose a grift, you'll be the first to see the evidence.</p>
                  <p style="color:#e5e5e5;line-height:1.6;">Politicians, CEOs, influencers — no one escapes the receipts.</p>
                  <p style="color:#999;font-size:14px;margin-top:24px;">No spam. No fluff. Just receipts. 🧾</p>
                  <hr style="border:none;border-top:1px solid #222;margin:24px 0;" />
                  <p style="color:#666;font-size:12px;">Follow us on X: <a href="https://x.com/TheGriftAlert" style="color:#cc0000;">@TheGriftAlert</a></p>
                  <p style="color:#666;font-size:12px;">Got a tip? Email: <a href="mailto:tips@thegriftalert.com" style="color:#0044cc;">tips@thegriftalert.com</a></p>
                </div>
              </div>
            `,
          }),
        });
      } catch {}
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Server error." }, { status: 500 });
  }
}