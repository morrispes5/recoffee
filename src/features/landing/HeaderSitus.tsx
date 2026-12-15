import { List, X } from '@phosphor-icons/react';
import { useMotionValueEvent, useScroll } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Logo } from '../../components/brand/Logo';
import { buttonClass } from '../../components/ui';
import { cn } from '../../lib/cn';
import { TAUTAN_HEADER } from './data';
import { keKotakPesan } from './scroll';

const TAUTAN_KELAS =
  'rounded-full px-4 py-2 text-body-s font-semibold text-ampas transition-colors hover:bg-tegel hover:text-tubruk';

/** Header lengket: transparan di atas, jadi solid setelah halaman digulir. */
export function HeaderSitus() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(() => typeof window !== 'undefined' && window.scrollY > 24);
  const [buka, setBuka] = useState(false);
  useMotionValueEvent(scrollY, 'change', (v) => setSolid(v > 24));

  useEffect(() => {
    if (!buka) return;
    const tutup = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBuka(false);
    };
    window.addEventListener('keydown', tutup);
    return () => window.removeEventListener('keydown', tutup);
  }, [buka]);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300',
        solid || buka
          ? 'border-garis bg-kertas shadow-lembut'
          : 'border-transparent bg-kertas/0 shadow-none',
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-situs items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <a href="#atas" aria-label="RE:coffee, ke bagian atas" className="rounded-ui">
          <Logo size="md" />
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {TAUTAN_HEADER.map((t) => (
            <a key={t.href} href={t.href} className={TAUTAN_KELAS}>
              {t.label}
            </a>
          ))}
          <Link to="/admin/masuk" className={TAUTAN_KELAS}>
            Kasir
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" onClick={keKotakPesan} className={buttonClass('primary')}>
            <span className="sm:hidden">Pesan</span>
            <span className="hidden sm:inline">Pesan sekarang</span>
          </button>
          <button
            type="button"
            aria-expanded={buka}
            aria-controls="menu-seluler"
            aria-label={buka ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setBuka((b) => !b)}
            className="grid size-11 place-items-center rounded-full text-tubruk transition-colors hover:bg-tegel md:hidden"
          >
            {buka ? <X size={22} aria-hidden="true" /> : <List size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {buka ? (
        <nav
          id="menu-seluler"
          aria-label="Navigasi seluler"
          className="animate-muncul border-t border-garis bg-kertas px-5 pt-2 pb-5 md:hidden"
        >
          {[...TAUTAN_HEADER].map((t) => (
            <a
              key={t.href}
              href={t.href}
              onClick={() => setBuka(false)}
              className="flex min-h-12 items-center border-b border-garis font-display text-display-m"
            >
              {t.label}
            </a>
          ))}
          <Link
            to="/admin/masuk"
            className="flex min-h-12 items-center font-display text-display-m text-ampas"
          >
            Kasir
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
