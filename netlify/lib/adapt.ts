/**
 * Runs the existing form handlers in /api as Netlify Functions, so the
 * validation and mail logic lives in one place.
 */
import type { VercelRequest, VercelResponse } from '@vercel/node';

type Handler = (req: VercelRequest, res: VercelResponse) => unknown;

export const adapt =
  (handler: Handler) =>
  async (request: Request, context: { ip?: string }): Promise<Response> => {
    const headers: Record<string, string> = Object.fromEntries(request.headers);
    // Use the address Netlify observed, not one the client can send.
    headers['x-forwarded-for'] = context.ip ?? 'unknown';

    const req = { method: request.method, headers, body: await request.text() };

    const out = new Headers();
    let status = 200;
    let body = '';
    const res = {
      setHeader: (k: string, v: string) => out.set(k, v),
      status(code: number) {
        status = code;
        return this;
      },
      send(value: string) {
        body = value;
      },
    };

    await handler(req as unknown as VercelRequest, res as unknown as VercelResponse);
    return new Response(body, { status, headers: out });
  };
