import { useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

/** Footer newsletter signup. No backend yet — `submit` is the hook point. */
type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [touched, setTouched] = useState(false);
  const trap = useRef('');
  const mounted = useRef(Date.now());

  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!ok || status === 'sending') return;

    setStatus('sending');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          company: trap.current,
          elapsedMs: Date.now() - mounted.current,
        }),
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <p className="flex items-center gap-2.5 text-[0.875rem] font-light text-muted">
        <Check className="h-4 w-4 shrink-0 text-accent" strokeWidth={2.2} />
        Thanks — you&apos;re on the list.
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="w-full sm:max-w-sm">
      <label
        htmlFor="newsletter-email"
        className="block text-[0.6875rem] uppercase tracking-[0.2em] text-fg"
      >
        Sign up to our newsletter
      </label>

      <div className="mt-3 flex items-center border-b border-line focus-within:border-accent">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          autoComplete="email"
          aria-invalid={touched && !ok}
          className="w-full bg-transparent py-2.5 text-[0.875rem] font-light text-fg placeholder:text-fg/35 focus:outline-none"
        />
        {/* Honeypot */}
        <input
          type="text"
          tabIndex={-1}
          aria-hidden
          autoComplete="off"
          className="absolute left-[-9999px] h-0 w-0 opacity-0"
          onChange={(e) => (trap.current = e.target.value)}
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          aria-label="Sign up to the newsletter"
          className="shrink-0 p-2 text-fg transition-colors hover:text-accent disabled:opacity-50"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
        </button>
      </div>

      {touched && !ok && (
        <p className="mt-2 text-[0.75rem] font-light text-accent">
          Please enter a valid email address.
        </p>
      )}

      {status === 'error' && (
        <p role="alert" className="mt-2 text-[0.75rem] font-light leading-relaxed text-accent">
          We could not sign you up just now. Please try again later.
        </p>
      )}
    </form>
  );
}
