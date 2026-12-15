import { Outlet } from 'react-router';
import { PageTransition } from './PageTransition';

/**
 * Kerangka halaman pelanggan (rombak premium 15 Des 2026): selebar layar. Setiap halaman
 * mengatur kontainer dan footer sendiri, supaya landing page bisa penuh dan halaman menu
 * bisa dua kolom di desktop tetapi tetap satu kolom di HP.
 */
export function CustomerLayout() {
  return (
    <div className="min-h-dvh bg-kertas text-tubruk">
      <PageTransition>
        <Outlet />
      </PageTransition>
    </div>
  );
}
