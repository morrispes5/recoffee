import { Minus, Plus } from '@phosphor-icons/react';
import { m } from 'motion/react';
import { IkonKategori } from '../../components/brand/icons';
import { cn } from '../../lib/cn';
import { formatRupiah } from '../../lib/format';
import type { Menu } from '../../types/domain';
import { MAX_QTY } from '../cart/cartReducer';

export interface MenuRowProps {
  menu: Menu;
  qty: number;
  onTambah: () => void;
  onKurang: () => void;
  /** true saat bill sudah diminta: tombol tambah dan kurang dinonaktifkan. */
  terkunci?: boolean;
}

const tombolBulat =
  'inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-[background-color,color,transform] duration-150 active:scale-90 disabled:cursor-not-allowed disabled:active:scale-100';

/** Kartu satu menu: ubin ilustrasi, nama, deskripsi, harga, dan tombol tambah / jumlah (PRD 15.5). */
export function MenuRow({ menu, qty, onTambah, onKurang, terkunci = false }: MenuRowProps) {
  const habis = !menu.tersedia;
  const labelTambah =
    qty > 0 ? `Tambah ${menu.nama}, sekarang ${qty} di pesanan` : `Tambah ${menu.nama}`;
  return (
    <m.li
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -24px 0px' }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <div
        className={cn(
          'group flex h-full gap-4 rounded-kartu border bg-putih p-4 transition-[transform,box-shadow,border-color] duration-300 ease-premium motion-safe:hover:-translate-y-0.5 hover:shadow-lembut',
          qty > 0 ? 'border-blirik/60' : 'border-garis',
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            'flex size-[72px] shrink-0 items-center justify-center self-start rounded-ui bg-tegel text-blirik transition-transform duration-300 ease-premium sm:size-20',
            habis ? 'opacity-50 grayscale' : 'motion-safe:group-hover:-rotate-6',
          )}
        >
          <IkonKategori kategori={menu.kategori} size={38} strokeWidth={1.25} />
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <h3
            className={cn(
              'font-display text-[1.1875rem] leading-snug tracking-tight',
              habis && 'text-ampas',
            )}
          >
            {menu.nama}
          </h3>
          {menu.deskripsi ? (
            <p className="mt-1 line-clamp-2 text-body-s text-ampas">{menu.deskripsi}</p>
          ) : null}

          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-3">
            <span
              className={cn(
                'font-semibold whitespace-nowrap tabular-nums',
                habis && 'font-normal text-ampas line-through',
              )}
            >
              {habis ? <span className="sr-only">Harga </span> : null}
              {formatRupiah(menu.harga)}
            </span>

            {habis ? (
              <span className="rounded-full border border-garis px-3 py-1 text-body-s font-medium text-ampas">
                Habis
              </span>
            ) : qty === 0 ? (
              <button
                type="button"
                aria-label={labelTambah}
                onClick={onTambah}
                disabled={terkunci}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-tubruk px-4 text-body-s font-semibold transition-[background-color,color,transform] duration-150 hover:bg-tubruk hover:text-susu active:scale-95 disabled:cursor-not-allowed disabled:border-garis disabled:text-ampas disabled:hover:bg-transparent disabled:hover:text-ampas disabled:active:scale-100"
              >
                <Plus size={16} weight="bold" aria-hidden="true" />
                Tambah
              </button>
            ) : (
              <m.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 520, damping: 26 }}
                className="flex items-center rounded-full bg-tubruk text-susu"
              >
                <button
                  type="button"
                  aria-label={`Kurangi ${menu.nama}`}
                  onClick={onKurang}
                  disabled={terkunci}
                  className={cn(tombolBulat, 'hover:bg-sangrai disabled:text-susu/40')}
                >
                  <Minus size={16} weight="bold" aria-hidden="true" />
                </button>
                <span
                  key={qty}
                  aria-live="polite"
                  className="min-w-6 animate-pop text-center font-semibold tabular-nums"
                >
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label={labelTambah}
                  onClick={onTambah}
                  disabled={terkunci || qty >= MAX_QTY}
                  className={cn(tombolBulat, 'hover:bg-sangrai disabled:text-susu/40')}
                >
                  <Plus size={16} weight="bold" aria-hidden="true" />
                </button>
              </m.div>
            )}
          </div>
        </div>
      </div>
    </m.li>
  );
}
