import Reveal from './Reveal';

export default function Statement() {
  return (
    <section className="bg-ink px-6 py-28 text-center sm:px-10 lg:py-32">
      <Reveal className="mx-auto max-w-4xl">
        <h2 className="text-2xl font-light leading-snug text-fg-pure/90 sm:text-3xl lg:text-[2.25rem]">
          “A clean space isn&apos;t noticed — it&apos;s simply felt.”
        </h2>
        <p className="mx-auto mt-10 max-w-2xl text-[0.9375rem] font-light leading-relaxed text-muted">
          Serving Birmingham and the wider West Midlands, we bring homes,
          offices and rental properties up to one consistent standard — with
          vetted cleaners, eco-friendly products and prices published before you
          ever pick up the phone.
        </p>
      </Reveal>
    </section>
  );
}
