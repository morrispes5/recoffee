import { BijiG } from './Biji';
import { CangkirGrup } from './CangkirGrup';

/** Satu helai daun kopi dengan tulang daun, titik awal di 0,0. */
function Helai({ x, y, r, s = 1 }: { x: number; y: number; r: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path
        d="M0 0C14-28 56-38 88-24C74 14 30 30 0 0Z"
        fill="var(--color-blirik)"
        stroke="var(--color-tubruk)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M6-2C34-14 60-20 82-22"
        fill="none"
        stroke="var(--color-susu)"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.6"
      />
    </g>
  );
}

/** Ilustrasi hero: cangkir keramik beserta piring, daun, dan biji, berlapis di atas lingkaran krem. */
export function CangkirHero({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 560"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
    >
      <circle cx="260" cy="292" r="236" fill="var(--color-tegel)" />
      <circle
        cx="260"
        cy="292"
        r="252"
        stroke="var(--color-krema)"
        strokeWidth="2.5"
        strokeDasharray="1 11"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M60 170A236 236 0 0 1 188 70"
        stroke="var(--color-putih)"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.8"
      />
      <Helai x={18} y={470} r={-38} s={0.95} />
      <Helai x={30} y={500} r={-8} s={0.8} />
      <Helai x={500} y={150} r={150} s={0.8} />
      <BijiG x={452} y={86} rotate={-24} scale={0.9} tone="sangrai" />
      <BijiG x={72} y={188} rotate={32} scale={0.7} tone="tubruk" />
      <CangkirGrup />
    </svg>
  );
}

/** Lencana bulat berputar pelan: teks melingkar mengelilingi satu biji. */
export function LencanaPutar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false" className={className}>
      <circle cx="60" cy="60" r="58" fill="var(--color-tubruk)" />
      <circle
        cx="60"
        cy="60"
        r="54"
        fill="none"
        stroke="var(--color-krema)"
        strokeWidth="1"
        opacity="0.6"
      />
      <g
        className="origin-center animate-[spin_28s_linear_infinite]"
        style={{ transformBox: 'fill-box' }}
      >
        <defs>
          <path id="lingkar-lencana" d="M60 60m-40 0a40 40 0 1 1 80 0a40 40 0 1 1 -80 0" />
        </defs>
        <text
          fill="var(--color-susu)"
          fontSize="9.5"
          fontWeight="600"
          letterSpacing="1.2"
          fontFamily="var(--font-sans)"
        >
          <textPath href="#lingkar-lencana" textLength="246" lengthAdjust="spacing">
            SINGLE ORIGIN · SANGRAI KECIL ·
          </textPath>
        </text>
      </g>
      <BijiG x={60} y={60} rotate={35} scale={0.8} tone="krema" />
    </svg>
  );
}
