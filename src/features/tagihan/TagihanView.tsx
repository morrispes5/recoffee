import { CheckCircle, Clock, Coffee, Receipt } from '@phosphor-icons/react';
import type { ReactNode } from 'react';
import { Logo } from '../../components/brand/Logo';
import { cn } from '../../lib/cn';
import { formatJam, formatRupiah } from '../../lib/format';
import type { StatusPesanan, Tagihan } from '../../types/domain';

/** Status pesanan untuk pelanggan: ikon + teks yang jelas, bukan hanya warna (NFR-06). */
const STATUS: Record<StatusPesanan, { teks: string; ikon: ReactNode; kelas: string }> = {
  baru: {
    teks: 'Baru diterima',
    ikon: <Clock size={16} aria-hidden="true" />,
    kelas: 'border border-batas/70 text-ampas',
  },
  diproses: {
    teks: 'Sedang diracik',
    ikon: <Coffee size={16} aria-hidden="true" />,
    kelas: 'bg-lampu text-tubruk',
  },
  diantar: {
    teks: 'Sudah diantar',
    ikon: <CheckCircle size={16} weight="fill" aria-hidden="true" />,
    kelas: 'bg-blirik text-putih',
  },
};

function StatusPesananChip({ status }: { status: StatusPesanan }) {
  const { teks, ikon, kelas } = STATUS[status];
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-body-s font-medium whitespace-nowrap',
        kelas,
      )}
    >
      {ikon}
      {teks}
    </span>
  );
}

/** Tepi struk bergerigi di bawah kertas, digambar tangan sebagai pola SVG. */
function TepiStruk() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      height="12"
      width="100%"
      className="-mt-px block text-putih drop-shadow-lembut"
    >
      <defs>
        <pattern id="gerigi-struk" width="20" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 0h20L10 12z" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="12" fill="url(#gerigi-struk)" />
    </svg>
  );
}

/** Daftar pesanan dalam satu sesi meja, berbentuk struk kertas (FR-07). Nomor HP tidak pernah tampil (NFR-11). */
export function TagihanView({ tagihan }: { tagihan: Tagihan }) {
  return (
    <section aria-labelledby="judul-struk" className="min-w-0">
      <div className="rounded-t-kartu border border-b-0 border-garis bg-putih px-5 pt-7 shadow-lembut sm:px-9 sm:pt-9">
        <header className="flex items-start justify-between gap-4">
          <div>
            <h2 id="judul-struk" className="label-kecil text-ampas">
              Rincian pesanan
            </h2>
            <p className="mt-1 text-body-s text-ampas">Dibuka {formatJam(tagihan.dibuka_at)}</p>
          </div>
          <Logo size="sm" />
        </header>

        <ol className="mt-6 flex flex-col divide-y divide-dashed divide-batas/60 border-t border-dashed border-batas/60">
          {tagihan.pesanan.map((p, i) => (
            <li key={p.id} className="py-6">
              <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                <div>
                  <p className="font-display text-[1.375rem] leading-tight tracking-tight">
                    Pesanan {i + 1}
                  </p>
                  <p className="text-body-s text-ampas">
                    {formatJam(p.created_at)} oleh {p.dipesan_oleh}
                    {p.milik_saya ? ' (kamu)' : ''}
                  </p>
                </div>
                <StatusPesananChip status={p.status} />
              </div>
              <ul className="mt-4 flex flex-col gap-1.5">
                {p.items.map((item) => (
                  <li key={item.nama_menu} className="flex items-baseline gap-2">
                    <span className="tabular-nums">{item.qty}</span>
                    <span aria-hidden="true">×</span>
                    <span className="min-w-0">{item.nama_menu}</span>
                    <span
                      aria-hidden="true"
                      className="min-w-4 flex-1 translate-y-[-0.25em] border-b border-dotted border-batas"
                    />
                    <span className="whitespace-nowrap tabular-nums">
                      {formatRupiah(item.qty * item.harga_satuan)}
                    </span>
                  </li>
                ))}
              </ul>
              {p.catatan ? (
                <p className="mt-3 text-body-s text-ampas italic">Catatan: {p.catatan}</p>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
      <TepiStruk />
    </section>
  );
}

/** Kartu ringkasan: jumlah pesanan, item, total besar. `children` = status dan aksi bayar. */
export function RingkasanTagihan({
  tagihan,
  nomor,
  children,
}: {
  tagihan: Tagihan;
  nomor: number;
  children?: ReactNode;
}) {
  const jumlahItem = tagihan.pesanan.reduce(
    (jumlah, p) => jumlah + p.items.reduce((n, item) => n + item.qty, 0),
    0,
  );
  return (
    <section
      aria-labelledby="judul-ringkasan"
      className="rounded-kartu border border-garis bg-putih p-6 shadow-lembut sm:p-7"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="judul-ringkasan" className="label-kecil text-ampas">
          Ringkasan meja {nomor}
        </h2>
        <Receipt size={22} className="text-krema" aria-hidden="true" />
      </div>
      <dl className="mt-5 flex flex-col gap-1.5 text-body-s">
        <div className="flex justify-between gap-3">
          <dt className="text-ampas">Pesanan</dt>
          <dd className="tabular-nums">{tagihan.pesanan.length}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-ampas">Item</dt>
          <dd className="tabular-nums">{jumlahItem}</dd>
        </div>
      </dl>
      <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-dashed border-batas/60 pt-4">
        <span className="text-body-l font-semibold">Total</span>
        <span className="font-display text-display-l tabular-nums">
          {formatRupiah(tagihan.total)}
        </span>
      </div>
      {children ? <div className="mt-6 flex flex-col gap-4">{children}</div> : null}
    </section>
  );
}
