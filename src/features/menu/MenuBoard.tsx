import { m } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { IkonKategori } from '../../components/brand/icons';
import { Button, InlineMessage } from '../../components/ui';
import { cn } from '../../lib/cn';
import { toUserMessage } from '../../lib/errors';
import { LABEL_KATEGORI } from '../../types/domain';
import { useCart } from '../cart/useCart';
import { URUTAN_KATEGORI } from './api';
import { useMenu } from './hooks';
import { MenuRow } from './MenuRow';

/** Papan menu per kategori (FR-02, FR-03, PRD 15.5): tab menempel, bagian per kategori, kartu menu. */
export function MenuBoard({ terkunci = false }: { terkunci?: boolean }) {
  const menuQ = useMenu();
  const { dispatch, qtyOf } = useCart();
  const [aktif, setAktif] = useState<string | null>(null);

  const kelompok = useMemo(
    () =>
      URUTAN_KATEGORI.map((kategori) => ({
        kategori,
        daftar: (menuQ.data ?? []).filter((m) => m.kategori === kategori),
      })).filter((k) => k.daftar.length > 0),
    [menuQ.data],
  );

  // Scroll-spy: tab kategori mengikuti bagian yang sedang dibaca.
  useEffect(() => {
    const elemen = kelompok
      .map((k) => document.getElementById(`kategori-${k.kategori}`))
      .filter((el): el is HTMLElement => el !== null);
    if (elemen.length === 0) return;
    const pengamat = new IntersectionObserver(
      (entri) => {
        for (const e of entri) {
          if (e.isIntersecting) setAktif(e.target.id.replace('kategori-', ''));
        }
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    for (const el of elemen) pengamat.observe(el);
    return () => pengamat.disconnect();
  }, [kelompok]);

  // Tab aktif selalu terlihat di barisnya.
  useEffect(() => {
    if (!aktif) return;
    document
      .getElementById(`chip-${aktif}`)
      ?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }, [aktif]);

  if (menuQ.isPending) {
    return (
      <div
        role="status"
        aria-label="Memuat menu"
        aria-busy="true"
        className="mt-10 grid gap-3 sm:grid-cols-2"
      >
        {Array.from({ length: 6 }, (_, i) => (
          <div
            key={i}
            aria-hidden="true"
            className="flex h-32 gap-4 rounded-kartu border border-garis bg-putih p-4 motion-safe:animate-pulse"
          >
            <span className="size-[72px] shrink-0 rounded-ui bg-tegel" />
            <span className="flex flex-1 flex-col gap-2.5 pt-1">
              <span className="h-4 w-3/5 rounded-ui bg-tegel" />
              <span className="h-3 w-4/5 rounded-ui bg-tegel" />
              <span className="h-3 w-2/5 rounded-ui bg-tegel" />
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (menuQ.isError) {
    return (
      <InlineMessage
        tone="error"
        className="mt-10"
        action={
          <Button variant="ghost" onClick={() => void menuQ.refetch()} className="-my-2">
            Coba lagi
          </Button>
        }
      >
        Menu belum termuat. {toUserMessage(menuQ.error)}
      </InlineMessage>
    );
  }

  return (
    <>
      {/* Lompat ke kategori; menempel di bawah header, pil aktif bergeser mengikuti scroll. */}
      <nav
        aria-label="Kategori menu"
        className="sticky top-16 z-10 mt-8 -mx-5 border-b border-garis bg-kertas px-5 py-2.5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
      >
        <ul className="-mx-1 flex gap-2 overflow-x-auto px-1 py-0.5 [scrollbar-width:none]">
          {kelompok.map(({ kategori }) => {
            const dipilih = aktif === kategori;
            return (
              <li key={kategori} className="shrink-0">
                <a
                  id={`chip-${kategori}`}
                  href={`#kategori-${kategori}`}
                  aria-current={dipilih ? 'true' : undefined}
                  className={cn(
                    'relative inline-flex min-h-11 items-center rounded-full border px-4 text-body-s font-semibold transition-colors duration-200',
                    dipilih
                      ? 'border-tubruk text-susu'
                      : 'border-garis bg-putih text-tubruk hover:border-tubruk',
                  )}
                >
                  {dipilih ? (
                    <m.span
                      layoutId="chip-kategori"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-tubruk"
                      transition={{ type: 'spring', stiffness: 500, damping: 36 }}
                    />
                  ) : null}
                  <span className="relative flex items-center gap-2">
                    <IkonKategori
                      kategori={kategori}
                      size={20}
                      className={dipilih ? 'text-krema' : 'text-blirik'}
                    />
                    {LABEL_KATEGORI[kategori]}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-10 flex flex-col gap-14">
        {kelompok.map(({ kategori, daftar }, urutan) => {
          const judulId = `judul-kategori-${kategori}`;
          return (
            <section
              key={kategori}
              id={`kategori-${kategori}`}
              aria-labelledby={judulId}
              className="animate-muncul scroll-mt-40"
              style={{ animationDelay: `${120 + urutan * 90}ms` }}
            >
              <h2 id={judulId} className="flex items-end gap-4 border-b border-tubruk pb-3">
                <span
                  aria-hidden="true"
                  className="font-display text-body-l text-krema italic tabular-nums"
                >
                  {String(urutan + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 font-display text-display-l tracking-tight">
                  {LABEL_KATEGORI[kategori]}
                </span>
                <span className="mb-1 text-body-s text-ampas tabular-nums">
                  {daftar.length} menu
                </span>
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {daftar.map((menu) => (
                  <MenuRow
                    key={menu.id}
                    menu={menu}
                    qty={qtyOf(menu.id)}
                    terkunci={terkunci}
                    onTambah={() =>
                      dispatch({
                        type: 'tambah',
                        item: { menuId: menu.id, nama: menu.nama, hargaTampil: menu.harga },
                      })
                    }
                    onKurang={() => dispatch({ type: 'kurangi', menuId: menu.id })}
                  />
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
