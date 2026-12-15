import { Link } from 'react-router';
import { Logo } from '../../components/brand/Logo';
import { TOTAL_MEJA } from '../../lib/meja';
import { WADAH } from './Dasar';

const TAUTAN =
  'inline-flex min-h-11 items-center text-susu/80 underline-offset-4 hover:text-susu hover:underline';

export function FooterSitus() {
  return (
    <footer className="bg-tubruk pt-20 pb-10 text-susu">
      <div className={WADAH}>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo size="lg" tone="terang" />
            <p className="mt-5 max-w-[34ch] text-susu/75">
              Kopi nusantara, dipesan dari meja dan dibayar di akhir.
            </p>
          </div>
          <nav aria-label="Tautan footer" className="lg:col-span-3 lg:col-start-7">
            <p className="label-kecil text-krema">Jelajahi</p>
            <ul className="mt-3 flex flex-col">
              <li>
                <a href="#menu" className={TAUTAN}>
                  Menu
                </a>
              </li>
              <li>
                <a href="#cara-pesan" className={TAUTAN}>
                  Cara pesan
                </a>
              </li>
              <li>
                <Link to="/admin/masuk" className={TAUTAN}>
                  Kasir
                </Link>
              </li>
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <p className="label-kecil text-krema">Jam buka</p>
            <p className="mt-3 text-susu/90">Setiap hari</p>
            <p className="font-display text-display-m tabular-nums">08.00 sampai 22.00</p>
            <p className="mt-2 text-body-s text-susu/70">Meja 1 sampai {TOTAL_MEJA}</p>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-susu/15 pt-6 text-body-s text-susu/60 sm:flex-row sm:justify-between">
          <p>Proyek UAS MPPL</p>
          <p>RE:coffee, 2026</p>
        </div>
      </div>
    </footer>
  );
}
