import { Minus, Plus } from '@phosphor-icons/react';
import { AnimatePresence, m } from 'motion/react';
import type { ReactNode } from 'react';
import { CangkirTubruk, Uap } from '../../components/brand/icons';
import { Button, TextArea } from '../../components/ui';
import { cn } from '../../lib/cn';
import { formatRupiah } from '../../lib/format';
import { MAX_CATATAN, MAX_QTY } from './cartReducer';
import { useCart } from './useCart';

/** Tombol bulat 44px untuk - dan + di dalam pil jumlah. */
function TombolJumlah({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className="inline-flex size-11 items-center justify-center rounded-full text-tubruk transition-[background-color,transform] duration-150 hover:bg-putih active:scale-90 disabled:cursor-not-allowed disabled:text-batas disabled:hover:bg-transparent disabled:active:scale-100"
    >
      {children}
    </button>
  );
}

/** Keadaan keranjang kosong: cangkir kecil dengan uap, dipakai di sheet dan kolom kanan. */
function KeranjangKosong() {
  return (
    <div className="flex flex-col items-center gap-3 py-8 text-center">
      <span aria-hidden="true" className="flex flex-col items-center text-ampas">
        <Uap size={22} strokeWidth={1.25} className="-mb-1.5 animate-uap-loop" />
        <CangkirTubruk size={52} strokeWidth={1.25} />
      </span>
      <p className="max-w-[26ch] text-ampas">Belum ada pesanan. Pilih menu untuk mulai.</p>
    </div>
  );
}

/**
 * Isi keranjang: daftar item (- qty +), catatan, kosongkan. Dipakai bersama oleh sheet di HP
 * dan kolom "Pesanan kamu" di desktop, jadi perilakunya selalu sama.
 */
export function CartIsi({ habisIds }: { habisIds: ReadonlySet<string> }) {
  const { state, dispatch } = useCart();

  if (state.items.length === 0) return <KeranjangKosong />;

  return (
    <>
      <ul className="flex flex-col divide-y divide-dashed divide-garis">
        <AnimatePresence initial={false}>
          {state.items.map((item) => {
            const habis = habisIds.has(item.menuId);
            return (
              <m.li
                key={item.menuId}
                layout
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="flex items-center justify-between gap-3 py-3.5"
              >
                <div className="min-w-0">
                  <p className={cn('font-semibold', habis && 'text-ampas')}>{item.nama}</p>
                  <p className="text-body-s text-ampas tabular-nums">
                    {habis ? (
                      <span className="font-medium text-kaleng">Habis, hapus dulu</span>
                    ) : (
                      formatRupiah(item.hargaTampil * item.qty)
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => dispatch({ type: 'hapus', menuId: item.menuId })}
                    className="-ml-1 min-h-8 rounded-ui px-1 text-body-s text-ampas underline underline-offset-2 hover:text-kaleng"
                  >
                    Hapus
                  </button>
                </div>
                <div className="flex shrink-0 items-center gap-0.5 rounded-full bg-tegel p-0.5">
                  <TombolJumlah
                    label={`Kurangi ${item.nama}`}
                    onClick={() => dispatch({ type: 'kurangi', menuId: item.menuId })}
                  >
                    <Minus size={18} aria-hidden="true" />
                  </TombolJumlah>
                  <m.span
                    key={item.qty}
                    initial={{ scale: 1.5 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                    className="w-7 text-center font-semibold tabular-nums"
                    aria-label={`Jumlah ${item.nama}`}
                  >
                    {item.qty}
                  </m.span>
                  <TombolJumlah
                    label={`Tambah ${item.nama}`}
                    disabled={item.qty >= MAX_QTY || habis}
                    onClick={() =>
                      dispatch({
                        type: 'tambah',
                        item: {
                          menuId: item.menuId,
                          nama: item.nama,
                          hargaTampil: item.hargaTampil,
                        },
                      })
                    }
                  >
                    <Plus size={18} aria-hidden="true" />
                  </TombolJumlah>
                </div>
              </m.li>
            );
          })}
        </AnimatePresence>
      </ul>
      <div className="mt-4">
        <TextArea
          label="Catatan (opsional)"
          value={state.catatan}
          onChange={(e) => dispatch({ type: 'setCatatan', catatan: e.target.value })}
          maxLength={MAX_CATATAN}
          rows={2}
          placeholder="Contoh: less sugar, es dipisah"
        />
      </div>
      <Button
        variant="ghost"
        className="mt-2 -ml-3 text-ampas"
        onClick={() => dispatch({ type: 'kosongkan' })}
      >
        Kosongkan pesanan
      </Button>
    </>
  );
}

/** Baris total + area aksi (kirim / masuk Google / info), selalu terlihat di dasar keranjang. */
export function CartTotalAksi({ aksi }: { aksi: ReactNode }) {
  const { total } = useCart();
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between border-t border-dashed border-batas/60 pt-4">
        <span className="text-ampas">Total</span>
        <span className="font-display text-display-m tabular-nums">{formatRupiah(total)}</span>
      </div>
      {aksi}
    </div>
  );
}
