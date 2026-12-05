/**
 * Shared helpers for the form endpoints.
 *
 * These run as Vercel Functions on the Node runtime. Nothing here may be
 * imported by the browser bundle — the Resend key must never reach a client.
 */

import type { VercelRequest, VercelResponse } from '@vercel/node';

export const json = (res: VercelResponse, body: unknown, status = 200) => {
  res.setHeader('content-type', 'application/json');
  res.setHeader('cache-control', 'no-store');
  res.status(status).send(JSON.stringify(body));
};

export const isEmail = (v: unknown): v is string =>
  typeof v === 'string' &&
  v.length <= 254 &&
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** Trim, cap length, and strip control characters before anything is stored. */
export const clean = (v: unknown, max = 500) =>
  typeof v === 'string'
    ? v.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, max)
    : '';

/** Escape before interpolating anything user-supplied into the email HTML. */
export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!,
  );

/**
 * Best-effort IP rate limit.
 *
 * In-memory, so it is per-instance rather than global — Fluid Compute reuses
 * instances, which makes it useful, but it is not a hard guarantee. Move to
 * Vercel KV or Upstash if abuse becomes real.
 */
const hits = new Map<string, number[]>();

export function rateLimited(ip: string, max: number, windowMs: number) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // crude ceiling on memory
  return recent.length > max;
}

export const clientIp = (req: VercelRequest) => {
  const fwd = req.headers['x-forwarded-for'];
  const first = Array.isArray(fwd) ? fwd[0] : fwd;
  return first?.split(',')[0]?.trim() || String(req.headers['x-real-ip'] ?? '') || 'unknown';
};

/** True when the submission looks automated. */
export function looksAutomated(body: Record<string, unknown>) {
  // The honeypot is hidden from people, so only a bot fills it. This is the
  // one signal we silently discard on.
  return Boolean(clean(body.company));
}

/**
 * Implausibly fast submissions are flagged in the email, never discarded.
 * Browser autofill can complete this form in well under a second, and losing
 * a real customer's enquiry is far costlier than reading one spam message.
 */
export function submittedFast(body: Record<string, unknown>) {
  const elapsed = Number(body.elapsedMs);
  return Number.isFinite(elapsed) && elapsed < 2000;
}

export interface MailResult {
  ok: boolean;
  status: number;
  detail?: string;
}

/** Send through Resend. Returns a flag rather than throwing. */
export async function sendMail(opts: {
  subject: string;
  html: string;
  replyTo?: string;
  attachments?: { filename: string; content: string }[];
}): Promise<MailResult> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;

  if (!key || !to || !from) {
    return { ok: false, status: 503, detail: 'not_configured' };
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${key}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: opts.subject,
      html: opts.html,
      ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
      ...(opts.attachments?.length ? { attachments: opts.attachments } : {}),
    }),
  });

  if (!res.ok) {
    return { ok: false, status: 502, detail: `provider_${res.status}` };
  }
  return { ok: true, status: 200 };
}
