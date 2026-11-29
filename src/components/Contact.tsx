import { useState } from 'react';
import { SERVICES } from '../lib/pricing';
import Reveal from './Reveal';

const METHODS = [
  { label: 'Call us', detail: "We'll be happy to help" },
  { label: 'WhatsApp', detail: 'Quick and easy quotes' },
  { label: 'Email us', detail: 'Send us your enquiry' },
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
    'w-full border-0 border-b border-line bg-transparent px-0 py-3.5 text-[0.9375rem] font-light text-fg placeholder:text-fg/30 focus:border-accent focus:outline-none';

  return (
    <section id="contact" className="scroll-mt-20 bg-ink px-6 py-24 sm:px-10 lg:py-32">
      <div className="mx-auto w-full max-w-[1400px]">
        <Reveal className="text-center">
          <p className="eyebrow">Get in touch</p>
          <h2 className="mt-6 text-[1.875rem] sm:text-[2.5rem] lg:text-[2.875rem]">
            Request a free quote
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-[0.9375rem] font-light leading-relaxed text-muted">
            Have a question or need a price? Send us the details and we&apos;ll
            come back to you as soon as possible.
          </p>
        </Reveal>

        <div className="mt-20 grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Contact methods */}
          <Reveal>
            <ul className="space-y-10">
              {METHODS.map((m) => (
                <li key={m.label} className="border-t border-line pt-6">
                  <p className="text-[0.6875rem] uppercase tracking-[0.22em] text-accent">
                    {m.label}
                  </p>
                  <p className="mt-3 text-[0.9375rem] font-light text-muted">
                    {m.detail}
                  </p>
                </li>
              ))}
              <li className="border-t border-line pt-6">
                <p className="text-[0.6875rem] uppercase tracking-[0.22em] text-accent">
                  Area covered
                </p>
                <p className="mt-3 text-[0.9375rem] font-light text-muted">
                  Birmingham, Solihull, Wolverhampton &amp; the wider West
                  Midlands
                </p>
              </li>
            </ul>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            {sent ? (
              <div className="border border-accent/40 px-8 py-14 text-center">
                <p className="eyebrow">Message sent</p>
                <h3 className="mt-6 text-2xl font-light">
                  Thank you, {form.name.split(' ')[0]}.
                </h3>
                <p className="mx-auto mt-5 max-w-md text-[0.9375rem] font-light leading-relaxed text-muted">
                  We have your enquiry and will come back to you as soon as
                  possible.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setForm({ name: '', email: '', phone: '', service: '', message: '' });
                  }}
                  className="btn-ghost mt-10"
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
                    className={`${field} ${form.service ? 'text-fg' : 'text-fg/30'}`}
                    aria-label="Service required"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                  >
                    <option value="">Service required</option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id} className="bg-card text-fg">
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

                <button type="submit" className="btn mt-12 w-full sm:w-auto">
                  Send Message
                </button>
                {!ok && (form.name || form.email) && (
                  <p className="mt-4 text-[0.75rem] font-light text-accent/80">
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
