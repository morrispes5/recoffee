import { BijiG } from './Biji';

const TINTA = 'var(--color-tubruk)';

interface CangkirGrupProps {
  /** Tampilkan uap yang naik berulang. */
  uap?: boolean;
}

/**
 * Cangkir keramik di atas piring, kopi dengan latte art tulip. Koordinat dalam kotak 520x560,
 * dipakai di hero dan di adegan terakhir "Dari biji ke cangkir".
 */
export function CangkirGrup({ uap = true }: CangkirGrupProps) {
  const uapStyle = (jeda: number) => ({
    transformBox: 'fill-box' as const,
    transformOrigin: '50% 100%',
    animationDelay: `${jeda}ms`,
  });
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* bayangan di meja */}
      <ellipse cx="272" cy="486" rx="208" ry="30" fill={TINTA} opacity="0.14" />

      {/* piring: sisi bawah, permukaan, cekungan */}
      <ellipse
        cx="260"
        cy="462"
        rx="205"
        ry="54"
        fill="var(--color-krema)"
        stroke={TINTA}
        strokeWidth="3"
      />
      <ellipse
        cx="260"
        cy="450"
        rx="205"
        ry="54"
        fill="var(--color-susu)"
        stroke={TINTA}
        strokeWidth="3"
      />
      <ellipse
        cx="260"
        cy="452"
        rx="142"
        ry="35"
        fill="var(--color-garis)"
        stroke={TINTA}
        strokeWidth="2"
      />
      <path
        d="M96 436C120 420 160 412 200 410"
        fill="none"
        stroke="var(--color-putih)"
        strokeWidth="5"
        opacity="0.9"
      />

      {/* biji kopi di piring */}
      <BijiG x={78} y={456} rotate={-32} scale={0.62} tone="sangrai" />
      <BijiG x={444} y={446} rotate={40} scale={0.58} tone="tubruk" />

      {/* kaki cangkir */}
      <ellipse cx="260" cy="446" rx="68" ry="14" fill="var(--color-ampas)" opacity="0.35" />

      {/* telinga cangkir */}
      <path d="M384 288C468 270 484 388 372 394" fill="none" stroke={TINTA} strokeWidth="26" />
      <path
        d="M384 288C468 270 484 388 372 394"
        fill="none"
        stroke="var(--color-susu)"
        strokeWidth="20"
      />
      <path
        d="M398 296C448 292 456 360 392 376"
        fill="none"
        stroke="var(--color-garis)"
        strokeWidth="6"
        opacity="0.9"
      />

      {/* badan cangkir */}
      <path
        d="M128 250C128 374 170 448 260 448C350 448 392 374 392 250Z"
        fill="var(--color-susu)"
        stroke={TINTA}
        strokeWidth="3"
      />
      <path
        d="M392 250C392 374 350 448 260 448C320 436 354 374 354 250Z"
        fill="var(--color-garis)"
        opacity="0.85"
      />
      <path
        d="M152 288C156 352 178 398 214 424"
        fill="none"
        stroke="var(--color-putih)"
        strokeWidth="8"
        opacity="0.95"
      />
      {/* pita krema dan lambang biji */}
      <path
        d="M131 306C184 340 336 340 389 306"
        fill="none"
        stroke="var(--color-krema)"
        strokeWidth="3"
      />
      <path
        d="M133 318C186 352 334 352 387 318"
        fill="none"
        stroke="var(--color-krema)"
        strokeWidth="2"
      />
      <BijiG x={260} y={386} rotate={35} scale={0.8} tone="blirik" />

      {/* bibir cangkir, dinding dalam, kopi */}
      <ellipse
        cx="260"
        cy="250"
        rx="132"
        ry="36"
        fill="var(--color-susu)"
        stroke={TINTA}
        strokeWidth="3"
      />
      <ellipse
        cx="260"
        cy="253"
        rx="116"
        ry="28"
        fill="var(--color-garis)"
        stroke={TINTA}
        strokeWidth="2"
      />
      <ellipse cx="260" cy="257" rx="108" ry="23" fill="var(--color-sangrai)" />
      <ellipse
        cx="260"
        cy="257"
        rx="106"
        ry="21"
        fill="none"
        stroke="var(--color-krema)"
        strokeWidth="5"
        opacity="0.85"
      />
      <path
        d="M170 252C190 240 226 235 258 235"
        fill="none"
        stroke="var(--color-susu)"
        strokeWidth="3"
        opacity="0.45"
      />
      {/* latte art tulip */}
      <ellipse cx="260" cy="260" rx="48" ry="10" fill="var(--color-susu)" />
      <ellipse cx="260" cy="257" rx="34" ry="7" fill="var(--color-sangrai)" />
      <ellipse cx="260" cy="255" rx="26" ry="5.5" fill="var(--color-susu)" />
      <ellipse cx="260" cy="252" rx="13" ry="3" fill="var(--color-sangrai)" />
      <ellipse cx="260" cy="250" rx="9" ry="2.5" fill="var(--color-susu)" />
      <path d="M260 238V266" fill="none" stroke="var(--color-sangrai)" strokeWidth="2" />

      {uap ? (
        <g fill="none" stroke="var(--color-batas)" strokeWidth="5">
          <g className="animate-uap-loop" style={uapStyle(0)}>
            <path d="M222 196C204 168 240 150 222 118C208 92 236 76 224 52" />
          </g>
          <g className="animate-uap-loop" style={uapStyle(900)}>
            <path d="M262 188C242 156 284 138 262 100C246 70 280 52 266 24" />
          </g>
          <g className="animate-uap-loop" style={uapStyle(1700)}>
            <path d="M302 196C286 170 318 152 302 124C290 100 314 86 306 62" />
          </g>
        </g>
      ) : null}
    </g>
  );
}
