import type { ReactNode } from 'react';
import { CartIsi, CartTotalAksi } from './CartIsi';
import { useCart } from './useCart';

/**
 * Kolom kanan desktop (lg+): "Pesanan kamu" menempel di sisi saat menu digulir.
 * Isi dan aksi sama dengan sheet di HP.
 */
export function CartAside({
  nomorMeja,
  habisIds,
  aksi,
}: {
  nomorMeja: number;
  habisIds: ReadonlySet<string>;
  aksi: ReactNode;
}) {
  const { jumlahItem } = useCart();
  return (
    <aside
      aria-labelledby="judul-pesanan"
      className="hidden lg:sticky lg:top-24 lg:flex lg:max-h-[calc(100dvh-7.5rem)] lg:flex-col lg:self-start lg:overflow-hidden lg:rounded-kartu lg:border lg:border-garis lg:bg-putih lg:shadow-lembut"
    >
      <header className="flex items-end justify-between gap-3 border-b border-dashed border-batas/60 px-6 pt-6 pb-4">
        <div>
          <p className="label-kecil text-ampas">Meja {nomorMeja}</p>
          <h2 id="judul-pesanan" className="font-display text-display-m tracking-tight">
            Pesanan kamu
          </h2>
        </div>
        {jumlahItem > 0 ? (
          <span
            key={jumlahItem}
            className="animate-pop rounded-full bg-tubruk px-2.5 py-0.5 text-body-s font-semibold text-susu tabular-nums"
          >
            {jumlahItem} item
          </span>
        ) : null}
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto px-6 py-3">
        <CartIsi habisIds={habisIds} />
      </div>
      <footer className="border-t border-garis bg-tegel/60 px-6 pt-4 pb-6">
        <CartTotalAksi aksi={aksi} />
      </footer>
    </aside>
  );
}
