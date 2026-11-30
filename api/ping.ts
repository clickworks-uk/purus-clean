import type { VercelRequest, VercelResponse } from '@vercel/node';

/** Diagnostic: trivial TypeScript function, no imports of our own. */
export default function handler(_req: VercelRequest, res: VercelResponse) {
  res.status(200).json({ ok: true, lang: 'ts' });
}
