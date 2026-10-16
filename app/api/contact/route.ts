import { NextResponse } from 'next/server';
import { profile } from '@/content/profile';

// Best-effort rate limit per IP (per server instance): 5 messages per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Not configured: the client offers a mailto fallback.
    return NextResponse.json({ error: 'Email delivery is not configured.' }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot filled in: pretend success so bots learn nothing.
  if (typeof body.company_site === 'string' && body.company_site.trim() !== '') {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? '').trim().slice(0, 120);
  const email = String(body.email ?? '').trim().slice(0, 200);
  const type = String(body.type ?? 'General').trim().slice(0, 60);
  const message = String(body.message ?? '').trim().slice(0, 5000);

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || message.length < 10) {
    return NextResponse.json({ error: 'Please check your name, email and message.' }, { status: 422 });
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) {
    return NextResponse.json({ error: 'Too many messages. Please try again later or email me directly.' }, { status: 429 });
  }
  hits.set(ip, [...recent, now]);

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      // onboarding@resend.dev works without a verified domain when sending to your own Resend account email.
      from: process.env.CONTACT_FROM_EMAIL ?? 'Portfolio <onboarding@resend.dev>',
      to: [process.env.CONTACT_TO_EMAIL ?? profile.email],
      reply_to: email,
      subject: `New ${type} enquiry from ${name}`,
      text: `${message}\n\n— ${name} <${email}>\nProject type: ${type}`,
      html: `<p>${escape(message).replace(/\n/g, '<br>')}</p><hr><p><strong>${escape(name)}</strong> &lt;${escape(email)}&gt;<br>Project type: ${escape(type)}</p>`,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: 'Could not send right now. Please email me directly.' }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
