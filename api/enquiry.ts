import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  clean,
  clientIp,
  esc,
  isEmail,
  json,
  looksAutomated,
  submittedFast,
  rateLimited,
  sendMail,
} from './_lib.js';

const SERVICES: Record<string, string> = {
  regular: 'Regular domestic cleaning',
  deep: 'Deep cleaning',
  tenancy: 'End-of-tenancy cleaning',
  carpet: 'Carpet & upholstery cleaning',
  commercial: 'Commercial & office cleaning',
};

/** Vercel caps the request body at 4.5 MB; stay well inside it. */
// ~4.7 MB once base64-encoded, inside the 6 MB function body limit. The form
// also downscales photos in the browser, so phone pictures fit comfortably.
const MAX_TOTAL_ATTACHMENT_BYTES = 3.5 * 1024 * 1024;
const MAX_FILES = 6;
const ALLOWED_EXT =
  /\.(pdf|docx?|xlsx?|csv|jpe?g|png|gif|webp|heic)$/i;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return json(res, { error: 'method_not_allowed' }, 405);

  const ip = clientIp(req);
  if (rateLimited(ip, 5, 10 * 60 * 1000)) {
    return json(res, { error: 'rate_limited' }, 429);
  }

  const body: Record<string, unknown> =
    typeof req.body === 'string'
      ? (() => {
          try {
            return JSON.parse(req.body) as Record<string, unknown>;
          } catch {
            return {};
          }
        })()
      : ((req.body ?? {}) as Record<string, unknown>);

  // Silently accept bot traffic so they get no signal to tune against.
  if (looksAutomated(body)) return json(res, { ok: true });

  const first = clean(body.first, 80);
  const last = clean(body.last, 80);
  const phone = clean(body.phone, 40);
  const email = clean(body.email, 254);
  const message = clean(body.message, 4000);
  const services = Array.isArray(body.services)
    ? (body.services as unknown[])
        .map((s) => clean(s, 40))
        .filter((s) => s in SERVICES)
    : [];

  const errors: string[] = [];
  if (first.length < 2) errors.push('first');
  if (last.length < 2) errors.push('last');
  if (phone.length < 5) errors.push('phone');
  if (!isEmail(email)) errors.push('email');
  if (services.length === 0) errors.push('services');
  if (errors.length) return json(res, { error: 'validation', fields: errors }, 422);

  // Attachments arrive base64-encoded; verify count, extension and total size.
  const raw = Array.isArray(body.files) ? (body.files as unknown[]) : [];
  if (raw.length > MAX_FILES) return json(res, { error: 'too_many_files' }, 413);

  const attachments: { filename: string; content: string }[] = [];
  let total = 0;
  for (const f of raw) {
    const file = f as { name?: unknown; content?: unknown };
    const name = clean(file.name, 120).replace(/[/\\]/g, '_');
    const content = typeof file.content === 'string' ? file.content : '';
    if (!name || !content) continue;
    if (!ALLOWED_EXT.test(name)) return json(res, { error: 'file_type' }, 415);
    total += Math.ceil((content.length * 3) / 4);
    if (total > MAX_TOTAL_ATTACHMENT_BYTES) {
      return json(res, { error: 'files_too_large' }, 413);
    }
    attachments.push({ filename: name, content });
  }

  const rows: [string, string][] = [
    ['Name', `${first} ${last}`],
    ['Email', email],
    ['Phone', phone],
    ['Services', services.map((s) => SERVICES[s]).join(', ')],
    ['Message', message || '—'],
    ['Attachments', attachments.length ? attachments.map((a) => a.filename).join(', ') : 'none'],
  ];

  const html = `
    <h2 style="font-family:sans-serif">New enquiry from the website</h2>
    <table style="font-family:sans-serif;border-collapse:collapse">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:6px 14px 6px 0;vertical-align:top;color:#555">${esc(k)}</td>
             <td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`,
        )
        .join('')}
    </table>`;

  const fast = submittedFast(body);

  const sent = await sendMail({
    subject: `Enquiry — ${first} ${last}${fast ? ' (submitted very fast — check it is genuine)' : ''}`,
    html,
    replyTo: email,
    attachments,
  });

  if (!sent.ok) return json(res, { error: sent.detail ?? 'send_failed' }, sent.status);
  return json(res, { ok: true });
}
