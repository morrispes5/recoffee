import { m, useTransform, type MotionValue } from 'motion/react';
import type { ReactNode } from 'react';
import { BijiG } from './Biji';
import { CangkirGrup } from './CangkirGrup';

const S = 'var(--color-susu)';
const TOTAL = 5;

/** Satu adegan: memudar masuk dan keluar sesuai progres scroll, sedikit naik-turun. */
function Adegan({
  progress,
  indeks,
  children,
}: {
  progress: MotionValue<number>;
  indeks: number;
  children: ReactNode;
}) {
  const awal = indeks / TOTAL;
  const akhir = (indeks + 1) / TOTAL;
  const l = 0.035;
  const pertama = indeks === 0;
  const terakhir = indeks === TOTAL - 1;
  const input = pertama
    ? [0, akhir - l, akhir + l]
    : terakhir
      ? [awal - l, awal + l, 1]
      : [awal - l, awal + l, akhir - l, akhir + l];
  const opasitas = pertama ? [1, 1, 0] : terakhir ? [0, 1, 1] : [0, 1, 1, 0];
  const geser = pertama ? [0, 0, -16] : terakhir ? [16, 0, 0] : [16, 0, 0, -16];
  const opacity = useTransform(progress, input, opasitas);
  const y = useTransform(progress, input, geser);
  return (
    <m.g style={{ opacity, y }} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </m.g>
  );
}

function HelaiDaun({ x, y, r, s = 1 }: { x: number; y: number; r: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path
        d="M0 0C14-26 50-34 78-22C66 14 28 28 0 0Z"
        fill="var(--color-blirik)"
        stroke={S}
        strokeWidth="2.5"
        strokeOpacity="0.7"
      />
      <path d="M4-2C28-14 52-18 72-20" fill="none" stroke={S} strokeWidth="2" opacity="0.5" />
    </g>
  );
}

function Ceri({ x, y, matang = true }: { x: number; y: number; matang?: boolean }) {
  return (
    <g>
      <path
        d={`M${x} ${y - 14}L${x + 5} ${y - 40}`}
        fill="none"
        stroke={S}
        strokeWidth="3"
        opacity="0.8"
      />
      <circle
        cx={x}
        cy={y}
        r="16"
        fill={matang ? 'var(--color-kaleng)' : 'var(--color-lampu)'}
        stroke={S}
        strokeWidth="2.5"
        strokeOpacity="0.7"
      />
      <path
        d={`M${x - 8} ${y - 3}a9 9 0 0 1 7-8`}
        fill="none"
        stroke={S}
        strokeWidth="2.5"
        opacity="0.85"
      />
    </g>
  );
}

function Panen() {
  return (
    <g>
      <path
        d="M52 346C150 326 250 276 424 146"
        fill="none"
        stroke="var(--color-krema)"
        strokeWidth="10"
      />
      <path
        d="M214 296C226 336 238 366 246 396"
        fill="none"
        stroke="var(--color-krema)"
        strokeWidth="6"
      />
      <HelaiDaun x={140} y={328} r={-32} />
      <HelaiDaun x={252} y={286} r={-78} s={1.1} />
      <HelaiDaun x={300} y={256} r={14} s={0.9} />
      <HelaiDaun x={344} y={206} r={-62} />
      <HelaiDaun x={392} y={168} r={-18} s={0.8} />
      <Ceri x={222} y={338} />
      <Ceri x={250} y={352} />
      <Ceri x={236} y={380} matang={false} />
      <Ceri x={324} y={248} />
      <Ceri x={350} y={258} matang={false} />
    </g>
  );
}

function Sortir() {
  const baris = [
    { y: 316, n: 9 },
    { y: 340, n: 8 },
    { y: 362, n: 7 },
  ];
  return (
    <g>
      <path
        d="M78 292H402L374 378H106Z"
        fill="var(--color-krema)"
        stroke={S}
        strokeWidth="3"
        strokeOpacity="0.8"
      />
      <path d="M78 292H402" stroke={S} strokeWidth="5" opacity="0.9" />
      {baris.map((b, bi) =>
        Array.from({ length: b.n }, (_, i) => (
          <BijiG
            key={`${bi}-${i}`}
            x={240 + (i - (b.n - 1) / 2) * 31}
            y={b.y}
            rotate={((i * 47 + bi * 31) % 70) - 35}
            scale={0.52}
            tone="sangrai"
          />
        )),
      )}
      <BijiG x={252} y={252} rotate={28} scale={0.8} tone="sangrai" garis={S} />
      <path
        d="M270 238C292 196 336 186 354 196"
        fill="none"
        stroke={S}
        strokeWidth="3"
        strokeDasharray="1 8"
        opacity="0.85"
      />
      <path d="M345 186L358 196L343 204" fill="none" stroke={S} strokeWidth="3" opacity="0.85" />
      <path
        d="M356 208H446C446 244 426 266 401 266C376 266 356 244 356 208Z"
        fill="var(--color-tubruk)"
        stroke={S}
        strokeWidth="3"
        strokeOpacity="0.8"
      />
      <BijiG x={384} y={236} rotate={-50} scale={0.5} tone="malam" garis={S} />
      <BijiG x={416} y={234} rotate={20} scale={0.5} tone="kaleng" garis={S} />
    </g>
  );
}

function Api({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 400)`}>
      <path
        d="M-14 0C-18-18-4-24-2-46C10-32 20-18 14 0Z"
        fill="var(--color-lampu)"
        stroke={S}
        strokeWidth="2.5"
        strokeOpacity="0.6"
      />
      <path d="M-6 0C-8-10 0-14 0-24C6-16 8-8 6 0Z" fill="var(--color-kaleng)" />
    </g>
  );
}

function Sangrai() {
  return (
    <g>
      <Api x={190} />
      <Api x={240} />
      <Api x={290} />
      <rect
        x="392"
        y="96"
        width="26"
        height="150"
        rx="4"
        fill="var(--color-tubruk)"
        stroke={S}
        strokeWidth="3"
      />
      <g fill="none" stroke="var(--color-batas)" strokeWidth="4">
        <g
          className="animate-uap-loop"
          style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
        >
          <path d="M405 88C394 68 420 56 408 34" />
        </g>
      </g>
      <rect
        x="146"
        y="364"
        width="26"
        height="22"
        rx="4"
        fill="var(--color-tubruk)"
        stroke={S}
        strokeWidth="3"
      />
      <rect
        x="320"
        y="364"
        width="26"
        height="22"
        rx="4"
        fill="var(--color-tubruk)"
        stroke={S}
        strokeWidth="3"
      />
      <path
        d="M236 200L252 146H340L356 200Z"
        fill="var(--color-sangrai)"
        stroke={S}
        strokeWidth="3"
      />
      <rect
        x="116"
        y="196"
        width="260"
        height="170"
        rx="30"
        fill="var(--color-tubruk)"
        stroke={S}
        strokeWidth="3"
      />
      <path d="M150 212H350" stroke={S} strokeWidth="2.5" opacity="0.35" />
      <circle cx="176" cy="282" r="52" fill="var(--color-malam)" stroke={S} strokeWidth="3" />
      <circle cx="176" cy="282" r="40" fill="none" stroke={S} strokeWidth="2" opacity="0.4" />
      <BijiG x={160} y={290} rotate={20} scale={0.7} tone="sangrai" />
      <BijiG x={190} y={276} rotate={-40} scale={0.7} tone="krema" />
      <BijiG x={176} y={304} rotate={70} scale={0.6} tone="tubruk" garis={S} />
      <path
        d="M146 254C156 242 168 238 180 238"
        fill="none"
        stroke={S}
        strokeWidth="3"
        opacity="0.6"
      />
      <circle cx="300" cy="282" r="9" fill="var(--color-lampu)" stroke={S} strokeWidth="2.5" />
      <path d="M300 282L308 270" stroke="var(--color-tubruk)" strokeWidth="3" />
      <rect
        x="76"
        y="188"
        width="16"
        height="130"
        rx="8"
        fill="var(--color-malam)"
        stroke={S}
        strokeWidth="3"
      />
      <rect x="81" y="240" width="6" height="74" rx="3" fill="var(--color-kaleng)" />
      <circle cx="84" cy="326" r="15" fill="var(--color-kaleng)" stroke={S} strokeWidth="3" />
      <path d="M96 208H106M96 228H106M96 248H106" stroke={S} strokeWidth="2.5" opacity="0.7" />
    </g>
  );
}

function Seduh() {
  return (
    <g>
      <path
        d="M184 322H296C304 322 308 330 308 338V404C308 424 296 436 276 436H204C184 436 172 424 172 404V338C172 330 176 322 184 322Z"
        fill="var(--color-putih)"
        fillOpacity="0.1"
        stroke={S}
        strokeWidth="3"
      />
      <path
        d="M178 376H302V404C302 420 292 430 276 430H204C188 430 178 420 178 404Z"
        fill="var(--color-sangrai)"
      />
      <path d="M182 376H298" stroke="var(--color-krema)" strokeWidth="3" opacity="0.9" />
      <rect x="196" y="310" width="88" height="12" rx="5" fill={S} />
      <path
        d="M160 188H320L276 296H204Z"
        fill="var(--color-putih)"
        fillOpacity="0.12"
        stroke={S}
        strokeWidth="3"
      />
      <path d="M186 226H294L282 258H198Z" fill="var(--color-sangrai)" />
      <ellipse cx="240" cy="226" rx="54" ry="7" fill="var(--color-krema)" opacity="0.9" />
      <path
        d="M200 192L222 296M240 192V296M280 192L258 296"
        fill="none"
        stroke={S}
        strokeWidth="2"
        opacity="0.4"
      />
      <rect x="152" y="180" width="176" height="12" rx="6" fill={S} />
      <rect x="208" y="296" width="64" height="12" rx="5" fill={S} />
      <path
        d="M240 312C246 320 246 326 240 330C234 326 234 320 240 312Z"
        fill="var(--color-krema)"
      />
      <path
        d="M236 346C241 352 241 357 236 360C231 357 231 352 236 346Z"
        fill="var(--color-krema)"
        opacity="0.8"
      />
      <path
        d="M356 108C444 100 452 124 440 140L350 148Z"
        fill="var(--color-tubruk)"
        stroke={S}
        strokeWidth="3"
      />
      <path
        d="M344 112C356 66 424 56 440 96C452 136 436 156 398 156C362 156 340 138 344 112Z"
        fill="var(--color-tubruk)"
        stroke={S}
        strokeWidth="3"
      />
      <path d="M346 120C322 126 296 144 274 170" fill="none" stroke={S} strokeWidth="14" />
      <path
        d="M346 120C322 126 296 144 274 170"
        fill="none"
        stroke="var(--color-tubruk)"
        strokeWidth="8"
      />
      <circle cx="396" cy="66" r="6" fill={S} />
      <path d="M440 96C472 92 474 144 438 142" fill="none" stroke={S} strokeWidth="4" />
      <path
        d="M272 174C262 182 252 190 246 210"
        fill="none"
        stroke="var(--color-krema)"
        strokeWidth="4"
        strokeDasharray="1 7"
      />
    </g>
  );
}

function Kilau({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0-10L2.5-2.5L10 0L2.5 2.5L0 10L-2.5 2.5L-10 0L-2.5-2.5Z"
      fill="var(--color-krema)"
    />
  );
}

function Sajikan() {
  return (
    <g>
      <g transform="translate(88 82) scale(0.6)">
        <CangkirGrup />
      </g>
      <Kilau x={92} y={130} s={1.4} />
      <Kilau x={396} y={110} s={1} />
      <Kilau x={420} y={300} s={1.2} />
    </g>
  );
}

/**
 * Ilustrasi sticky untuk "Dari biji ke cangkir". Lima adegan bertumpuk, masing-masing
 * muncul sesuai progres 0..1; cincin kuningan di luar tumbuh mengikuti progres.
 */
export function AdeganProses({
  progress,
  className,
}: {
  progress: MotionValue<number>;
  className?: string;
}) {
  const adegan = [Panen, Sortir, Sangrai, Seduh, Sajikan];
  return (
    <svg
      viewBox="0 0 480 480"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
    >
      <circle cx="240" cy="240" r="206" fill="var(--color-sangrai)" opacity="0.55" />
      <circle
        cx="240"
        cy="240"
        r="224"
        stroke={S}
        strokeWidth="1.5"
        strokeDasharray="1 9"
        strokeLinecap="round"
        opacity="0.35"
      />
      <circle cx="240" cy="240" r="224" stroke={S} strokeWidth="1" opacity="0.12" />
      <m.circle
        cx="240"
        cy="240"
        r="224"
        stroke="var(--color-lampu)"
        strokeWidth="4"
        strokeLinecap="round"
        transform="rotate(-90 240 240)"
        style={{ pathLength: progress }}
      />
      {adegan.map((Isi, i) => (
        <Adegan key={i} progress={progress} indeks={i}>
          <Isi />
        </Adegan>
      ))}
    </svg>
  );
}
