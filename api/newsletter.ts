import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  clean,
  clientIp,
  esc,
  isEmail,
  json,
  looksAutomated,
  rateLimited,
  sendMail,
} from './_lib.js';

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

  if (looksAutomated(body)) return json(res, { ok: true });

  const email = clean(body.email, 254);
  if (!isEmail(email)) return json(res, { error: 'validation', fields: ['email'] }, 422);

  /*
   * This records the opt-in by email. Marketing consent under PECR must be
   * demonstrable, so if a mailing list is added later, store the address with
   * the timestamp and source rather than relying on the inbox.
   */
  const sent = await sendMail({
    subject: 'Newsletter signup',
    html: `<p style="font-family:sans-serif">New newsletter signup: <strong>${esc(email)}</strong></p>
           <p style="font-family:sans-serif;color:#555">Opted in at ${esc(new Date().toISOString())} from the website footer.</p>`,
    replyTo: email,
  });

  if (!sent.ok) return json(res, { error: sent.detail ?? 'send_failed' }, sent.status);
  return json(res, { ok: true });
}
