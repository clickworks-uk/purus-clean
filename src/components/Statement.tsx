import Reveal from './Reveal';

export default function Statement() {
  return (
    <section className="bg-ink px-6 pb-28 text-center sm:px-10 lg:pb-32">
      <Reveal className="mx-auto max-w-3xl">
        <h2 className="text-[1.75rem] leading-[1.25] sm:text-[2.375rem] lg:text-[2.75rem]">
          A clean space isn&apos;t something you notice&hellip; it&apos;s
          something you feel.
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-[0.9375rem] font-light leading-relaxed text-muted sm:text-base">
          Insured, DBS-checked teams working to one checklist, across
          Birmingham, Solihull, Wolverhampton and the wider West Midlands.
        </p>
      </Reveal>
    </section>
  );
}
