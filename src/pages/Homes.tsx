import PageHeader from '../components/PageHeader';
import Gallery from '../components/Gallery';
import Reveal from '../components/Reveal';
import { Link } from 'react-router-dom';

const POINTS = [
  { t: 'Regular upkeep', d: 'Weekly or fortnightly visits that keep on top of the whole house.' },
  { t: 'Deep cleans', d: 'An intensive reset: skirting boards, door frames and behind the furniture.' },
  { t: 'End of tenancy', d: 'Inventory-standard cleans, including oven, cupboards and internal windows.' },
  { t: 'Carpets & upholstery', d: 'Extraction cleaning for carpets, rugs and soft furnishings.' },
];

export default function Homes() {
  return (
    <>
      <PageHeader
        eyebrow="Homes"
        title="Homes that stay immaculate"
        lede="The same vetted team, working to a checklist you set once and can change at any time."
        image="https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=2000&q=78"
        alt="A warm, immaculately kept living room"
      />

      <section className="bg-ink px-6 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto grid w-full max-w-[1400px] gap-x-10 gap-y-12 sm:grid-cols-2">
          {POINTS.map((p, i) => (
            <Reveal key={p.t} delay={i * 0.06}>
              <div className="border-t border-line pt-6">
                <h2 className="text-xl font-light">{p.t}</h2>
                <p className="mt-3 text-[0.9375rem] font-light leading-relaxed text-muted">
                  {p.d}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mx-auto mt-16 max-w-[1400px] text-center">
          <Link to="/contact" className="btn">
            Enquire
          </Link>
        </Reveal>
      </section>

      <Gallery />
    </>
  );
}
