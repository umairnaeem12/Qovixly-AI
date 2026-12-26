import { site } from "@/content/site";

type Brief = {
  name?: string;
  email?: string;
  company?: string;
  url?: string;
  message?: string;
  website?: string;
  need?: string[];
  budget?: string;
  timeline?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: Brief;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Bots fill the hidden field; pretend success so they move on.
  if (body.website) return Response.json({ ok: true });

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  if (!name || !EMAIL_RE.test(email) || message.length < 20) {
    return Response.json({ error: "Please add your name, a valid email and a short description (20+ characters)." }, { status: 422 });
  }

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${body.company ?? "-"}`,
    `URL: ${body.url ?? "-"}`,
    `Needs: ${(body.need ?? []).join(", ") || "-"}`,
    `Budget: ${body.budget || "-"}`,
    `Timeline: ${body.timeline || "-"}`,
    "",
    message,
  ].join("\n");

  // Set RESEND_API_KEY (and optionally CONTACT_TO) in your hosting env to deliver briefs by email.
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    // On the live site a fake success would lose the lead.
    if (process.env.NODE_ENV === "production") {
      console.error("[contact] RESEND_API_KEY is not set, brief not delivered");
      return Response.json({ error: `Couldn't send right now. Please email ${site.email}.` }, { status: 503 });
    }
    console.info("[contact] New brief (no RESEND_API_KEY set, logging only)\n" + text);
    return Response.json({ ok: true });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? `Qovixly Website <noreply@${new URL(site.url).hostname.replace(/^www\./, "")}>`,
      to: process.env.CONTACT_TO ?? site.email,
      reply_to: email,
      subject: `New project brief from ${name}${body.company ? ` (${body.company})` : ""}`,
      text,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Email provider error", res.status, await res.text());
    return Response.json({ error: `Couldn't send right now. Please email ${site.email}.` }, { status: 502 });
  }
  return Response.json({ ok: true });
}
