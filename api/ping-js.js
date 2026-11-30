/** Diagnostic: trivial plain-JavaScript function. */
export default function handler(_req, res) {
  res.status(200).json({ ok: true, lang: 'js' });
}
