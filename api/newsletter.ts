import {
  clean,
  clientIp,
  esc,
  isEmail,
  json,
  looksAutomated,
  rateLimited,
  sendMail,
} from './_lib';

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);

  const ip = clientIp(req);
  if (rateLimited(ip, 5, 10 * 60 * 1000)) {
    return json({ error: 'rate_limited' }, 429);
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return json({ error: 'bad_request' }, 400);
  }

  if (looksAutomated(body)) return json({ ok: true });

  const email = clean(body.email, 254);
  if (!isEmail(email)) return json({ error: 'validation', fields: ['email'] }, 422);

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

  if (!sent.ok) return json({ error: sent.detail ?? 'send_failed' }, sent.status);
  return json({ ok: true });
}
