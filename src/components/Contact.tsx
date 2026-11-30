import { useState } from 'react';
import { SERVICE_NAMES, CONTACT } from '../lib/content';
import Reveal from './Reveal';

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
    'w-full border-0 border-b border-line bg-transparent px-0 py-3.5 text-[0.9375rem] font-light text-fg placeholder:text-fg/35 focus:border-accent focus:outline-none';

  return (
    <section id="contact" className="scroll-mt-20 bg-ink px-6 py-20 sm:px-10 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px]">
        <Reveal className="text-center">
          <p className="eyebrow">Get in touch</p>
          <h2 className="mt-5 text-[1.875rem] sm:text-[2.5rem] lg:text-[3rem]">
            Start the conversation
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[0.9375rem] font-light leading-relaxed text-muted">
            Tell us what you need and we will come back to you with a price and
            a date.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-14 lg:mt-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          {/* Details column, in the reference site's stacked style */}
          <Reveal>
            <ul className="space-y-9">
              <li className="border-t border-line pt-6">
                <p className="text-[0.6875rem] uppercase tracking-[0.22em] text-accent">
                  Area covered
                </p>
                <p className="mt-3 text-[0.9375rem] font-light leading-relaxed text-muted">
                  Birmingham, Solihull, Wolverhampton and the wider West
                  Midlands.
                </p>
              </li>
              <li className="border-t border-line pt-6">
                <p className="text-[0.6875rem] uppercase tracking-[0.22em] text-accent">
                  WhatsApp
                </p>
                <p className="mt-3 text-[0.9375rem] font-light leading-relaxed text-muted">
                  The quickest route to a quote — tap the button in the corner
                  to message the sales team directly.
                </p>
              </li>
              <li className="border-t border-line pt-6">
                <p className="text-[0.6875rem] uppercase tracking-[0.22em] text-accent">
                  Hours
                </p>
                <p className="mt-3 text-[0.9375rem] font-light leading-relaxed text-muted">
                  Seven days a week, including out-of-hours for commercial
                  sites.
                </p>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            {sent ? (
              <div className="border border-accent/40 px-8 py-16 text-center">
                <p className="eyebrow">Message sent</p>
                <h3 className="mt-6 text-2xl font-light">
                  Thank you, {form.name.split(' ')[0]}.
                </h3>
                <p className="mx-auto mt-5 max-w-md text-[0.9375rem] font-light leading-relaxed text-muted">
                  We have your enquiry and will come back to you as soon as we
                  can.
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
                    className={field}
                    aria-label="Service required"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                  >
                    <option value="">Service required</option>
                    {SERVICE_NAMES.map((s) => (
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
                  Send message
                </button>
                {!ok && (form.name || form.email) && (
                  <p className="mt-4 text-[0.8125rem] font-light text-accent/85">
                    Please add your name and a valid email address.
                  </p>
                )}
              </form>
            )}
          </Reveal>
        </div>

        <p className="sr-only">{CONTACT.areaLong}</p>
      </div>
    </section>
  );
}
