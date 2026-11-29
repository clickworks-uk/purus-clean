interface Props {
  size?: 'sm' | 'lg';
  className?: string;
}

/** Light letterspaced wordmark with a hairline sub-label. */
export default function Logo({ size = 'sm', className = '' }: Props) {
  const s =
    size === 'lg'
      ? { main: 'text-2xl tracking-[0.24em]', sub: 'text-[0.5625rem] tracking-[0.34em]' }
      : { main: 'text-base tracking-[0.22em]', sub: 'text-[0.4375rem] tracking-[0.3em]' };

  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className={`font-display font-light uppercase text-fg-pure ${s.main}`}>
        Purus<span className="font-semibold"> Clean</span>
      </span>
      <span className={`mt-1.5 font-display font-normal uppercase text-accent ${s.sub}`}>
        Professional cleaning services
      </span>
    </span>
  );
}
