/**
 * The logo is supplied artwork (docs/brand-guidelines.md): it is placed as a
 * file, never retyped in Montserrat. Minimum widths from the kit —
 * primary 180px, wordmark 120px, icon 32px — are enforced here as the
 * rendered width, and clear space (the height of the capital P) is applied
 * by the caller via padding.
 */

type Variant = 'primary' | 'wordmark' | 'icon';
type Tone = 'white' | 'black';

const MIN_WIDTH: Record<Variant, number> = {
  primary: 180,
  wordmark: 120,
  icon: 32,
};

/* Intrinsic aspect ratios of the supplied files. */
const RATIO: Record<Variant, string> = {
  primary: '1632.3 / 340.3',
  wordmark: '1632.3 / 180.1',
  icon: '1 / 1',
};

interface Props {
  variant?: Variant;
  /** "white" is the white-on-black artwork; "black" is black-on-white. */
  tone?: Tone;
  /** Rendered width in px. Clamped to the kit's minimum for the variant. */
  width?: number;
  /**
   * Render below the kit's minimum width. Only set this deliberately: the
   * minimums exist so the "cleaning solutions" subline stays legible. Used
   * in the nav, where a smaller mark was asked for.
   */
  allowBelowMinimum?: boolean;
  className?: string;
}

export default function Logo({
  variant = 'wordmark',
  tone = 'white',
  width,
  allowBelowMinimum = false,
  className = '',
}: Props) {
  const requested = width ?? MIN_WIDTH[variant];
  const w = allowBelowMinimum ? requested : Math.max(requested, MIN_WIDTH[variant]);
  return (
    <img
      src={`/brand/purus-clean-${variant}-${tone}.svg`}
      alt="Purus Clean"
      width={w}
      style={{ width: w, aspectRatio: RATIO[variant] }}
      className={`block h-auto ${className}`}
      draggable={false}
    />
  );
}
