import { useCallback, useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Statement from './components/Statement';
import ServiceTiles from './components/ServiceTiles';
import Showcase from './components/Showcase';
import Gallery from './components/Gallery';
import Packages from './components/Packages';
import Estimator from './components/Estimator';
import Credentials from './components/Credentials';
import About from './components/About';
import Process from './components/Process';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import type { ServiceId } from './lib/pricing';

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2000&q=78`;

export default function App() {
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

      {/*
        Imagery-led order: a photograph is never more than one section away,
        and the long prose blocks were cut back to short, scannable copy.
      */}
      <main>
        <Hero />
        <Statement />
        <ServiceTiles onSelect={selectService} />

        <Showcase
          image={img('photo-1618220179428-22790b461013')}
          alt="A warm, immaculately kept living room"
          eyebrow="Homes"
          title="Homes that stay immaculate"
          body="Regular cleaning from £20 an hour, per cleaner, to a checklist you set once."
          ctaLabel="See prices"
          ctaHref="#prices"
          side="left"
        />

        <Gallery />

        <Showcase
          image={img('photo-1497366811353-6870744d04b2')}
          alt="A modern, empty meeting room"
          eyebrow="Workplaces"
          title="Ready before you arrive"
          body="Offices and retail cleaned around your hours, on weekly or monthly contracts."
          ctaLabel="Discuss a contract"
          ctaHref="#contact"
          side="right"
        />

        <Packages onSelect={selectService} />
        <Estimator preset={preset} />
        <Credentials />
        <About />
        <Process />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
