import { BookOpenText, ListChecks, SignOut, SquaresFour } from '@phosphor-icons/react';
import { m } from 'motion/react';
import type { ReactNode } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router';
import { useAntrian } from '../../features/admin-antrian/hooks';
import { useAuth } from '../../features/auth/useAuth';
import { cn } from '../../lib/cn';
import { notify } from '../../lib/notify';
import { Logo } from '../brand/Logo';
import { PageTransition } from './PageTransition';

const NAV: { to: string; label: string; ikon: ReactNode; aktif: (p: string) => boolean }[] = [
  // Detail meja dibuka dari denah, jadi tab Dasbor tetap aktif di sana.
  {
    to: '/admin',
    label: 'Dasbor',
    ikon: <SquaresFour size={20} aria-hidden="true" />,
    aktif: (p) => p === '/admin' || p.startsWith('/admin/meja'),
  },
  {
    to: '/admin/antrian',
    label: 'Antrian',
    ikon: <ListChecks size={20} aria-hidden="true" />,
    aktif: (p) => p.startsWith('/admin/antrian'),
  },
  {
    to: '/admin/menu',
    label: 'Menu',
    ikon: <BookOpenText size={20} aria-hidden="true" />,
    aktif: (p) => p.startsWith('/admin/menu'),
  },
];

/**
 * Kerangka konsol kasir. Lg ke atas: sidebar espresso di kiri (menempel).
 * Di bawah lg: bilah atas dengan navigasi mendatar.
 */
export function AdminLayout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const antrian = useAntrian().data ?? [];
  const pesananBaru = antrian.filter((r) => r.status === 'baru').length;

  async function keluar() {
    try {
      await signOut();
      void navigate('/admin/masuk', { replace: true });
      notify.info('Kamu sudah keluar', 'Sampai ketemu lagi!');
    } catch (e) {
      notify.error('Gagal keluar', e);
    }
  }

  const path = pathname.replace(/\/$/, '') || '/';

  return (
    <div className="latar-kopi min-h-dvh bg-kertas text-tubruk [--opasitas-pola:0.6] lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <header className="sticky top-0 z-20 bg-tubruk text-susu lg:sticky lg:top-0 lg:h-dvh lg:self-start">
        <div className="mx-auto flex w-full max-w-admin flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3 sm:px-8 lg:h-full lg:max-w-none lg:flex-col lg:items-stretch lg:justify-start lg:gap-8 lg:overflow-y-auto lg:px-5 lg:py-8">
          <Link
            to="/admin"
            className="rounded-ui focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-krema"
          >
            <Logo size="sm" tone="terang" />
          </Link>

          <nav
            aria-label="Menu admin"
            className="order-3 -mx-1 flex w-full gap-1 overflow-x-auto lg:order-none lg:mx-0 lg:flex-col lg:overflow-visible"
          >
            {NAV.map((item) => {
              const aktif = item.aktif(path);
              const badge = item.to === '/admin/antrian' && pesananBaru > 0 ? pesananBaru : null;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={aktif ? 'page' : undefined}
                  className={cn(
                    'relative inline-flex min-h-11 shrink-0 items-center rounded-ui px-3 text-body-s font-semibold transition-colors duration-200',
                    aktif ? 'text-tubruk' : 'text-susu/75 hover:bg-putih/10 hover:text-putih',
                  )}
                >
                  {aktif ? (
                    <m.span
                      layoutId="nav-admin"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-ui bg-susu"
                      transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                    />
                  ) : null}
                  <span className="relative inline-flex items-center gap-2.5">
                    {item.ikon}
                    {item.label}
                    {badge ? (
                      <span
                        key={badge}
                        className="grid min-w-5 animate-pop place-items-center rounded-full bg-lampu px-1.5 text-[0.75rem] leading-5 text-tubruk tabular-nums"
                      >
                        <span className="sr-only">, </span>
                        {badge}
                        <span className="sr-only"> pesanan baru</span>
                      </span>
                    ) : null}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0 lg:mt-auto lg:flex-col lg:items-stretch lg:gap-4 lg:border-t lg:border-susu/15 lg:pt-6">
            <span className="hidden items-center gap-2 text-body-s text-susu/80 lg:flex">
              <span className="relative flex size-2.5" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-blirik" />
                <span className="relative inline-flex size-2.5 rounded-full bg-krema" />
              </span>
              Live
            </span>
            {user ? (
              <>
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-krema font-semibold text-tubruk uppercase"
                    title={user.email}
                    aria-hidden="true"
                  >
                    {user.email.charAt(0)}
                  </span>
                  <span className="hidden min-w-0 truncate text-body-s text-susu/80 lg:block">
                    {user.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => void keluar()}
                  className="inline-flex min-h-11 items-center gap-2 rounded-ui px-3 font-medium text-susu hover:bg-putih/10 lg:w-full lg:justify-start"
                >
                  <SignOut size={18} aria-hidden="true" />
                  Keluar
                </button>
              </>
            ) : null}
          </div>
        </div>
      </header>

      <main className="min-w-0 px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
        <div className="mx-auto w-full max-w-admin">
          <PageTransition>
            <Outlet />
          </PageTransition>
        </div>
      </main>
    </div>
  );
}
