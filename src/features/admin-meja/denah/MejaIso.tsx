import { AnimatePresence, m } from 'motion/react';
import { memo } from 'react';
import { Link } from 'react-router';
import { cn } from '../../../lib/cn';
import { formatRupiah } from '../../../lib/format';
import type { StatusMejaRow } from '../../../types/domain';
import { LABEL_METODE, keteranganMeja } from '../label';
import { S, jari, kotak, lokal, poligon, titik } from './proyeksi';
import { PROFIL, type ProfilMeja, type TataMeja } from './tataLetak';

const KAOS = [
  'fill-blirik',
  'fill-kaleng',
  'fill-lampu',
  'fill-ampas',
  'fill-krema',
  'fill-sangrai',
] as const;
const RAMBUT = ['fill-tubruk', 'fill-sangrai', 'fill-ampas'] as const;

function pathKaki(titikKaki: ReadonlyArray<readonly [number, number]>, tinggi: number): string {
  return titikKaki
    .map(([a, b]) => {
      const [x0, y0] = lokal(a, b, 0);
      const [x1, y1] = lokal(a, b, tinggi);
      return `M${x0} ${y0} L${x1} ${y1}`;
    })
    .join(' ');
}

/** Jumlah orang yang duduk: deterministik per nomor supaya denah tidak berkedip. */
function jumlahOrang(nomor: number, kursi: number): number {
  return 1 + ((nomor * 5) % kursi);
}

function Orang({
  nomor,
  indeks,
  menghadapPenonton,
}: {
  nomor: number;
  indeks: number;
  menghadapPenonton: boolean;
}) {
  const kaos = KAOS[(nomor * 3 + indeks * 2) % KAOS.length];
  const rambut = RAMBUT[(nomor + indeks) % RAMBUT.length];
  return (
    <m.g
      initial={{ opacity: 0, scale: 0.3, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.3, y: 8 }}
      transition={{
        type: 'spring',
        stiffness: 360,
        damping: 22,
        delay: Math.min(nomor, 14) * 0.03 + indeks * 0.08,
      }}
      style={{ originX: 0.5, originY: 1 }}
    >
      <rect x={-7} y={-24} width={14} height={26} rx={6} className={kaos} />
      <rect x={-7} y={-8} width={14} height={4} rx={1} className="fill-tubruk/15" />
      <circle cx={0} cy={-31} r={6.2} className={menghadapPenonton ? 'fill-susu' : rambut} />
      {menghadapPenonton ? (
        <>
          <path d="M-6.4 -32 a6.4 6.4 0 0 1 12.8 0 q-6 -2.4 -12.8 0 z" className={rambut} />
          <circle cx={-2.2} cy={-30.4} r={0.8} className="fill-tubruk" />
          <circle cx={2.2} cy={-30.4} r={0.8} className="fill-tubruk" />
        </>
      ) : null}
    </m.g>
  );
}

interface KursiProps {
  nomor: number;
  indeks: number;
  du: number;
  dv: number;
  profil: ProfilMeja;
  duduk: boolean;
}

function Kursi({ nomor, indeks, du, dv, profil, duduk }: KursiProps) {
  const ext = du !== 0 ? profil.hu : profil.hv;
  const jarak = ext + (duduk ? 0.55 : 0.2);
  const [tx, ty] = lokal(du * jarak, dv * jarak);
  const belakang = du + dv < 0;
  const z = profil.dudukan;
  const seat = jari(0.27);
  const sandaran = profil.sandaran
    ? du !== 0
      ? poligon([
          lokal(du * 0.25, -0.25, z),
          lokal(du * 0.25, 0.25, z),
          lokal(du * 0.25, 0.25, z + 0.5),
          lokal(du * 0.25, -0.25, z + 0.5),
        ])
      : poligon([
          lokal(-0.25, dv * 0.25, z),
          lokal(0.25, dv * 0.25, z),
          lokal(0.25, dv * 0.25, z + 0.5),
          lokal(-0.25, dv * 0.25, z + 0.5),
        ])
    : null;
  const kakiPath = pathKaki(
    [
      [-0.17, -0.17],
      [0.17, -0.17],
      [-0.17, 0.17],
      [0.17, 0.17],
    ],
    z,
  );
  const sandaranEl = sandaran ? (
    <polygon points={sandaran} className="fill-sangrai stroke-tubruk/40" strokeWidth={0.8} />
  ) : null;
  const orangEl = (
    <AnimatePresence>
      {duduk ? (
        <g transform={`translate(0 ${lokal(0, 0, z)[1] - 2})`} key="orang">
          <Orang nomor={nomor} indeks={indeks} menghadapPenonton={belakang} />
        </g>
      ) : null}
    </AnimatePresence>
  );
  return (
    <g
      className="transition-transform duration-500 ease-premium"
      style={{ transform: `translate(${tx}px, ${ty}px)` }}
    >
      <ellipse cx={0} cy={1} {...jari(0.3)} className="fill-tubruk/10" />
      <path d={kakiPath} className="stroke-tubruk/70" strokeWidth={1.6} />
      {belakang ? sandaranEl : null}
      <ellipse cx={0} cy={lokal(0, 0, z)[1]} {...seat} className="fill-sangrai" />
      <ellipse
        cx={0}
        cy={lokal(0, 0, z)[1] - 1.5}
        rx={seat.rx * 0.82}
        ry={seat.ry * 0.82}
        className="fill-krema/80"
      />
      {orangEl}
      {belakang ? null : sandaranEl}
    </g>
  );
}

function BadanMeja({ profil, terisi }: { profil: ProfilMeja; terisi: boolean }) {
  const { hu, hv, tinggi, bentuk } = profil;
  const atas = terisi ? 'fill-krema' : 'fill-susu';
  const pinggirKiri = terisi ? 'fill-sangrai/80' : 'fill-batas';
  const pinggirKanan = terisi ? 'fill-sangrai' : 'fill-ampas';
  const cy = -tinggi * S;
  if (bentuk === 'bulat') {
    const { rx, ry } = jari(hu);
    return (
      <g className="[&_*]:transition-colors [&_*]:duration-500">
        <ellipse cx={0} cy={0} {...jari(0.3)} className="fill-sangrai" />
        <rect x={-3} y={cy + 4} width={6} height={-cy - 2} className="fill-ampas" />
        <ellipse cx={0} cy={cy + 5} rx={rx} ry={ry} className={pinggirKanan} />
        <ellipse
          cx={0}
          cy={cy}
          rx={rx}
          ry={ry}
          className={cn(atas, 'stroke-sangrai/25')}
          strokeWidth={1}
        />
        <ellipse
          cx={0}
          cy={cy}
          rx={rx * 0.62}
          ry={ry * 0.62}
          className="fill-none stroke-sangrai/15"
          strokeWidth={1}
        />
      </g>
    );
  }
  const solid = bentuk === 'balok';
  const papan = kotak(lokal, -hu, hu, -hv, hv, solid ? 0 : tinggi - 0.1, tinggi);
  const kaki = pathKaki(
    [
      [-hu + 0.12, -hv + 0.12],
      [hu - 0.12, -hv + 0.12],
      [-hu + 0.12, hv - 0.12],
      [hu - 0.12, hv - 0.12],
    ],
    tinggi - 0.1,
  );
  return (
    <g className="[&_polygon]:transition-colors [&_polygon]:duration-500">
      {solid ? null : (
        <path d={kaki} className="stroke-sangrai" strokeWidth={2.4} strokeLinecap="round" />
      )}
      <polygon points={papan.kiri} className={pinggirKiri} />
      <polygon points={papan.kanan} className={pinggirKanan} />
      <polygon points={papan.atas} className={cn(atas, 'stroke-sangrai/25')} strokeWidth={1} />
    </g>
  );
}

function Cangkir({ x, y, tunda, uap }: { x: number; y: number; tunda: number; uap: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse
        cx={0}
        cy={0}
        rx={7.5}
        ry={3.4}
        className="fill-putih stroke-garis"
        strokeWidth={0.8}
      />
      <path d="M-5 -1 h10 l-1.5 -7 h-7 z" className="fill-putih stroke-garis" strokeWidth={0.8} />
      <ellipse cx={0} cy={-8} rx={3.5} ry={1.4} className="fill-sangrai" />
      {uap ? (
        <path
          d="M-1 -10 q-3.5 -5 0 -9 q3.5 -4 0 -8"
          fill="none"
          className="animate-uap-loop stroke-ampas/70"
          strokeWidth={1.5}
          strokeLinecap="round"
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center bottom',
            animationDelay: `${tunda}ms`,
          }}
        />
      ) : null}
    </g>
  );
}

function lebarTeks(teks: string, ukuran = 12): number {
  return Math.ceil(teks.length * ukuran * 0.58);
}

/** Total singkat untuk chip, contoh 71000 jadi "Rp71rb". Angka lengkap ada di tooltip. */
function totalSingkat(total: number): string {
  if (total < 1000) return formatRupiah(total);
  return `Rp${Math.round(total / 1000)}rb`;
}

function Chip({ meja }: { meja: StatusMejaRow }) {
  const bill = meja.status === 'minta_bill';
  const teks = bill
    ? meja.metode_bayar
      ? `Bill ${LABEL_METODE[meja.metode_bayar]}`
      : 'Bill'
    : totalSingkat(meja.total);
  const lebar = 32 + lebarTeks(teks) + 8;
  return (
    <g>
      <rect
        x={-lebar / 2}
        y={-11}
        width={lebar}
        height={22}
        rx={11}
        className={bill ? 'fill-lampu stroke-tubruk/30' : 'fill-putih stroke-garis'}
        strokeWidth={1}
      />
      <circle cx={-lebar / 2 + 12} cy={0} r={9} className={bill ? 'fill-tubruk' : 'fill-blirik'} />
      <text
        x={-lebar / 2 + 12}
        y={4.2}
        textAnchor="middle"
        fontSize={meja.nomor > 9 ? 10.5 : 12}
        fontWeight={700}
        className="fill-putih tabular-nums"
      >
        {meja.nomor}
      </text>
      <text
        x={-lebar / 2 + 27}
        y={4.4}
        fontSize={12}
        fontWeight={600}
        className="fill-tubruk tabular-nums"
      >
        {teks}
      </text>
      {meja.pesanan_belum_diantar > 0 ? (
        <g transform={`translate(${lebar / 2 - 2} -11)`}>
          <circle r={8} className="fill-kaleng stroke-putih" strokeWidth={1.4} />
          <text
            y={3.8}
            textAnchor="middle"
            fontSize={10.5}
            fontWeight={700}
            className="fill-putih tabular-nums"
          >
            {meja.pesanan_belum_diantar}
          </text>
        </g>
      ) : null}
    </g>
  );
}

function BelKuningan({ angkat }: { angkat: number }) {
  return (
    <g transform={`translate(0 ${angkat})`}>
      <g className="kafe-ayun">
        <g transform="translate(0 -134)">
          <path
            d="M-15 -13 h30 a5 5 0 0 1 5 5 v13 a5 5 0 0 1 -5 5 h-9 l-6 7 l-6 -7 h-9 a5 5 0 0 1 -5 -5 v-13 a5 5 0 0 1 5 -5 z"
            className="fill-lampu stroke-tubruk"
            strokeWidth={1.4}
          />
          <path
            d="M0 -9 q-6 0 -6 7 v4 l-2.2 2.4 h16.4 l-2.2 -2.4 v-4 q0 -7 -6 -7 z"
            className="fill-tubruk"
          />
          <circle cx={0} cy={7} r={1.8} className="fill-tubruk" />
        </g>
      </g>
    </g>
  );
}

export interface MejaIsoProps {
  meja: StatusMejaRow;
  tata: TataMeja;
  onSorot: (nomor: number | null) => void;
}

/** Satu meja isometrik lengkap dengan kursi, orang, cangkir, dan chip status. */
export const MejaIso = memo(function MejaIso({ meja, tata, onSorot }: MejaIsoProps) {
  const profil = PROFIL[tata.jenis];
  const kapasitas = Math.max(1, Math.min(tata.kursi, meja.kapasitas, profil.arah.length));
  const arah = profil.arah.slice(0, kapasitas);
  const terisi = meja.status !== 'kosong';
  const bill = meja.status === 'minta_bill';
  const orang = terisi ? jumlahOrang(meja.nomor, kapasitas) : 0;
  const [ox, oy] = titik(tata.u, tata.v);
  const kursi = arah.map(([du, dv], i) => ({ du, dv, i, duduk: i < orang, belakang: du + dv < 0 }));
  const cangkir = kursi.filter((k) => k.duduk).slice(0, 2);
  const puncak = -profil.tinggi * S;
  const keterangan = keteranganMeja(meja);
  const label = terisi
    ? `Meja ${meja.nomor}, ${bill ? keterangan.toLowerCase() : 'terisi'}, total ${formatRupiah(meja.total)}${
        meja.pesanan_belum_diantar > 0
          ? `, ${meja.pesanan_belum_diantar} pesanan belum diantar`
          : ''
      }`
    : `Meja ${meja.nomor}, kosong`;

  const isi = (
    <>
      <rect x={-64} y={-150} width={128} height={186} fill="transparent" />
      {bill ? (
        <>
          <ellipse
            cx={0}
            cy={0}
            {...jari(1.75)}
            className="fill-lampu/18 stroke-lampu"
            strokeWidth={2.2}
          />
          <ellipse
            cx={0}
            cy={0}
            {...jari(1.75)}
            className="kafe-denyut fill-none stroke-lampu"
            strokeWidth={2.4}
          />
        </>
      ) : terisi ? (
        <ellipse cx={0} cy={0} {...jari(1.6)} className="fill-blirik/10" />
      ) : null}
      <ellipse cx={0} cy={2} {...jari(0.95)} className="fill-tubruk/10" />
      <ellipse
        cx={0}
        cy={0}
        {...jari(1.95)}
        className="fill-none stroke-tubruk opacity-0 group-focus-visible:opacity-100"
        strokeWidth={2.6}
        strokeDasharray="6 5"
      />
      <g className="transition-transform duration-200 ease-premium group-hover:-translate-y-1 group-focus-visible:-translate-y-1">
        {kursi
          .filter((k) => k.belakang)
          .map((k) => (
            <Kursi
              key={k.i}
              nomor={meja.nomor}
              indeks={k.i}
              du={k.du}
              dv={k.dv}
              profil={profil}
              duduk={k.duduk}
            />
          ))}
        <BadanMeja profil={profil} terisi={terisi} />
        {terisi
          ? cangkir.map((k, n) => {
              const [cx, cy] = lokal(
                k.du * profil.hu * 0.45,
                k.dv * profil.hv * 0.45,
                profil.tinggi,
              );
              return (
                <Cangkir key={k.i} x={cx} y={cy} tunda={n * 1300 + (meja.nomor % 5) * 400} uap />
              );
            })
          : null}
        {kursi
          .filter((k) => !k.belakang)
          .map((k) => (
            <Kursi
              key={k.i}
              nomor={meja.nomor}
              indeks={k.i}
              du={k.du}
              dv={k.dv}
              profil={profil}
              duduk={k.duduk}
            />
          ))}
        {terisi ? null : (
          <g transform={`translate(0 ${puncak})`}>
            <rect
              x={-14}
              y={-10}
              width={28}
              height={20}
              rx={10}
              className="fill-putih stroke-garis"
              strokeWidth={1}
            />
            <text
              y={5}
              textAnchor="middle"
              fontSize={13}
              fontWeight={700}
              className="fill-ampas tabular-nums"
            >
              {meja.nomor}
            </text>
          </g>
        )}
        <AnimatePresence>
          {terisi ? (
            <m.g
              key="chip"
              transform={`translate(0 ${-104 + tata.angkat})`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Chip meja={meja} />
            </m.g>
          ) : null}
        </AnimatePresence>
        {bill ? <BelKuningan angkat={tata.angkat} /> : null}
      </g>
    </>
  );

  return (
    <g transform={`translate(${ox} ${oy})`}>
      {terisi ? (
        <Link
          to={`/admin/meja/${meja.nomor}`}
          aria-label={label}
          className="group cursor-pointer outline-none"
          onMouseEnter={() => onSorot(meja.nomor)}
          onMouseLeave={() => onSorot(null)}
          onFocus={() => onSorot(meja.nomor)}
          onBlur={() => onSorot(null)}
        >
          {isi}
        </Link>
      ) : (
        <g
          role="img"
          aria-label={label}
          className="group"
          onMouseEnter={() => onSorot(meja.nomor)}
          onMouseLeave={() => onSorot(null)}
        >
          {isi}
        </g>
      )}
    </g>
  );
});
