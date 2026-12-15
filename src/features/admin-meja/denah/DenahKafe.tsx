import { Armchair, SquaresFour } from '@phosphor-icons/react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { Badge } from '../../../components/ui';
import { cn } from '../../../lib/cn';
import { formatRupiah } from '../../../lib/format';
import { TOTAL_MEJA } from '../../../lib/meja';
import { lamaSejak } from '../../../lib/waktu';
import type { StatusMejaRow } from '../../../types/domain';
import { LABEL_METODE, keteranganMeja } from '../label';
import { MejaIso } from './MejaIso';
import { DefsRuangan, Ruangan } from './Ruangan';
import { Tanaman } from './Tanaman';
import { S, VB_H, VB_W, titik } from './proyeksi';
import { TATA_MEJA, TATA_TANAMAN, type TataMeja, type TataTanaman } from './tataLetak';

type Tampilan = 'denah' | 'daftar';

const GAYA = `
@keyframes kafe-denyut{0%{transform:scale(.72);opacity:.9}100%{transform:scale(1.5);opacity:0}}
.kafe-denyut{transform-box:fill-box;transform-origin:center;animation:kafe-denyut 2s ease-out infinite}
@keyframes kafe-goyang{0%,60%,100%{transform:rotate(0)}10%,30%{transform:rotate(-16deg)}20%,40%{transform:rotate(16deg)}50%{transform:rotate(-6deg)}}
.kafe-goyang{transform-box:fill-box;transform-origin:50% 0;animation:kafe-goyang 1.8s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.kafe-denyut,.kafe-goyang{animation:none}}
`;

type Barang =
  | { kunci: string; jenis: 'meja'; kedalaman: number; tata: TataMeja }
  | { kunci: string; jenis: 'tanaman'; kedalaman: number; tata: TataTanaman };

/** Urutan gambar belakang ke depan (u + v makin besar = makin dekat penonton). */
const URUTAN: readonly Barang[] = [
  ...TATA_MEJA.map<Barang>((tata) => ({
    kunci: `m${tata.nomor}`,
    jenis: 'meja',
    kedalaman: tata.u + tata.v,
    tata,
  })),
  ...TATA_TANAMAN.map<Barang>((tata, i) => ({
    kunci: `t${i}`,
    jenis: 'tanaman',
    kedalaman: tata.u + tata.v + 0.01,
    tata,
  })),
].sort((x, y) => x.kedalaman - y.kedalaman);

function barisKosong(nomor: number): StatusMejaRow {
  return {
    nomor,
    kapasitas: 4,
    sesi_id: null,
    status: 'kosong',
    metode_bayar: null,
    dibuka_at: null,
    minta_bill_at: null,
    total: 0,
    pesanan_belum_diantar: 0,
  };
}

function bukanKosong(m: StatusMejaRow) {
  return m.status !== 'kosong';
}

function bacaStatus(m: StatusMejaRow): string {
  if (m.status === 'kosong') return 'Kosong';
  if (m.status === 'minta_bill') return 'Minta bill';
  return 'Terisi';
}

const KURSI_SAMPEL = [
  { x: 17, y: 30 },
  { x: 47, y: 30 },
] as const;

/** Mini isometrik untuk legenda dan kartu daftar. */
export function SampelMeja({
  status,
  className,
}: {
  status: StatusMejaRow['status'];
  className?: string;
}) {
  const terisi = status !== 'kosong';
  return (
    <svg viewBox="0 0 64 52" className={cn('shrink-0', className)} aria-hidden="true">
      <path
        d="M32 18 L60 32 L32 46 L4 32 Z"
        className="fill-tegel stroke-garis"
        strokeWidth={1.2}
      />
      {status === 'minta_bill' ? (
        <ellipse
          cx={32}
          cy={32}
          rx={23}
          ry={11.5}
          className="fill-lampu/25 stroke-lampu"
          strokeWidth={2}
        />
      ) : null}
      <ellipse
        cx={32}
        cy={34}
        rx={11}
        ry={5.5}
        className={terisi ? 'fill-sangrai' : 'fill-batas'}
      />
      <ellipse
        cx={32}
        cy={31}
        rx={11}
        ry={5.5}
        className={terisi ? 'fill-krema' : 'fill-susu'}
        stroke="currentColor"
        strokeOpacity={0.15}
      />
      {KURSI_SAMPEL.map(({ x, y }) => (
        <g key={x}>
          <ellipse cx={x} cy={y + 2} rx={5} ry={2.6} className="fill-sangrai" />
          {terisi ? (
            <>
              <rect
                x={x - 4}
                y={y - 10}
                width={8}
                height={10}
                rx={3.5}
                className={x < 30 ? 'fill-blirik' : 'fill-kaleng'}
              />
              <circle cx={x} cy={y - 13.5} r={3.4} className="fill-sangrai" />
            </>
          ) : null}
        </g>
      ))}
    </svg>
  );
}

function Ringkasan({ terisi, bill }: { terisi: number; bill: number }) {
  const item = [
    { kunci: 'terisi', nilai: `${terisi}/${TOTAL_MEJA}`, label: 'Terisi', kelas: 'text-blirik' },
    {
      kunci: 'bill',
      nilai: String(bill),
      label: 'Minta bill',
      kelas: bill > 0 ? 'text-tubruk' : 'text-ampas',
    },
    { kunci: 'kosong', nilai: String(TOTAL_MEJA - terisi), label: 'Kosong', kelas: 'text-ampas' },
  ];
  return (
    <ul className="flex flex-wrap items-end gap-x-7 gap-y-2" aria-label="Ringkasan meja">
      {item.map((i) => (
        <li key={i.kunci} className="flex items-baseline gap-2">
          <span className={cn('font-display text-display-m leading-none tabular-nums', i.kelas)}>
            {i.nilai}
          </span>
          <span className="text-body-s text-ampas">{i.label}</span>
        </li>
      ))}
    </ul>
  );
}

function PilihTampilan({ nilai, onUbah }: { nilai: Tampilan; onUbah: (t: Tampilan) => void }) {
  const opsi = [
    { nilai: 'denah' as const, label: 'Denah 3D', ikon: <Armchair size={18} aria-hidden="true" /> },
    {
      nilai: 'daftar' as const,
      label: 'Daftar',
      ikon: <SquaresFour size={18} aria-hidden="true" />,
    },
  ];
  return (
    <div
      className="inline-flex rounded-full border border-garis bg-putih p-1"
      role="group"
      aria-label="Tampilan meja"
    >
      {opsi.map((o) => (
        <button
          key={o.nilai}
          type="button"
          aria-pressed={nilai === o.nilai}
          onClick={() => onUbah(o.nilai)}
          className={cn(
            'inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-body-s font-medium transition-colors duration-200',
            nilai === o.nilai ? 'bg-tubruk text-putih' : 'text-ampas hover:text-tubruk',
          )}
        >
          {o.ikon}
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Tooltip({ meja, now }: { meja: StatusMejaRow; now: Date }) {
  const tata = TATA_MEJA.find((t) => t.nomor === meja.nomor);
  if (!tata) return null;
  const [x, y] = titik(tata.u, tata.v);
  const bill = meja.status === 'minta_bill';
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute z-10 w-52 animate-muncul rounded-ui border border-garis bg-putih p-3 text-body-s shadow-angkat"
      style={{
        left: `clamp(6.5rem, ${((x / VB_W) * 100).toFixed(2)}%, calc(100% - 6.5rem))`,
        top: `${(((y - 1.65 * S - 26) / VB_H) * 100).toFixed(2)}%`,
        transform: 'translate(-50%, -100%)',
      }}
    >
      <p className="flex items-center justify-between gap-2">
        <span className="font-display text-body-l">Meja {meja.nomor}</span>
        <Badge tone={bill ? 'lampu' : meja.status === 'aktif' ? 'blirik' : 'garis'}>
          {bacaStatus(meja)}
        </Badge>
      </p>
      {meja.status === 'kosong' ? (
        <p className="mt-1 text-ampas">Kapasitas {meja.kapasitas} kursi</p>
      ) : (
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5">
          <dt className="text-ampas">Total</dt>
          <dd className="text-right font-semibold tabular-nums">{formatRupiah(meja.total)}</dd>
          {meja.dibuka_at ? (
            <>
              <dt className="text-ampas">Duduk</dt>
              <dd className="text-right tabular-nums">{lamaSejak(meja.dibuka_at, now)}</dd>
            </>
          ) : null}
          {bill && meja.minta_bill_at ? (
            <>
              <dt className="text-ampas">Minta bill</dt>
              <dd className="text-right tabular-nums">{lamaSejak(meja.minta_bill_at, now)} lalu</dd>
            </>
          ) : null}
          {bill && meja.metode_bayar ? (
            <>
              <dt className="text-ampas">Bayar</dt>
              <dd className="text-right">{LABEL_METODE[meja.metode_bayar]}</dd>
            </>
          ) : null}
          <dt className="text-ampas">Belum diantar</dt>
          <dd className="text-right tabular-nums">{meja.pesanan_belum_diantar} pesanan</dd>
        </dl>
      )}
    </div>
  );
}

function KartuMeja({ meja, now }: { meja: StatusMejaRow; now: Date }) {
  const bill = meja.status === 'minta_bill';
  const isi = (
    <>
      <SampelMeja status={meja.status} className="h-12 w-14 text-tubruk" />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex items-center justify-between gap-2">
          <span className="font-display text-body-l tabular-nums">Meja {meja.nomor}</span>
          <Badge tone={bill ? 'lampu' : meja.status === 'aktif' ? 'blirik' : 'garis'}>
            {bacaStatus(meja)}
          </Badge>
        </span>
        <span
          className={cn(
            'text-body-s tabular-nums',
            meja.status === 'kosong' ? 'text-ampas' : 'text-tubruk',
          )}
        >
          {meja.status === 'kosong' ? `${meja.kapasitas} kursi` : keteranganMeja(meja)}
        </span>
        {meja.status !== 'kosong' ? (
          <span className="text-body-s text-ampas tabular-nums">
            {meja.dibuka_at ? `Duduk ${lamaSejak(meja.dibuka_at, now)}` : null}
            {meja.pesanan_belum_diantar > 0
              ? `, ${meja.pesanan_belum_diantar} belum diantar`
              : null}
          </span>
        ) : null}
      </span>
    </>
  );
  const dasar =
    'flex items-center gap-3 rounded-ui border p-3 transition-all duration-200 ease-premium';
  if (meja.status === 'kosong') {
    return <div className={cn(dasar, 'border-garis bg-putih/60')}>{isi}</div>;
  }
  const label = `Meja ${meja.nomor}, ${bill ? keteranganMeja(meja).toLowerCase() : 'terisi'}, total ${formatRupiah(meja.total)}`;
  return (
    <Link
      to={`/admin/meja/${meja.nomor}`}
      aria-label={label}
      className={cn(
        dasar,
        'bg-putih hover:-translate-y-0.5 hover:shadow-lembut',
        bill ? 'border-lampu' : 'border-garis',
      )}
    >
      {isi}
    </Link>
  );
}

export interface DenahKafeProps {
  /** Status 28 meja (nomor 1 sampai 28). Nomor yang tidak ada dianggap kosong. */
  meja: readonly StatusMejaRow[];
  /** Jam sekarang untuk teks "lama duduk". */
  now: Date;
  className?: string;
}

function tampilanAwal(): Tampilan {
  if (typeof window === 'undefined') return 'denah';
  return window.matchMedia('(max-width: 639px)').matches ? 'daftar' : 'denah';
}

/** Denah kafe isometrik (2.5D) + ringkasan + legenda. Murni presentasi, data dari luar. */
export function DenahKafe({ meja, now, className }: DenahKafeProps) {
  const [tampilan, setTampilan] = useState<Tampilan>(tampilanAwal);
  const [sorot, setSorot] = useState<number | null>(null);
  const peta = useMemo(() => new Map(meja.map((m) => [m.nomor, m])), [meja]);
  const semua = useMemo(
    () => TATA_MEJA.map((t) => peta.get(t.nomor) ?? barisKosong(t.nomor)),
    [peta],
  );
  const terisi = semua.filter(bukanKosong).length;
  const bill = semua.filter((m) => m.status === 'minta_bill').length;
  const tersorot = sorot === null ? undefined : semua.find((m) => m.nomor === sorot);

  return (
    <div className={cn('flex flex-col gap-4', className)}>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <Ringkasan terisi={terisi} bill={bill} />
        <PilihTampilan nilai={tampilan} onUbah={setTampilan} />
      </div>
      <p className="sr-only">
        Terisi {terisi} dari {TOTAL_MEJA} meja, {bill} meja minta bill.
      </p>

      {tampilan === 'denah' ? (
        <>
          <p className="text-body-s text-ampas sm:hidden">
            Geser ke samping untuk melihat seluruh kafe.
          </p>
          <div className="overflow-x-auto rounded-kartu border border-garis bg-kertas">
            <div className="relative min-w-[760px]">
              <svg
                viewBox={`0 0 ${VB_W} ${VB_H}`}
                className="block h-auto w-full"
                role="group"
                aria-label="Denah kafe, 28 meja"
              >
                <style>{GAYA}</style>
                <defs>
                  <DefsRuangan />
                </defs>
                <Ruangan />
                {URUTAN.map((b) =>
                  b.jenis === 'tanaman' ? (
                    <Tanaman key={b.kunci} u={b.tata.u} v={b.tata.v} skala={b.tata.skala} />
                  ) : (
                    <MejaIso
                      key={b.kunci}
                      tata={b.tata}
                      meja={peta.get(b.tata.nomor) ?? barisKosong(b.tata.nomor)}
                      onSorot={setSorot}
                    />
                  ),
                )}
              </svg>
              {tersorot ? <Tooltip meja={tersorot} now={now} /> : null}
            </div>
          </div>
        </>
      ) : (
        <ul className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 xl:grid-cols-3">
          {semua.map((m) => (
            <li key={m.nomor}>
              <KartuMeja meja={m} now={now} />
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-garis pt-4 text-body-s text-ampas">
        <span className="font-medium text-tubruk">Keterangan</span>
        {(
          [
            ['kosong', 'Kosong, kursi dirapikan'],
            ['aktif', 'Terisi, angka = total berjalan'],
            ['minta_bill', 'Minta bill, cincin kuningan'],
          ] as const
        ).map(([status, teks]) => (
          <span key={status} className="flex items-center gap-1.5">
            <SampelMeja status={status} className="h-8 w-10 text-tubruk" />
            {teks}
          </span>
        ))}
      </div>
    </div>
  );
}
