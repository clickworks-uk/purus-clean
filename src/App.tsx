import { useCallback, useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import Services from './components/Services';
import Packages from './components/Packages';
import WhyUs from './components/WhyUs';
import Estimator from './components/Estimator';
import Process from './components/Process';
import Reviews from './components/Reviews';
import Faq from './components/Faq';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import type { ServiceId } from './lib/pricing';

export default function App() {
  /**
   * Service chosen from a card. The nonce makes repeat clicks on the
   * same card re-trigger the estimator effect.
   */
  const [preset, setPreset] = useState<{ id: ServiceId; nonce: number } | null>(
    null,
  );

  const selectService = useCallback((id: ServiceId) => {
    setPreset({ id, nonce: Date.now() });
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Nav />

      <main>
        <Hero />
        <TrustStrip />
        <Services onSelect={selectService} />
        <Packages onSelect={selectService} />
        <Estimator preset={preset} />
        <WhyUs />
        <Process />
        <Reviews />
        <Faq />
        <CtaBanner />
      </main>

      <Footer />
    </>
  );
}
