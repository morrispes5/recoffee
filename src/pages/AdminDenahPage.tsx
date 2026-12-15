import { Coffee, ListChecks, Money, Receipt } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { InlineMessage, Panel, Skeleton } from '../components/ui';
import { useAntrian } from '../features/admin-antrian/hooks';
import { PerluDitagih } from '../features/admin-dashboard/PerluDitagih';
import { StatCard } from '../features/admin-dashboard/StatCard';
import { Terlaris } from '../features/admin-dashboard/Terlaris';
import { useRingkasanHariIni } from '../features/admin-dashboard/hooks';
import { DenahMeja } from '../features/admin-meja/DenahMeja';
import { useDenah } from '../features/admin-meja/hooks';
import { toUserMessage } from '../lib/errors';
import { TOTAL_MEJA } from '../lib/meja';
import { formatTanggalPanjang } from '../lib/waktu';

/** Jam berjalan untuk teks "menunggu X menit"; cukup diperbarui tiap 30 detik. */
function useSekarang(intervalMs = 30_000): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

function sapaan(jam: number): string {
  if (jam < 11) return 'Selamat pagi, kasir.';
  if (jam < 15) return 'Selamat siang, kasir.';
  if (jam < 18) return 'Selamat sore, kasir.';
  return 'Selamat malam, kasir.';
}

/**
 * `/admin` Dasbor kasir: ringkasan hari ini, denah meja sebagai pusat layar,
 * lalu meja yang perlu ditagih dan menu terlaris (PRD 16.6, diperkaya atas permintaan pemilik proyek).
 */
export default function AdminDenahPage() {
  const now = useSekarang();
  const denahQ = useDenah();
  const antrianQ = useAntrian();
  const ringkasanQ = useRingkasanHariIni();

  const meja = denahQ.data ?? [];
  const terisi = meja.filter((m) => m.status !== 'kosong').length;
  const mintaBill = meja.filter((m) => m.status === 'minta_bill').length;
  const berjalan = meja.reduce((sum, m) => sum + m.total, 0);
  const antrian = antrianQ.data ?? [];
  const baru = antrian.filter((r) => r.status === 'baru').length;
  const ringkasan = ringkasanQ.data;

  const siap = denahQ.isSuccess && antrianQ.isSuccess && ringkasanQ.isSuccess;
  const galat = denahQ.error ?? antrianQ.error ?? ringkasanQ.error;

  return (
    <div className="flex flex-col gap-8">
      <header className="flex animate-muncul flex-col gap-2">
        <p className="text-body-s text-ampas">{formatTanggalPanjang(now)}</p>
        <h1 className="font-display text-display-l">{sapaan(now.getHours())}</h1>
      </header>

      {galat ? <InlineMessage tone="error">{toUserMessage(galat)}</InlineMessage> : null}

      {siap && ringkasan ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Pendapatan hari ini"
            nilai={ringkasan.pendapatan}
            rupiah
            tone="blirik"
            ikon={<Money size={22} aria-hidden="true" />}
            keterangan={`${ringkasan.transaksi} transaksi: QRIS ${ringkasan.perMetode.qris}, kasir ${ringkasan.perMetode.kasir}`}
          />
          <StatCard
            label="Tagihan berjalan"
            nilai={berjalan}
            rupiah
            ikon={<Coffee size={22} aria-hidden="true" />}
            keterangan={`${terisi} dari ${TOTAL_MEJA} meja terisi`}
            delay={60}
          />
          <StatCard
            label="Pesanan menunggu"
            nilai={antrian.length}
            ikon={<ListChecks size={22} aria-hidden="true" />}
            keterangan={`Baru ${baru}, diproses ${antrian.length - baru}`}
            to="/admin/antrian"
            delay={120}
          />
          <StatCard
            label="Minta bill"
            nilai={mintaBill}
            tone="lampu"
            sorot={mintaBill > 0}
            ikon={<Receipt size={22} aria-hidden="true" />}
            keterangan={mintaBill > 0 ? 'Segera konfirmasi pembayaran' : 'Belum ada yang menunggu'}
            delay={180}
          />
        </div>
      ) : !galat ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-busy="true">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="rounded-kartu border border-garis/80 bg-putih p-5 shadow-lembut"
            >
              <Skeleton lines={3} label="Memuat ringkasan" />
            </div>
          ))}
        </div>
      ) : null}

      <Panel judul="Lantai kafe, live" id="judul-denah" delay={120}>
        <DenahMeja />
      </Panel>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Panel judul="Perlu ditagih" id="judul-perlu-ditagih" delay={180}>
          {denahQ.isSuccess ? (
            <PerluDitagih meja={meja} now={now} />
          ) : (
            <Skeleton lines={2} label="Memuat" />
          )}
        </Panel>
        <Panel judul="Terlaris hari ini" id="judul-terlaris" delay={240}>
          {ringkasan ? (
            <Terlaris data={ringkasan.terlaris} />
          ) : (
            <Skeleton lines={4} label="Memuat" />
          )}
        </Panel>
      </div>
    </div>
  );
}
