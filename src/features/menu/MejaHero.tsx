import { InlineMessage } from '../../components/ui';
import { LangkahPesan } from './LangkahPesan';

/** Cangkir espresso dan tiga garis uap, digambar tangan. Uap naik berulang (mati bila kurangi gerak). */
function CangkirHero({ className }: { className?: string }) {
  const uap = { transformBox: 'fill-box', transformOrigin: 'center bottom' } as const;
  return (
    <svg
      viewBox="0 0 220 200"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* uap */}
      <g stroke="var(--color-krema)" strokeWidth="3" strokeLinecap="round">
        <path d="M84 74c-9-10 9-19 0-30s9-19 0-30" className="animate-uap-loop" style={uap} />
        <path
          d="M112 70c-10-12 10-22 0-34s10-22 0-34"
          className="animate-uap-loop"
          style={{ ...uap, animationDelay: '0.9s' }}
        />
        <path
          d="M140 74c-9-10 9-19 0-30s9-19 0-30"
          className="animate-uap-loop"
          style={{ ...uap, animationDelay: '1.8s' }}
        />
      </g>
      {/* lepek */}
      <ellipse cx="110" cy="166" rx="84" ry="14" fill="var(--color-sangrai)" />
      <ellipse cx="110" cy="161" rx="84" ry="14" stroke="var(--color-krema)" strokeWidth="2" />
      <ellipse cx="110" cy="161" rx="52" ry="7" stroke="var(--color-krema)" strokeOpacity="0.45" />
      {/* gagang */}
      <path
        d="M158 100h8c14 0 22 8 22 19s-8 19-22 19h-12"
        stroke="var(--color-krema)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* badan cangkir */}
      <path
        d="M52 90h116v22c0 27-18 46-58 46s-58-19-58-46V90z"
        fill="var(--color-sangrai)"
        stroke="var(--color-krema)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* permukaan kopi */}
      <ellipse
        cx="110"
        cy="90"
        rx="58"
        ry="9"
        fill="var(--color-malam)"
        stroke="var(--color-krema)"
        strokeWidth="2.5"
      />
      <ellipse cx="110" cy="90" rx="44" ry="5.5" fill="var(--color-krema)" fillOpacity="0.55" />
      {/* pantulan */}
      <path
        d="M66 112c1 14 8 24 20 30"
        stroke="var(--color-susu)"
        strokeOpacity="0.35"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* biji kopi di lepek */}
      <g fill="var(--color-krema)" stroke="var(--color-malam)" strokeWidth="1.5">
        <ellipse cx="30" cy="172" rx="8" ry="5.5" transform="rotate(-24 30 172)" />
        <ellipse cx="196" cy="174" rx="8" ry="5.5" transform="rotate(20 196 174)" />
      </g>
    </svg>
  );
}

/**
 * Hero meja: "Meja N" serif besar, cangkir beruap, satu kalimat, lalu tiga langkah pesan.
 * Bila bill sudah diminta, langkah diganti pesan info.
 */
export function MejaHero({ nomor, billDiminta }: { nomor: number; billDiminta: boolean }) {
  return (
    <section aria-labelledby="judul-meja" className="animate-muncul pt-6 sm:pt-10">
      <div className="butiran relative overflow-hidden rounded-besar bg-tubruk text-susu">
        <div className="grid items-center gap-2 px-6 py-8 sm:grid-cols-[1fr_auto] sm:px-10 sm:py-12">
          <div>
            <p className="label-kecil text-krema">Kamu duduk di</p>
            <h1 id="judul-meja" className="mt-2 font-display text-hero leading-none tracking-tight">
              <span className="text-susu/70 italic">Meja</span>{' '}
              <span className="tabular-nums">{nomor}</span>
            </h1>
            <p className="mt-5 max-w-[30ch] text-body-l text-susu/85">
              Pesan dari sini, bayar kalau sudah selesai.
            </p>
          </div>
          <CangkirHero className="-mb-2 hidden w-52 justify-self-end sm:block lg:w-60" />
          <CangkirHero className="absolute -right-6 -bottom-3 w-32 opacity-20 sm:hidden" />
        </div>
      </div>

      {billDiminta ? (
        <InlineMessage tone="info" className="mt-6">
          Bill sudah diminta. Tambah pesanan lewat kasir.
        </InlineMessage>
      ) : (
        <LangkahPesan className="mt-8" />
      )}
    </section>
  );
}
