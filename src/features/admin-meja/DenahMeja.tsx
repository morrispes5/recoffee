import { useEffect, useState } from 'react';
import { KursiPlastik } from '../../components/brand/icons';
import { Button, InlineMessage, Skeleton } from '../../components/ui';
import { toUserMessage } from '../../lib/errors';
import { DenahKafe } from './denah/DenahKafe';
import { useDenah } from './hooks';

/** Jam berjalan untuk teks "lama duduk"; cukup diperbarui tiap 30 detik. */
function useSekarang(intervalMs = 30_000): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

/** Denah kafe 28 meja + keterangan (FR-12, FR-21). Data diambil sendiri lewat useDenah(). */
export function DenahMeja() {
  const denahQ = useDenah();
  const now = useSekarang();

  if (denahQ.isPending) return <Skeleton lines={6} label="Memuat denah" className="max-w-xl" />;

  if (denahQ.isError) {
    return (
      <InlineMessage
        tone="error"
        action={
          <Button variant="ghost" className="-my-2" onClick={() => void denahQ.refetch()}>
            Coba lagi
          </Button>
        }
      >
        {toUserMessage(denahQ.error)}
      </InlineMessage>
    );
  }

  const meja = denahQ.data;
  const terisi = meja.filter((m) => m.status !== 'kosong').length;

  return (
    <div className="flex flex-col gap-6">
      {terisi === 0 ? (
        <p className="flex items-center gap-3 rounded-ui bg-tegel px-4 py-3 text-body-s text-ampas">
          <KursiPlastik size={24} />
          Semua meja kosong. Pesanan pertama akan membuka meja otomatis.
        </p>
      ) : null}
      <DenahKafe meja={meja} now={now} />
    </div>
  );
}
