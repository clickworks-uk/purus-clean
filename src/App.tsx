import Nav from './components/Nav';
import Hero from './components/Hero';
import Statement from './components/Statement';
import ServiceTiles from './components/ServiceTiles';
import Showcase from './components/Showcase';
import Gallery from './components/Gallery';
import Faq from './components/Faq';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2000&q=78`;

export default function App() {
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
        <ServiceTiles />

        <Showcase
          id="homes"
          image={img('photo-1618220179428-22790b461013')}
          alt="A warm, immaculately kept living room"
          eyebrow="Homes"
          title="Homes that stay immaculate"
          body="Regular domestic cleaning to a checklist you set once and can change at any time."
          ctaLabel="Discover more"
          ctaHref="#faq"
          side="left"
        />

        <Gallery />

        <Showcase
          id="workplaces"
          image={img('photo-1497366811353-6870744d04b2')}
          alt="A modern, empty meeting room"
          eyebrow="Workplaces"
          title="Ready before you arrive"
          body="Offices and retail cleaned around your hours, on weekly or monthly contracts."
          ctaLabel="Discover more"
          ctaHref="#faq"
          side="right"
        />

        <Faq />
        <Reviews />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
