import { useCallback, useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Statement from './components/Statement';
import Showcase from './components/Showcase';
import ServicesOverview from './components/ServicesOverview';
import Packages from './components/Packages';
import Estimator from './components/Estimator';
import About from './components/About';
import Process from './components/Process';
import Credentials from './components/Credentials';
import Testimonials from './components/Testimonials';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import type { ServiceId } from './lib/pricing';

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2000&q=78`;

export default function App() {
  /** Service chosen elsewhere on the page; the nonce re-triggers repeats. */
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
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[60] focus:border focus:border-accent focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-accent"
      >
        Skip to content
      </a>

      <Nav />

      <main>
        <Hero />
        <Statement />

        <Showcase
          image={img('photo-1502005229762-cf1b2da7c5d6')}
          alt="A calm, immaculately kept living room"
          eyebrow="Residential cleaning"
          title="Homes that stay effortlessly immaculate"
          body="Regular domestic cleaning from £20 an hour, per cleaner — floors, dusting, kitchen, bathroom and bins, to a checklist you set once and can change any time."
          ctaLabel="See Prices"
          ctaHref="#prices"
        />

        <Showcase
          image={img('photo-1524758631624-e2822e304c36')}
          alt="A bright, modern office interior"
          eyebrow="Commercial & office"
          title="Workspaces ready before you arrive"
          body="Offices, retail units and studios cleaned around your hours on weekly or monthly contract packages, from £20–£30+ per cleaner, per hour."
          ctaLabel="Discuss a Contract"
          ctaHref="#contact"
          align="left"
        />

        <ServicesOverview onSelect={selectService} />
        <Packages onSelect={selectService} />
        <Estimator preset={preset} />
        <About />
        <Process />
        <Credentials />
        <Testimonials />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
