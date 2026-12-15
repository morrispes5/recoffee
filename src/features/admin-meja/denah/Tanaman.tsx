import { memo } from 'react';
import { titik } from './proyeksi';

const DAUN: ReadonlyArray<{ sudut: number; panjang: number; terang: boolean }> = [
  { sudut: -62, panjang: 0.7, terang: false },
  { sudut: -38, panjang: 0.95, terang: true },
  { sudut: -14, panjang: 1, terang: false },
  { sudut: 8, panjang: 0.9, terang: true },
  { sudut: 30, panjang: 1, terang: false },
  { sudut: 56, panjang: 0.75, terang: true },
];

/** Tanaman pot tulisan tangan, berdiri di lantai pada (u, v). */
export const Tanaman = memo(function Tanaman({
  u,
  v,
  skala,
}: {
  u: number;
  v: number;
  skala: number;
}) {
  const [x, y] = titik(u, v);
  return (
    <g transform={`translate(${x} ${y}) scale(${skala})`} aria-hidden="true">
      <ellipse cx={0} cy={2} rx={14} ry={6} className="fill-tubruk/10" />
      <path d="M-11 -22 L-8 0 Q0 4 8 0 L11 -22 Z" className="fill-sangrai" />
      <ellipse cx={0} cy={-22} rx={11} ry={4.5} className="fill-ampas" />
      <ellipse cx={0} cy={-22.5} rx={8.5} ry={3} className="fill-tubruk/70" />
      <g transform="translate(0 -22)">
        {DAUN.map((d) => (
          <g key={d.sudut} transform={`rotate(${d.sudut})`}>
            <ellipse
              cx={0}
              cy={-17 * d.panjang}
              rx={6.5}
              ry={17 * d.panjang}
              className={d.terang ? 'fill-blirik/80' : 'fill-blirik'}
            />
            <path
              d={`M0 0 L0 ${-30 * d.panjang}`}
              className="stroke-putih/40"
              strokeWidth={0.9}
              fill="none"
            />
          </g>
        ))}
      </g>
    </g>
  );
});
