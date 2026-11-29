import { useState } from 'react';
import { SERVICES } from '../lib/pricing';
import Reveal from './Reveal';

const METHODS = [
  { label: 'Call us', detail: 'We will be happy to help.' },
  { label: 'WhatsApp', detail: 'Quick and easy quotes.' },
  { label: 'Email us', detail: 'Send us your enquiry.' },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim());
  const ok = form.name.trim().length > 1 && emailOk;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ok) return;
    // No backend in this build — this handler is the integration point.
    setSent(true);
  };

  const field =
    'w-full border-0 border-b border-black/16 bg-transparent px-0 py-3.5 text-[0.9375rem] font-light text-ink placeholder:text-black/40 focus:border-ink focus:outline-none';

  return (
    <section id="contact" className="scroll-mt-20 bg-paper px-6 py-24 text-ink sm:px-10 lg:py-32">
      <div className="mx-auto w-full max-w-[1400px]">
        <Reveal className="text-center">
          <p className="eyebrow">Get in touch</p>
          <h2 className="mt-6 text-[1.875rem] sm:text-[2.375rem] lg:text-[2.75rem]">
            Request a free quote
          </h2>
          <p className="body-copy mx-auto mt-6 max-w-xl">
            Tell us what you need and we will come back to you with a price and
            a date.
          </p>
          <span aria-hidden className="mx-auto mt-8 block h-px w-14 bg-black/16" />
        </Reveal>

        <div className="mt-20 grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <ul className="space-y-10">
              {METHODS.map((m) => (
                <li key={m.label} className="border-t border-black/16 pt-6">
                  <p className="text-xs font-medium uppercase tracking-[0.2em]">
                    {m.label}
                  </p>
                  <p className="body-copy mt-3 text-[0.9375rem]">{m.detail}</p>
                </li>
              ))}
              <li className="border-t border-black/16 pt-6">
                <p className="text-xs font-medium uppercase tracking-[0.2em]">
                  Area covered
                </p>
                <p className="body-copy mt-3 text-[0.9375rem]">
                  Birmingham, Solihull, Wolverhampton and the wider West
                  Midlands.
                </p>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            {sent ? (
              <div className="border border-black/16 px-8 py-16 text-center">
                <p className="eyebrow">Message sent</p>
                <h3 className="mt-6 text-2xl">Thank you, {form.name.split(' ')[0]}.</h3>
                <p className="body-copy mx-auto mt-5 max-w-md">
                  We have your enquiry and will come back to you as soon as we
                  can.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setForm({ name: '', email: '', phone: '', service: '', message: '' });
                  }}
                  className="btn btn-ghost-paper mt-10"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
                  <input
                    className={field}
                    placeholder="Your name"
                    aria-label="Your name"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                  <input
                    className={field}
                    type="email"
                    placeholder="Email address"
                    aria-label="Email address"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                  <input
                    className={field}
                    type="tel"
                    placeholder="Phone number"
                    aria-label="Phone number"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                  <select
                    className={field}
                    aria-label="Service required"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                  >
                    <option value="">Service required</option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <textarea
                    className={`${field} resize-none sm:col-span-2`}
                    rows={3}
                    placeholder="Your message"
                    aria-label="Your message"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-on-paper mt-12 w-full sm:w-auto">
                  Send message
                </button>
                {!ok && (form.name || form.email) && (
                  <p className="body-copy mt-4 text-[0.8125rem]">
                    Please add your name and a valid email address.
                  </p>
                )}
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
