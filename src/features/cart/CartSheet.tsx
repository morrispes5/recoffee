import type { ReactNode } from 'react';
import { Sheet } from '../../components/ui';
import { CartIsi, CartTotalAksi } from './CartIsi';

export interface CartSheetProps {
  open: boolean;
  onClose: () => void;
  /** menuId yang ternyata sudah habis, ditandai di daftar. */
  habisIds: ReadonlySet<string>;
  /** Area aksi (tombol kirim / masuk Google / pesan error). */
  aksi: ReactNode;
}

/** Sheet keranjang untuk HP: isi sama dengan kolom "Pesanan kamu" di desktop (PRD 16.3). */
export function CartSheet({ open, onClose, habisIds, aksi }: CartSheetProps) {
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Pesanan kamu"
      footer={<CartTotalAksi aksi={aksi} />}
    >
      <CartIsi habisIds={habisIds} />
    </Sheet>
  );
}
