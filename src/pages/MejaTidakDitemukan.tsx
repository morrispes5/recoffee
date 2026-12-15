import { Link } from 'react-router';
import { CustomerFooter } from '../components/layout/CustomerFooter';
import { CustomerTopBar, kontainerClass } from '../components/layout/CustomerTopBar';
import { buttonClass } from '../components/ui';

/** Meja kosong dengan papan nomor bertanda tanya, digambar tangan. */
function IlustrasiMejaKosong({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* meja */}
      <ellipse cx="120" cy="132" rx="92" ry="20" />
      <path d="M120 152v34M96 188h48" />
      {/* papan nomor */}
      <path d="M92 132V96h56v36" className="text-krema" />
      <rect x="92" y="62" width="56" height="42" rx="8" className="text-tubruk" />
      <path
        d="M112 78a8 8 0 1 1 11 7.4c-2 .9-3 2.2-3 4.1M120 96.5v.5"
        strokeWidth="3"
        className="text-tubruk"
      />
      {/* uap yang hilang */}
      <path
        d="M56 112c-6-6 6-12 0-18s6-12 0-18"
        strokeOpacity="0.5"
        className="animate-uap-loop"
        style={{ transformBox: 'fill-box', transformOrigin: 'center bottom' }}
      />
    </svg>
  );
}

/** FR-01: nomor meja di luar 1–28. */
export function MejaTidakDitemukan() {
  return (
    <>
      <CustomerTopBar />
      <main className={`${kontainerClass} animate-muncul`}>
        <section className="mx-auto flex max-w-xl flex-col items-center gap-5 pt-16 pb-8 text-center sm:pt-24">
          <IlustrasiMejaKosong className="w-48 text-ampas sm:w-60" />
          <p className="label-kecil text-ampas">Meja 1 sampai 28</p>
          <h1 className="font-display text-display-l tracking-tight">Meja tidak ditemukan</h1>
          <p className="max-w-[34ch] text-ampas">
            Scan ulang QR di meja kamu, atau mulai dari beranda.
          </p>
          <Link to="/" className={buttonClass('primary')}>
            Ke beranda
          </Link>
        </section>
      </main>
      <CustomerFooter />
    </>
  );
}
