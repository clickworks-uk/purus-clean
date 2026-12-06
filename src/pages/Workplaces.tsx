import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { srcSet } from '../lib/content';
import { Link } from 'react-router-dom';

const POINTS = [
  { t: 'Offices & studios', d: 'Desks, breakout areas and washrooms, cleaned before anyone arrives.' },
  { t: 'Retail & showrooms', d: 'Shop floors, glazing and fitting rooms kept presentable all week.' },
  { t: 'Out of hours', d: 'Early mornings, evenings and weekends so we never interrupt trading.' },
  { t: 'Contracts', d: 'Weekly or monthly schedules with a named supervisor on every site.' },
];

const IMAGES = [
  { src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=75', alt: 'A modern meeting room' },
  { src: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=75', alt: 'An open-plan workspace' },
  { src: 'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&w=1200&q=75', alt: 'A bright office lounge' },
];

export default function Workplaces() {
  return (
    <>
      <PageHeader
        eyebrow="Workplaces"
        title="Ready before you arrive"
        lede="Offices, retail units and studios cleaned around your hours, on weekly or monthly contracts."
        image="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2000&q=78"
        alt="A modern, empty meeting room"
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
      </section>

      <section className="bg-ink pb-20 lg:pb-28">
        <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-4 px-6 sm:grid-cols-3 sm:px-10">
          {IMAGES.map((im, i) => (
            <Reveal key={im.src} delay={i * 0.07}>
              <div className="group overflow-hidden">
                <img
                  src={im.src}
                  srcSet={srcSet(im.src)}
                  sizes="(min-width: 640px) 33vw, 100vw"
                  alt={im.alt}
                  className="tile-img h-64 w-full object-cover lg:h-80"
                  loading="lazy"
                />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mx-auto mt-16 max-w-[1400px] px-6 text-center sm:px-10">
          <Link to="/contact" className="btn">
            Enquire
          </Link>
        </Reveal>
      </section>
    </>
  );
}
