import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { Logo } from '../brand/Logo';

/** Kelas kontainer halaman pelanggan: selebar situs, rata tengah, gutter responsif. */
export const kontainerClass = 'mx-auto w-full max-w-situs px-5 sm:px-8 lg:px-12';

/**
 * Bar atas halaman pelanggan, menempel saat digulir. Logo, pill nomor meja (bila ada), lalu
 * isi kanan yang diatur halaman. Konsisten di halaman menu, tagihan, dan halaman kosong.
 */
export function CustomerTopBar({
  children,
  nomorMeja,
}: {
  children?: ReactNode;
  nomorMeja?: number;
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-garis bg-kertas">
      <div className="mx-auto flex h-16 w-full max-w-situs items-center justify-between gap-2 px-4 sm:gap-3 sm:px-8 lg:px-12">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <Link to="/" className="-ml-1 shrink-0 rounded-ui px-1 py-2">
            <Logo size="sm" />
          </Link>
          {nomorMeja !== undefined ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-garis bg-putih px-2.5 py-1 text-body-s font-semibold whitespace-nowrap tabular-nums">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-blirik" />
              Meja {nomorMeja}
            </span>
          ) : null}
        </div>
        {children ? (
          <nav aria-label="Navigasi pelanggan" className="-mr-2 flex shrink-0 items-center gap-0.5">
            {children}
          </nav>
        ) : null}
      </div>
    </header>
  );
}
