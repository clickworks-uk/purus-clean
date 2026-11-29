import { ArrowRight, MessageCircle, Phone, Mail } from 'lucide-react';
import Reveal from './Reveal';

const CONTACT_METHODS = [
  { Icon: Phone, label: 'Call us', detail: 'Happy to help' },
  { Icon: MessageCircle, label: 'WhatsApp', detail: 'Quick and easy quotes' },
  { Icon: Mail, label: 'Email us', detail: 'Send your enquiry' },
];

export default function CtaBanner() {
  return (
    <section className="px-5 pb-20 sm:px-8 sm:pb-24">
      <Reveal className="mx-auto w-full max-w-7xl">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-7 py-14 sm:px-12 sm:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_80%_at_85%_10%,rgba(13,148,136,0.38)_0%,transparent_60%),radial-gradient(60%_70%_at_0%_100%,rgba(13,148,136,0.18)_0%,transparent_55%)]"
          />
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow text-accent-tint">Get in touch</p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-[2.6rem]">
                Request a free quote today.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/65">
                Have a question or need a price? Build your estimate online in
                under a minute, or get in touch and we will come back to you
                within two working hours.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#quote"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-[0.9375rem] font-semibold text-white shadow-lg shadow-accent/30 transition-all duration-300 hover:bg-accent-dark"
                >
                  Get a Free Quote
                  <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href="#prices"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 text-[0.9375rem] font-semibold text-white transition-colors duration-300 hover:border-white/50 hover:bg-white/5"
                >
                  See all prices
                </a>
              </div>
            </div>

            <div className="grid gap-3">
              {CONTACT_METHODS.map(({ Icon, label, detail }) => (
                <div
                  key={label}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent text-white">
                    <Icon className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <div>
                    <p className="font-display text-[0.9375rem] font-bold text-white">
                      {label}
                    </p>
                    <p className="text-[0.8125rem] text-white/55">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
