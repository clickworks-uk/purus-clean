import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, MessageCircle, Upload, ShieldCheck, Check } from 'lucide-react';
import { SERVICE_NAMES, CONTACT, UPLOAD_TYPES } from '../lib/content';
import Reveal from './Reveal';

const ACCEPT =
  '.pdf,.doc,.docx,.xls,.xlsx,.csv,.jpg,.jpeg,.png,.gif,application/pdf,image/*';

type Status = 'idle' | 'sending' | 'sent' | 'error';

/** Human-readable enquiry, for handing off to WhatsApp or a mail client. */
const summarise = (f: {
  first: string; last: string; phone: string; email: string;
  services: string[]; message: string;
}) =>
  [
    `Enquiry from ${f.first} ${f.last}`.trim(),
    `Phone: ${f.phone}`,
    `Email: ${f.email}`,
    f.services.length
      ? `Services: ${f.services
          .map((id) => SERVICE_NAMES.find((s) => s.id === id)?.name ?? id)
          .join(', ')}`
      : '',
    f.message ? `\nDetails:\n${f.message}` : '',
  ]
    .filter(Boolean)
    .join('\n');

/** Read a File as the bare base64 payload Resend expects. */
const toBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1] ?? '');
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

const MAX_TOTAL_BYTES = 3.5 * 1024 * 1024;

/**
 * Phone photos are routinely 3-8 MB, which would bounce off the size limit.
 * Downscale anything large to 1600px and re-encode as JPEG so a customer can
 * just attach the picture they already took.
 */
const shrinkImage = (file: File) =>
  new Promise<File>((resolve) => {
    if (!file.type.startsWith('image/') || file.size < 600 * 1024) return resolve(file);
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const scale = Math.min(1, 1600 / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve(file);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(
        (blob) => {
          // Keep the original if re-encoding did not actually help.
          if (!blob || blob.size >= file.size) return resolve(file);
          const name = file.name.replace(/\.[^.]+$/, '') + '.jpg';
          resolve(new File([blob], name, { type: 'image/jpeg' }));
        },
        'image/jpeg',
        0.82,
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(file);
    };
    img.src = url;
  });

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [problem, setProblem] = useState('');
  /** True when we could not deliver, so the visitor is offered a direct route. */
  const [handoff, setHandoff] = useState(false);
  const [touched, setTouched] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  /** Honeypot + render time: a cheap, dependency-free bot filter. */
  const trap = useRef('');
  const mounted = useRef(Date.now());

  const [form, setForm] = useState({
    first: '',
    last: '',
    phone: '',
    email: '',
    services: [] as string[],
    message: '',
  });

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim());
  const ok =
    form.first.trim().length > 1 &&
    form.last.trim().length > 1 &&
    form.phone.trim().length > 4 &&
    emailOk &&
    form.services.length > 0;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    setProblem('');
    setHandoff(false);
    if (!ok || status === 'sending') return;

    setStatus('sending');
    try {
      const ready = await Promise.all(files.map(shrinkImage));

      const total = ready.reduce((n, f) => n + f.size, 0);
      if (total > MAX_TOTAL_BYTES) {
        setStatus('error');
        setProblem(
          'Those attachments come to more than 3.5 MB even after compressing. Please remove one and try again.',
        );
        return;
      }

      const encoded = await Promise.all(
        ready.map(async (f) => ({ name: f.name, content: await toBase64(f) })),
      );

      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          ...form,
          files: encoded,
          company: trap.current, // honeypot
          elapsedMs: Date.now() - mounted.current,
        }),
      });

      if (res.ok) {
        setStatus('sent');
        return;
      }

      const data = await res.json().catch(() => ({}) as { error?: string });
      setStatus('error');
      // Anything the visitor cannot fix themselves means the enquiry did not
      // reach us, so offer a direct route rather than a dead end.
      setHandoff(
        !['rate_limited', 'validation', 'files_too_large', 'too_many_files', 'file_type'].includes(
          String(data.error),
        ),
      );
      setProblem(
        data.error === 'not_configured'
          ? 'We cannot send this from the website just yet. Send the same details straight to us below — it is already filled in.'
          : data.error === 'rate_limited'
            ? 'That is a few attempts in a short time. Please try again in a little while.'
            : data.error === 'files_too_large' || data.error === 'too_many_files'
              ? 'Those attachments are too large. Please remove one and try again.'
              : data.error === 'file_type'
                ? 'One of those file types is not accepted. Please check the list above.'
                : 'Something went wrong sending that. Send the same details straight to us below, or try again.',
      );
    } catch {
      setStatus('error');
      setHandoff(true);
      setProblem('We could not reach the server. Send the same details straight to us below, or check your connection and try again.');
    }
  };

  const toggleService = (id: string) =>
    setForm((f) => ({
      ...f,
      services: f.services.includes(id)
        ? f.services.filter((s) => s !== id)
        : [...f.services, id],
    }));

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    setFiles((f) => [...f, ...Array.from(list)].slice(0, 6));
  };

  const label = 'block text-[0.6875rem] uppercase tracking-[0.16em] text-fg';
  const input =
    'mt-2.5 w-full border border-white/15 bg-fg-pure px-4 py-3 text-[0.9375rem] font-light text-ink placeholder:text-black/40 focus:border-accent focus:outline-none';

  return (
    <div className="mx-auto grid w-full max-w-[1400px] gap-14 px-6 py-20 sm:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:py-28">
      {/* ---------------- Details ---------------- */}
      <Reveal>
        <h2 className="text-[1.875rem] sm:text-[2.375rem]">
          We&apos;d love to hear from you.
        </h2>
        <p className="mt-6 max-w-md text-[0.9375rem] font-light leading-relaxed text-muted">
          Based in the heart of the West Midlands, we serve Birmingham,
          Solihull, Sutton Coldfield, Walsall and the wider Midlands region.
        </p>

        <ul className="mt-12 space-y-9">
          {/* Only rendered once a trading address is supplied. */}
          {CONTACT.addressLines.length > 0 && (
            <li className="flex gap-5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
              <div>
                <p className="text-[0.8125rem] uppercase tracking-[0.14em] text-fg">
                  Address
                </p>
                <address className="mt-2 not-italic text-[0.9375rem] font-light leading-relaxed text-accent">
                  {CONTACT.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </div>
            </li>
          )}

          <li className="flex gap-5">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
            <div>
              <p className="text-[0.8125rem] uppercase tracking-[0.14em] text-fg">
                Call us
              </p>
              <a
                href={`tel:${CONTACT.phoneHref}`}
                className="mt-2 inline-block py-0.5 -my-0.5 text-[0.9375rem] font-light text-accent transition-opacity hover:opacity-70"
              >
                {CONTACT.phone}
              </a>
            </div>
          </li>

          <li className="flex gap-5">
            <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
            <div>
              <p className="text-[0.8125rem] uppercase tracking-[0.14em] text-fg">
                WhatsApp
              </p>
              <a
                href={`https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(CONTACT.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block py-0.5 -my-0.5 text-[0.9375rem] font-light text-accent transition-opacity hover:opacity-70"
              >
                {CONTACT.phone}
              </a>
            </div>
          </li>

          <li className="flex gap-5">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
            <div>
              <p className="text-[0.8125rem] uppercase tracking-[0.14em] text-fg">
                Email
              </p>
              <a
                href={`mailto:${CONTACT.email}`}
                className="mt-2 inline-block break-all py-0.5 -my-0.5 text-[0.9375rem] font-light text-accent transition-opacity hover:opacity-70"
              >
                {CONTACT.email}
              </a>
            </div>
          </li>
        </ul>
      </Reveal>

      {/* ---------------- Form ---------------- */}
      <Reveal delay={0.08}>
        {status === 'sent' ? (
          <div className="border border-accent/40 bg-card px-8 py-20 text-center">
            <p className="eyebrow">Enquiry sent</p>
            <h3 className="mt-6 text-2xl font-light">
              Thank you, {form.first || 'there'}.
            </h3>
            <p className="mx-auto mt-5 max-w-md text-[0.9375rem] font-light leading-relaxed text-muted">
              We have your enquiry and will come back to you as soon as we can.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus('idle');
                setTouched(false);
                setProblem('');
                setHandoff(false);
                setFiles([]);
                setForm({ first: '', last: '', phone: '', email: '', services: [], message: '' });
              }}
              className="btn-ghost mt-10"
            >
              Send another
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="bg-card p-7 sm:p-10">
            {/* Honeypot — hidden from people, tempting to bots. */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="absolute left-[-9999px] h-0 w-0 opacity-0"
              onChange={(e) => (trap.current = e.target.value)}
            />

            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className={label}>
                  First name <span className="text-accent">*</span>
                </span>
                <input
                  className={input}
                  placeholder="First name"
                  autoComplete="given-name"
                  value={form.first}
                  onChange={(e) => setForm({ ...form, first: e.target.value })}
                  aria-invalid={touched && form.first.trim().length < 2}
                  required
                />
              </label>
              <label className="block">
                <span className={label}>
                  Last name <span className="text-accent">*</span>
                </span>
                <input
                  className={input}
                  placeholder="Last name"
                  autoComplete="family-name"
                  value={form.last}
                  onChange={(e) => setForm({ ...form, last: e.target.value })}
                  aria-invalid={touched && form.last.trim().length < 2}
                  required
                />
              </label>
              <label className="block">
                <span className={label}>
                  Phone number <span className="text-accent">*</span>
                </span>
                <input
                  className={input}
                  type="tel"
                  placeholder="Phone"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  aria-invalid={touched && form.phone.trim().length < 5}
                  required
                />
              </label>
              <label className="block">
                <span className={label}>
                  Email <span className="text-accent">*</span>
                </span>
                <input
                  className={input}
                  type="email"
                  placeholder="Email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  aria-invalid={touched && !emailOk}
                  required
                />
              </label>
            </div>

            {/* Services — multi-select, as the reference allows */}
            <fieldset className="mt-8">
              <legend className={label}>
                Service <span className="text-accent">*</span>
              </legend>
              <p className="mt-2 text-[0.75rem] font-light text-muted">
                You can select multiple services.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {SERVICE_NAMES.map((s) => {
                  const on = form.services.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => toggleService(s.id)}
                      aria-pressed={on}
                      className={`inline-flex items-center gap-2 border px-4 py-2.5 text-[0.8125rem] font-light transition-colors duration-700 ${
                        on
                          ? 'border-accent bg-accent/15 text-fg-pure'
                          : 'border-white/18 text-muted hover:border-accent/60'
                      }`}
                    >
                      {on && <Check className="h-3.5 w-3.5 text-accent" strokeWidth={2.5} />}
                      {s.name}
                    </button>
                  );
                })}
              </div>
              {touched && form.services.length === 0 && (
                <p className="mt-3 text-[0.75rem] font-light text-accent">
                  Please choose at least one service.
                </p>
              )}
            </fieldset>

            {/* Upload */}
            <div className="mt-8">
              <p className={label}>Upload a file</p>
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  addFiles(e.dataTransfer.files);
                }}
                className={`mt-3 border border-dashed px-6 py-10 text-center transition-colors ${
                  dragging ? 'border-accent bg-accent/10' : 'border-white/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => fileInput.current?.click()}
                  className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-fg-pure text-ink transition-transform hover:scale-105"
                  aria-label="Choose files to upload"
                >
                  <Upload className="h-5 w-5" strokeWidth={1.8} />
                </button>
                <p className="mt-5 text-[0.8125rem] uppercase tracking-[0.12em] text-fg">
                  e.g. photos of the property
                </p>
                <p className="mt-2 text-[0.75rem] font-light text-muted">{UPLOAD_TYPES}</p>
                <input
                  ref={fileInput}
                  type="file"
                  multiple
                  accept={ACCEPT}
                  className="hidden"
                  onChange={(e) => addFiles(e.target.files)}
                />
                {files.length > 0 && (
                  <ul className="mt-6 space-y-1.5 text-left">
                    {files.map((f, i) => (
                      <li
                        key={`${f.name}-${i}`}
                        className="flex items-center justify-between gap-4 border-b border-line pb-1.5 text-[0.8125rem] font-light text-muted"
                      >
                        <span className="truncate">{f.name}</span>
                        <button
                          type="button"
                          onClick={() => setFiles((x) => x.filter((_, n) => n !== i))}
                          className="shrink-0 text-accent hover:underline"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <label className="mt-8 block">
              <span className={label}>Your message</span>
              <textarea
                rows={4}
                className={`${input} resize-none`}
                placeholder="Tell us about the property and what you need"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </label>

            {/*
              Bot protection: honeypot + a minimum render time, so no third
              party script is needed. Swap in Cloudflare Turnstile here if a
              visible challenge is wanted — it needs a site key.
            */}
            <div className="mt-8">
              <p className={label}>Bot protection</p>
              <div className="mt-3 flex items-center gap-3 border border-white/15 px-4 py-3.5">
                <ShieldCheck className="h-5 w-5 shrink-0 text-accent" strokeWidth={1.6} />
                <span className="text-[0.8125rem] font-light text-muted">
                  This form is protected against automated submissions.
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn mt-9 w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : 'Send your enquiry'}
            </button>

            {problem && (
              <p
                role="alert"
                className="mt-4 text-[0.8125rem] font-light leading-relaxed text-accent"
              >
                {problem}
              </p>
            )}

            {handoff && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <a
                  href={`https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(summarise(form))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn justify-center"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                  Send on WhatsApp
                </a>
                <a
                  href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(
                    `Enquiry from ${form.first} ${form.last}`.trim(),
                  )}&body=${encodeURIComponent(summarise(form))}`}
                  className="btn-ghost justify-center"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.6} />
                  Send by email
                </a>
                {files.length > 0 && (
                  <p className="text-[0.75rem] font-light leading-relaxed text-muted sm:col-span-2">
                    Your {files.length === 1 ? 'file' : 'files'} cannot be carried over this way —
                    please attach {files.length === 1 ? 'it' : 'them'} to the message that opens.
                  </p>
                )}
              </div>
            )}

            <p className="mt-5 text-[0.75rem] font-light leading-relaxed text-muted">
              We use your details only to answer this enquiry. See our{' '}
              <Link to="/privacy" className="underline underline-offset-2 hover:text-accent">
                privacy policy
              </Link>
              .
            </p>
          </form>
        )}
      </Reveal>
    </div>
  );
}
