import { CaretRight } from '@phosphor-icons/react';
import { AnimatePresence, m } from 'motion/react';
import { BottomBar } from '../../components/layout/BottomBar';
import { formatRupiah } from '../../lib/format';
import { useCart } from './useCart';

/** Bar keranjang espresso menempel di bawah (HP/tablet), meluncur masuk bila tidak kosong (PRD 16.3). */
export function CartBar({ onBuka }: { onBuka: () => void }) {
  const { jumlahItem, total } = useCart();
  return (
    <AnimatePresence>
      {jumlahItem > 0 ? (
        <BottomBar key="bar-keranjang">
          <m.button
            type="button"
            onClick={onBuka}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="flex min-h-14 w-full items-center gap-3 rounded-full bg-tubruk py-2 pr-4 pl-2.5 text-left text-susu shadow-angkat hover:bg-sangrai"
          >
            <span
              key={jumlahItem}
              className="flex size-10 shrink-0 animate-pop items-center justify-center rounded-full bg-krema text-body font-semibold text-tubruk tabular-nums"
            >
              {jumlahItem}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block leading-tight font-semibold">Lihat pesanan</span>
              <span className="block text-body-s text-susu/75 tabular-nums" aria-live="polite">
                {jumlahItem} item, {formatRupiah(total)}
              </span>
            </span>
            <CaretRight size={20} aria-hidden="true" />
          </m.button>
        </BottomBar>
      ) : null}
    </AnimatePresence>
  );
}
