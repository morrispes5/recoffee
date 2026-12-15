import { Link } from 'react-router';
import { CustomerFooter } from '../components/layout/CustomerFooter';
import { CustomerTopBar, kontainerClass } from '../components/layout/CustomerTopBar';
import { buttonClass } from '../components/ui';

/** Cangkir kosong miring dengan tetes terakhir, digambar tangan. */
function IlustrasiCangkirKosong({ className }: { className?: string }) {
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
      {/* lepek */}
      <ellipse cx="120" cy="170" rx="84" ry="14" />
      {/* cangkir miring */}
      <g transform="rotate(-14 120 120)">
        <path d="M70 84h100v24c0 26-18 44-50 44s-50-18-50-44V84z" />
        <ellipse cx="120" cy="84" rx="50" ry="8" />
        <path d="M170 98h6c12 0 18 7 18 16s-6 16-18 16h-10" />
      </g>
      {/* tetes terakhir */}
      <path d="M186 138c-4 7-6 11-6 15a6 6 0 0 0 12 0c0-4-2-8-6-15z" className="text-krema" />
      {/* uap tipis */}
      <path
        d="M104 62c-6-6 6-12 0-18s6-12 0-18"
        strokeOpacity="0.5"
        className="animate-uap-loop"
        style={{ transformBox: 'fill-box', transformOrigin: 'center bottom' }}
      />
    </svg>
  );
}

/** `*` Tidak ditemukan. */
export default function NotFoundPage() {
  return (
    <div className="min-h-dvh bg-kertas text-tubruk">
      <CustomerTopBar />
      <main className={`${kontainerClass} animate-muncul`}>
        <section className="mx-auto flex max-w-xl flex-col items-center gap-5 pt-16 pb-8 text-center sm:pt-24">
          <IlustrasiCangkirKosong className="w-48 text-ampas sm:w-60" />
          <p className="label-kecil text-ampas">Kode 404</p>
          <h1 className="font-display text-display-l tracking-tight">Halaman tidak ditemukan</h1>
          <p className="max-w-[36ch] text-ampas">
            Alamat ini tidak ada. Kalau mau pesan, scan QR di meja kamu.
          </p>
          <Link to="/" className={buttonClass('primary')}>
            Ke beranda
          </Link>
        </section>
      </main>
      <CustomerFooter />
    </div>
  );
}
