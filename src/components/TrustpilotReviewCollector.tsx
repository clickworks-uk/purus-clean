import { useEffect, useRef } from 'react';

const SCRIPT_SRC = 'https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js';

declare global {
  interface Window {
    Trustpilot?: { loadFromElement: (el: HTMLElement, forceReload?: boolean) => void };
  }
}

/**
 * Trustpilot Review Collector.
 *
 * The bootstrap script scans the document once when it loads, which a
 * single-page app cannot rely on, so the script is added once and then asked
 * to render this element explicitly.
 */
export default function TrustpilotReviewCollector({ className = '' }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const render = () => {
      if (window.Trustpilot && box.current) window.Trustpilot.loadFromElement(box.current, true);
    };

    let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = SCRIPT_SRC;
      script.async = true;
      document.head.appendChild(script);
    }

    if (window.Trustpilot) render();
    else script.addEventListener('load', render);

    return () => script?.removeEventListener('load', render);
  }, []);

  return (
    <div
      ref={box}
      className={`trustpilot-widget ${className}`}
      data-locale="en-US"
      data-template-id="56278e9abfbbba0bdcd568bc"
      data-businessunit-id="6b19715b886ba2aea747f7c5"
      data-style-height="52px"
      data-style-width="100%"
    >
      {/* Shown until the script renders the widget, and if it never does. */}
      <a
        href="https://www.trustpilot.com/review/getpurusclean.com"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[0.8125rem] font-light text-muted transition-colors hover:text-accent"
      >
        Review us on Trustpilot
      </a>
    </div>
  );
}
