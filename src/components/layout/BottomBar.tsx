import { m } from 'motion/react';
import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

/**
 * Area menempel di bawah layar pelanggan (bar keranjang). Hanya tampil di bawah lg; di desktop
 * keranjang sudah ada di kolom kanan. Meluncur naik dengan pegas dan turun lagi saat dilepas
 * dari `AnimatePresence`.
 */
export function BottomBar({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 lg:hidden">
      <m.div
        initial={{ y: '120%' }}
        animate={{ y: 0 }}
        exit={{ y: '120%' }}
        transition={{ type: 'spring', stiffness: 380, damping: 34 }}
        className={cn(
          'pointer-events-auto mx-auto w-full max-w-lg px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))]',
          className,
        )}
      >
        {children}
      </m.div>
    </div>
  );
}
