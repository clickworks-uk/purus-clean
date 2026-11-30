import PageHeader from '../components/PageHeader';
import ServiceTiles from '../components/ServiceTiles';
import Reviews from '../components/Reviews';

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="What we do"
        title="Our services"
        lede="Homes, workplaces and rental changeovers, handled by insured, DBS-checked teams across the West Midlands."
        image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=78"
        alt="A bright, freshly cleaned living space"
      />
      <ServiceTiles headless />
      <Reviews />
    </>
  );
}
