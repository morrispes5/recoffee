import { BijiKopi } from '../brand/icons';
import { Logo } from '../brand/Logo';
import { kontainerClass } from './CustomerTopBar';

/**
 * Penutup halaman pelanggan. Padding bawah besar di HP supaya tidak tertutup bar keranjang
 * yang menempel; di desktop bar itu tidak ada, jadi cukup lega saja.
 */
export function CustomerFooter() {
  return (
    <footer className="mt-20 border-t border-garis text-body-s text-ampas">
      <div
        className={`${kontainerClass} flex flex-col gap-3 pt-8 pb-32 sm:flex-row sm:items-center sm:justify-between lg:pb-10`}
      >
        <Logo size="sm" />
        <p className="flex items-center gap-2">
          <BijiKopi size={14} filled className="text-blirik" />
          Ngopi santai, pesan dari meja.
        </p>
      </div>
    </footer>
  );
}
