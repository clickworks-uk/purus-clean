import Reveal from './Reveal';

export default function Statement() {
  return (
    <section className="bg-paper px-6 py-28 text-center text-ink sm:px-10 lg:py-36">
      <Reveal className="mx-auto max-w-3xl">
        <h2 className="text-[1.5rem] leading-snug sm:text-[2rem] lg:text-[2.25rem]">
          A clean space is not something you notice. It is something you feel.
        </h2>
        <span aria-hidden className="mx-auto mt-10 block h-px w-14 bg-black/16" />
        <p className="body-copy mx-auto mt-10 max-w-2xl">
          We work across Birmingham, Solihull, Wolverhampton and the wider West
          Midlands, bringing homes, offices and rental properties up to one
          consistent standard. Same checklist, same standard, every visit.
        </p>
      </Reveal>
    </section>
  );
}
