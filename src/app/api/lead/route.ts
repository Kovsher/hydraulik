import { NextResponse } from "next/server";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Light abuse guard: at most 5 submissions per address per 10 minutes on one server instance.
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!);

/**
 * Sends the request to the client's Telegram (TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID).
 * Without them it answers { fallback: "whatsapp" } so the browser opens WhatsApp with the text instead:
 * a request is never silently lost.
 */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "bad" }, { status: 400 });
  if (str(body.website, 200)) return NextResponse.json({ ok: true }); // honeypot

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return NextResponse.json({ error: "rate" }, { status: 429 });

  const phone = str(body.phone, 24);
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 9 || digits.length > 15) return NextResponse.json({ error: "phone" }, { status: 422 });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chats = (process.env.TELEGRAM_CHAT_ID || "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!token || !chats.length) return NextResponse.json({ fallback: "whatsapp" });

  const text = [
    body.urgent === true ? "🚨 <b>PILNE / СРОЧНО</b>" : "🛠 <b>Nowe zgłoszenie / Новая заявка</b>",
    `👤 ${esc(str(body.name, 80) || "—")}`,
    `📞 <a href="tel:+${digits}">${esc(phone)}</a>`,
    str(body.topic, 80) && `🔧 ${esc(str(body.topic, 80))}`,
    str(body.details, 1500) && `💬 ${esc(str(body.details, 1500))}`,
    `🌐 ${esc(str(body.lang, 4))} · ${esc(str(body.source, 40))}`,
  ]
    .filter(Boolean)
    .join("\n");

  const sent = await Promise.all(
    chats.map((chat_id) =>
      fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id, text, parse_mode: "HTML", disable_web_page_preview: true }),
      })
        .then((r) => r.ok)
        .catch(() => false),
    ),
  );
  if (sent.some(Boolean)) return NextResponse.json({ ok: true });
  console.error("[lead] telegram delivery failed");
  return NextResponse.json({ fallback: "whatsapp" });
}
