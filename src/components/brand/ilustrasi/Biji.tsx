export type NadaBiji = 'sangrai' | 'tubruk' | 'krema' | 'blirik' | 'kaleng' | 'malam';

const WARNA: Record<NadaBiji, string> = {
  sangrai: 'var(--color-sangrai)',
  tubruk: 'var(--color-tubruk)',
  krema: 'var(--color-krema)',
  blirik: 'var(--color-blirik)',
  kaleng: 'var(--color-kaleng)',
  malam: 'var(--color-malam)',
};

interface BijiGProps {
  x?: number;
  y?: number;
  rotate?: number;
  scale?: number;
  tone?: NadaBiji;
  /** Warna garis tepi, untuk biji di atas latar gelap. */
  garis?: string;
}

/** Biji kopi sebagai grup SVG (pusat di 0,0, tinggi 42): dipakai di dalam ilustrasi lain. */
export function BijiG({
  x = 0,
  y = 0,
  rotate = 0,
  scale = 1,
  tone = 'sangrai',
  garis,
}: BijiGProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <ellipse rx="15" ry="21" fill={WARNA[tone]} stroke={garis} strokeWidth={garis ? 2 : 0} />
      <ellipse
        cx="-6"
        cy="-7"
        rx="3.5"
        ry="8"
        transform="rotate(14 -6 -7)"
        fill="var(--color-susu)"
        opacity="0.22"
      />
      <path
        d="M0 -20C-9 -9 9 9 0 20"
        fill="none"
        stroke="var(--color-malam)"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.75"
      />
    </g>
  );
}

/** Biji kopi berdiri sendiri, untuk biji melayang di hero. */
export function BijiSvg({
  size = 48,
  rotate = 0,
  tone = 'sangrai',
  className,
}: {
  size?: number;
  rotate?: number;
  tone?: NadaBiji;
  className?: string;
}) {
  return (
    <svg
      viewBox="-28 -28 56 56"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <BijiG rotate={rotate} tone={tone} />
    </svg>
  );
}
