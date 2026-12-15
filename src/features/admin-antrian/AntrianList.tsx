import { AnimatePresence, m } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { CangkirTubruk } from '../../components/brand/icons';
import { Button, InlineMessage, Skeleton } from '../../components/ui';
import { cn } from '../../lib/cn';
import { toUserMessage } from '../../lib/errors';
import { notify } from '../../lib/notify';
import { formatJam } from '../../lib/format';
import { lamaSejak } from '../../lib/waktu';
import { StatusPesananBadge } from '../tagihan/StatusPesananBadge';
import { LANGKAH_BERIKUTNYA, type StatusAntrian } from './api';
import { useAntrian, useUbahStatusPesanan } from './hooks';

type Filter = 'semua' | StatusAntrian;

const FILTER: { value: Filter; label: string }[] = [
  { value: 'semua', label: 'Semua' },
  { value: 'baru', label: 'Baru' },
  { value: 'diproses', label: 'Diproses' },
];

/** Jam berjalan untuk teks "menunggu X menit"; diperbarui tiap 30 detik. */
function useSekarang(intervalMs = 30_000): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

/** Antrian pesanan untuk barista, urut dari yang terlama (FR-16, FR-17, PRD 16.8). */
export function AntrianList() {
  const antrianQ = useAntrian();
  const ubah = useUbahStatusPesanan();
  const [filter, setFilter] = useState<Filter>('semua');
  const now = useSekarang();

  if (antrianQ.isPending) return <Skeleton lines={6} label="Memuat antrian" />;
  if (antrianQ.isError) {
    return (
      <InlineMessage
        tone="error"
        action={
          <Button variant="ghost" className="-my-2" onClick={() => void antrianQ.refetch()}>
            Coba lagi
          </Button>
        }
      >
        {toUserMessage(antrianQ.error)}
      </InlineMessage>
    );
  }

  const semua = antrianQ.data;
  const jumlah = (f: Filter) =>
    f === 'semua' ? semua.length : semua.filter((r) => r.status === f).length;
  const rows = filter === 'semua' ? semua : semua.filter((r) => r.status === filter);
  const sedangDiubah = ubah.isPending ? ubah.variables.id : null;

  return (
    <div className="flex flex-col gap-6">
      <div role="group" aria-label="Saring status" className="flex flex-wrap gap-2">
        {FILTER.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-pressed={filter === f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              'inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-body-s font-medium transition-colors duration-150',
              filter === f.value
                ? 'border-tubruk bg-tubruk text-susu'
                : 'border-garis bg-putih text-tubruk hover:border-tubruk',
            )}
          >
            {f.label}
            <span className="tabular-nums opacity-80">{jumlah(f.value)}</span>
          </button>
        ))}
      </div>

      {rows.length === 0 ? (
        <div className="flex animate-muncul items-center gap-4 rounded-kartu border border-garis/80 bg-putih px-6 py-10 text-ampas shadow-lembut">
          <CangkirTubruk size={40} aria-hidden="true" />
          <p>
            {semua.length === 0
              ? 'Antrian kosong. Pesanan baru akan muncul di sini.'
              : 'Tidak ada pesanan dengan status ini.'}
          </p>
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence initial={false}>
            {rows.map((r) => {
              const langkah = LANGKAH_BERIKUTNYA[r.status];
              return (
                <m.li
                  key={r.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className={cn(
                    'flex flex-col gap-4 rounded-kartu border bg-putih p-5 shadow-lembut',
                    r.status === 'baru' ? 'border-blirik/60' : 'border-garis/80',
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        to={`/admin/meja/${r.nomor_meja}`}
                        className="font-display text-[1.5rem] leading-tight underline-offset-4 hover:underline"
                      >
                        Meja {r.nomor_meja}
                      </Link>
                      <p className="truncate text-body-s text-ampas">{r.pelanggan_nama}</p>
                    </div>
                    <StatusPesananBadge status={r.status} />
                  </div>

                  <div className="flex flex-col gap-1 border-y border-dashed border-garis py-3">
                    {r.items.map((i) => (
                      <p key={i.nama_menu} className="flex gap-2">
                        <span className="tabular-nums text-ampas">{i.qty} ×</span>
                        <span>{i.nama_menu}</span>
                      </p>
                    ))}
                    {r.catatan ? (
                      <p className="mt-1 text-body-s text-ampas">Catatan: {r.catatan}</p>
                    ) : null}
                  </div>

                  <div className="mt-auto flex flex-col gap-3">
                    <p className="text-body-s text-ampas tabular-nums">
                      Masuk {formatJam(r.created_at)}, menunggu {lamaSejak(r.created_at, now)}
                    </p>
                    <Button
                      variant={r.status === 'baru' ? 'primary' : 'secondary'}
                      fullWidth
                      loading={sedangDiubah === r.id}
                      disabled={sedangDiubah !== null}
                      onClick={() =>
                        ubah.mutate(
                          { id: r.id, dari: r.status, ke: langkah.ke },
                          {
                            onSuccess: () =>
                              notify.success(
                                r.status === 'baru'
                                  ? `Pesanan meja ${r.nomor_meja} sedang diproses`
                                  : `Pesanan meja ${r.nomor_meja} diantar`,
                                r.status === 'baru' ? 'Selamat meracik!' : 'Selamat menikmati.',
                              ),
                            onError: (error) => notify.error('Status pesanan gagal diubah', error),
                          },
                        )
                      }
                    >
                      {langkah.aksi}
                    </Button>
                  </div>
                </m.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
