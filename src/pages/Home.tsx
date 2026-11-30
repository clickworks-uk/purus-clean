import Hero from '../components/Hero';
import Statement from '../components/Statement';
import ServiceTiles from '../components/ServiceTiles';
import Showcase from '../components/Showcase';
import Gallery from '../components/Gallery';
import Reviews from '../components/Reviews';

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2000&q=78`;

export default function Home() {
  return (
    <>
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
        ctaHref="/homes"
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
        ctaHref="/workplaces"
        side="right"
      />

      <Reviews />
    </>
  );
}
