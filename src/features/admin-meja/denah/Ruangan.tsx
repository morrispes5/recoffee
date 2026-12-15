import { memo } from 'react';
import {
  DALAM,
  LEBAR,
  TINGGI_DINDING,
  bidangU,
  bidangV,
  kotak,
  lantai,
  poligon,
  titik,
  type Titik,
} from './proyeksi';

const WH = TINGGI_DINDING;
const garis = (a: Titik, b: Titik) => `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`;

/** Gradien dan filter yang dipakai ruangan; dipasang sekali di <defs> milik DenahKafe. */
export function DefsRuangan() {
  return (
    <>
      <linearGradient id="kafe-kaca" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style={{ stopColor: 'var(--color-putih)' }} />
        <stop offset="1" style={{ stopColor: 'var(--color-susu)' }} />
      </linearGradient>
      <radialGradient id="kafe-cahaya">
        <stop offset="0" style={{ stopColor: 'var(--color-lampu)', stopOpacity: 0.55 }} />
        <stop offset="1" style={{ stopColor: 'var(--color-lampu)', stopOpacity: 0 }} />
      </radialGradient>
      <radialGradient id="kafe-lantai" cx="0.5" cy="0.45" r="0.7">
        <stop offset="0" style={{ stopColor: 'var(--color-putih)', stopOpacity: 0.55 }} />
        <stop offset="1" style={{ stopColor: 'var(--color-putih)', stopOpacity: 0 }} />
      </radialGradient>
    </>
  );
}

function Jendela({
  bidang,
  tetap,
  a0,
  a1,
  z0,
  z1,
}: {
  bidang: 'u' | 'v';
  tetap: number;
  a0: number;
  a1: number;
  z0: number;
  z1: number;
}) {
  const di = (a: number, z: number): Titik =>
    bidang === 'v' ? titik(a, tetap, z) : titik(tetap, a, z);
  const rangka =
    bidang === 'v' ? bidangV(titik, tetap, a0, a1, z0, z1) : bidangU(titik, tetap, a0, a1, z0, z1);
  const tengah = (a0 + a1) / 2;
  const zt = (z0 + z1) / 2;
  const kilau = poligon([
    di(a0 + (a1 - a0) * 0.12, z0 + 0.1),
    di(a0 + (a1 - a0) * 0.3, z0 + 0.1),
    di(a0 + (a1 - a0) * 0.46, z1 - 0.1),
    di(a0 + (a1 - a0) * 0.28, z1 - 0.1),
  ]);
  const ambang = poligon([
    di(a0 - 0.12, z0 - 0.02),
    di(a1 + 0.12, z0 - 0.02),
    di(a1 + 0.12, z0 - 0.1),
    di(a0 - 0.12, z0 - 0.1),
  ]);
  return (
    <g>
      <polygon
        points={rangka}
        fill="url(#kafe-kaca)"
        className="stroke-sangrai"
        strokeWidth={3.2}
      />
      <polygon points={kilau} className="fill-putih/60" />
      <path
        d={`${garis(di(tengah, z0), di(tengah, z1))} ${garis(di(a0, zt), di(a1, zt))}`}
        className="stroke-sangrai"
        strokeWidth={2}
        fill="none"
      />
      <polygon points={ambang} className="fill-sangrai" />
    </g>
  );
}

function Lampu({ u, v, z }: { u: number; v: number; z: number }) {
  const [x, y] = titik(u, v, z);
  const [, atas] = titik(u, v, WH + 0.6);
  return (
    <g>
      <ellipse cx={x} cy={y + 40} rx={52} ry={24} fill="url(#kafe-cahaya)" />
      <path d={`M${x} ${atas} L${x} ${y - 13}`} className="stroke-tubruk/60" strokeWidth={1.4} />
      <path
        d={`M${x - 14} ${y} Q${x - 13} ${y - 15} ${x} ${y - 15} Q${x + 13} ${y - 15} ${x + 14} ${y} Z`}
        className="fill-lampu"
      />
      <ellipse cx={x} cy={y} rx={14} ry={4} className="fill-sangrai/80" />
      <ellipse cx={x} cy={y + 1.5} rx={6} ry={2.4} className="fill-susu" />
    </g>
  );
}

function Uap({ x, y, tunda }: { x: number; y: number; tunda: number }) {
  return (
    <path
      d={`M${x} ${y} q-4 -6 0 -11 q4 -5 0 -10`}
      fill="none"
      className="animate-uap-loop stroke-putih/80"
      strokeWidth={1.8}
      strokeLinecap="round"
      style={{
        transformBox: 'fill-box',
        transformOrigin: 'center bottom',
        animationDelay: `${tunda}ms`,
      }}
    />
  );
}

/** Tulisan kapur di papan menu: garis pendek berbeda panjang, tanpa teks asli. */
const BARIS_MENU: ReadonlyArray<{ z: number; nama: number; harga: number }> = [
  { z: 2.15, nama: 1.7, harga: 0.45 },
  { z: 1.92, nama: 1.3, harga: 0.45 },
  { z: 1.69, nama: 1.9, harga: 0.45 },
  { z: 1.46, nama: 1.1, harga: 0.45 },
];

/** Ruangan kafe statis: lantai, dinding, jendela, pintu, bar, sofa, lampu gantung. */
export const Ruangan = memo(function Ruangan() {
  const slab = kotak(titik, 0, LEBAR, 0, DALAM, -0.32, 0);
  const papan = Array.from({ length: DALAM }, (_, i) => i);
  const sambungan = papan.map((i) => ({
    i,
    pos: [((i * 5 + 3) % 7) + 1.4, ((i * 3 + 5) % 8) + 6.2],
  }));
  const bar = kotak(titik, 9.8, 16.3, 0.5, 1.9, 0, 1.05);
  const mesin = kotak(titik, 11.0, 12.9, 0.7, 1.5, 1.05, 1.78);
  const giling = kotak(titik, 13.5, 14.2, 0.85, 1.4, 1.05, 1.5);
  const sofaPunggung = kotak(titik, 0.1, 0.62, 7.0, 10.6, 0, 1.15);
  const sofaDudukan = kotak(titik, 0.62, 1.55, 7.35, 10.25, 0, 0.5);
  const lenganA = kotak(titik, 0.1, 1.55, 7.0, 7.35, 0, 0.78);
  const lenganB = kotak(titik, 0.1, 1.55, 10.25, 10.6, 0, 0.78);
  const [kopX, kopY] = titik(13.9, 1.0, 1.9);
  const [bx, by] = titik(14.9, 0.3, 1.0);

  return (
    <g aria-hidden="true">
      {/* Lantai: papan kayu bergantian terang dan gelap, tebal lantai di tepi depan */}
      <polygon points={slab.kiri} className="fill-sangrai" />
      <polygon points={slab.kanan} className="fill-malam" />
      <polygon points={slab.atas} className="fill-tegel" />
      {papan.map((i) => (
        <polygon
          key={i}
          points={lantai(titik, 0, LEBAR, i, i + 1)}
          className={i % 2 === 0 ? 'fill-krema/20' : 'fill-krema/8'}
        />
      ))}
      {sambungan.map(({ i, pos }) =>
        pos.map((u, k) => (
          <path
            key={`${i}-${k}`}
            d={garis(titik(u + k * 4, i), titik(u + k * 4, i + 1))}
            className="stroke-krema/45"
            strokeWidth={0.8}
          />
        )),
      )}
      <polygon points={lantai(titik, 0, LEBAR, 0, DALAM)} fill="url(#kafe-lantai)" />

      {/* Cahaya jendela jatuh ke lantai */}
      <polygon
        points={poligon([titik(2.4, 0), titik(9.7, 0), titik(11.9, 2.6), titik(4.6, 2.6)])}
        className="fill-lampu/10"
      />
      <polygon
        points={poligon([titik(0, 3.9), titik(0, 6.0), titik(2.4, 8.2), titik(2.4, 6.1)])}
        className="fill-lampu/8"
      />

      {/* Karpet area lounge dan keset pintu */}
      <polygon
        points={lantai(titik, 0.2, 4.1, 6.9, 10.8)}
        className="fill-blirik/22 stroke-blirik/45"
        strokeWidth={1.4}
      />
      <polygon
        points={lantai(titik, 0.5, 3.8, 7.2, 10.5)}
        className="fill-none stroke-krema/55"
        strokeWidth={1}
        strokeDasharray="4 3"
      />
      <polygon points={lantai(titik, 0.1, 1.5, 0.9, 2.4)} className="fill-sangrai/55" />

      {/* Dinding belakang kiri (u = 0) dan kanan (v = 0) */}
      <polygon
        points={bidangU(titik, 0, 0, DALAM, 0, WH)}
        className="fill-susu stroke-garis"
        strokeWidth={1.5}
      />
      <polygon
        points={bidangV(titik, 0, 0, LEBAR, 0, WH)}
        className="fill-putih stroke-garis"
        strokeWidth={1.5}
      />
      <polygon points={bidangU(titik, 0, 0, DALAM, 0, 0.95)} className="fill-sangrai" />
      <polygon points={bidangV(titik, 0, 0, LEBAR, 0, 0.95)} className="fill-sangrai/92" />
      <path
        d={`${garis(titik(0, 0, 0.95), titik(0, DALAM, 0.95))} ${garis(titik(0, 0, 0.95), titik(LEBAR, 0, 0.95))}`}
        className="stroke-krema"
        strokeWidth={2.2}
      />
      <path
        d={garis(titik(0, 0, 0), titik(0, 0, WH))}
        className="stroke-ampas/50"
        strokeWidth={2}
      />
      <path
        d={`${garis(titik(0, 0, WH), titik(0, DALAM, WH))} ${garis(titik(0, 0, WH), titik(LEBAR, 0, WH))}`}
        className="stroke-sangrai"
        strokeWidth={4}
      />

      {/* Jendela */}
      <Jendela bidang="v" tetap={0} a0={2.4} a1={4.6} z0={1.2} z1={2.7} />
      <Jendela bidang="v" tetap={0} a0={5.1} a1={7.3} z0={1.2} z1={2.7} />
      <Jendela bidang="v" tetap={0} a0={7.8} a1={9.5} z0={1.2} z1={2.7} />
      <Jendela bidang="u" tetap={0} a0={3.9} a1={6.0} z0={1.1} z1={2.7} />
      <Jendela bidang="u" tetap={0} a0={7.8} a1={10.3} z0={1.55} z1={2.7} />

      {/* Pintu masuk */}
      <polygon
        points={bidangU(titik, 0, 0.8, 2.5, 0, 2.4)}
        className="fill-sangrai stroke-malam/60"
        strokeWidth={2}
      />
      <polygon
        points={bidangU(titik, 0, 1.0, 2.3, 0.95, 2.25)}
        fill="url(#kafe-kaca)"
        className="stroke-krema"
        strokeWidth={1.6}
      />
      <path
        d={garis(titik(0, 1.65, 0.95), titik(0, 1.65, 2.25))}
        className="stroke-krema"
        strokeWidth={1.4}
      />
      <circle
        cx={titik(0, 2.28, 1.05)[0]}
        cy={titik(0, 2.28, 1.05)[1]}
        r={3}
        className="fill-lampu"
      />
      <polygon points={bidangU(titik, 0, 1.1, 2.2, 2.45, 2.85)} className="fill-malam" />
      <path
        d={garis(titik(0, 1.35, 2.65), titik(0, 1.95, 2.65))}
        className="stroke-lampu"
        strokeWidth={2}
        strokeLinecap="round"
      />

      {/* Papan menu di dinding bar */}
      <polygon
        points={bidangV(titik, 0, 10.3, 14.7, 1.3, 2.8)}
        className="fill-malam stroke-krema"
        strokeWidth={2.4}
      />
      <path
        d={garis(titik(11.0, 0, 2.5), titik(13.9, 0, 2.5))}
        className="stroke-lampu"
        strokeWidth={3}
        strokeLinecap="round"
      />
      {BARIS_MENU.map((b) => (
        <path
          key={b.z}
          d={`${garis(titik(10.7, 0, b.z), titik(10.7 + b.nama, 0, b.z))} ${garis(titik(13.7, 0, b.z), titik(13.7 + b.harga, 0, b.z))}`}
          className="stroke-susu/70"
          strokeWidth={2}
          strokeLinecap="round"
          strokeDasharray="9 3 5 3"
        />
      ))}

      {/* Rak cangkir di dinding kanan */}
      <polygon points={bidangV(titik, 0, 15.0, 16.8, 1.95, 2.05)} className="fill-sangrai" />
      {[15.35, 15.8, 16.25].map((u) => {
        const [cx, cy] = titik(u, 0.12, 2.05);
        return (
          <g key={u}>
            <path
              d={`M${cx - 4.5} ${cy - 9} h9 l-1.4 8 q-3.1 2 -6.2 0 z`}
              className="fill-putih stroke-garis"
              strokeWidth={0.8}
            />
          </g>
        );
      })}

      {/* Barista di belakang bar */}
      <g>
        <rect x={bx - 8} y={by - 34} width={16} height={36} rx={6} className="fill-blirik" />
        <rect x={bx - 5} y={by - 22} width={10} height={24} rx={2} className="fill-susu/90" />
        <circle cx={bx} cy={by - 42} r={7} className="fill-susu" />
        <path d={`M${bx - 7.5} ${by - 43} a7.5 7.5 0 0 1 15 0 z`} className="fill-tubruk" />
      </g>

      {/* Bar: badan, panel, meja marmer */}
      <polygon points={bar.kiri} className="fill-sangrai" />
      <polygon points={bar.kanan} className="fill-tubruk/92" />
      {Array.from({ length: 12 }, (_, i) => 10.2 + i * 0.5).map((u) => (
        <path
          key={u}
          d={garis(titik(u, 1.9, 0.12), titik(u, 1.9, 0.92))}
          className="stroke-malam/40"
          strokeWidth={1.2}
        />
      ))}
      <polygon points={bar.atas} className="fill-putih stroke-garis" strokeWidth={1.4} />

      {/* Mesin espresso, grinder, kue */}
      <polygon points={mesin.kiri} className="fill-tubruk" />
      <polygon points={mesin.kanan} className="fill-malam" />
      <polygon points={mesin.atas} className="fill-ampas" />
      {[11.4, 12.1].map((u) => {
        const [hx, hy] = titik(u, 1.5, 1.5);
        return (
          <g key={u}>
            <circle cx={hx} cy={hy} r={3.2} className="fill-lampu" />
            <rect x={hx - 1.2} y={hy + 3} width={2.4} height={8} rx={1} className="fill-ampas" />
          </g>
        );
      })}
      <path
        d={garis(titik(12.85, 1.4, 1.5), titik(13.15, 1.7, 1.2))}
        className="stroke-lampu"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <Uap x={kopX - 36} y={kopY - 22} tunda={0} />
      <Uap x={kopX - 30} y={kopY - 20} tunda={1100} />
      <polygon points={giling.kiri} className="fill-ampas" />
      <polygon points={giling.kanan} className="fill-tubruk" />
      <polygon points={giling.atas} className="fill-krema" />
      <path
        d={`M${titik(13.85, 1.12, 1.5)[0] - 9} ${titik(13.85, 1.12, 1.5)[1]} l3 -15 h12 l3 15 z`}
        className="fill-susu/70 stroke-ampas"
        strokeWidth={1}
      />
      <path
        d={`M${titik(15.2, 1.2, 1.05)[0] - 11} ${titik(15.2, 1.2, 1.05)[1]} q0 -17 11 -17 q11 0 11 17 z`}
        className="fill-putih/50 stroke-ampas"
        strokeWidth={1.2}
      />
      <ellipse
        cx={titik(15.2, 1.2, 1.05)[0]}
        cy={titik(15.2, 1.2, 1.05)[1] - 4}
        rx={7}
        ry={3}
        className="fill-krema"
      />

      {/* Bangku bar */}
      {[10.9, 12.5, 14.1].map((u) => {
        const [sx, sy] = titik(u, 2.7);
        return (
          <g key={u}>
            <path
              d={`M${sx - 6} ${sy - 3} L${sx - 8} ${sy + 4} M${sx + 6} ${sy - 3} L${sx + 8} ${sy + 4}`}
              className="stroke-tubruk/70"
              strokeWidth={1.8}
            />
            <path
              d={`M${sx} ${sy - 3} L${sx} ${sy - 22}`}
              className="stroke-tubruk/70"
              strokeWidth={2}
            />
            <ellipse cx={sx} cy={sy - 24} rx={11} ry={5.5} className="fill-sangrai" />
            <ellipse cx={sx} cy={sy - 25} rx={9} ry={4.2} className="fill-krema" />
          </g>
        );
      })}

      {/* Sofa hijau di sudut lounge */}
      <polygon points={lenganA.kiri} className="fill-blirik" />
      <polygon points={lenganA.kanan} className="fill-tubruk/40" />
      <polygon points={lenganA.atas} className="fill-blirik" />
      <polygon points={sofaPunggung.kiri} className="fill-blirik" />
      <polygon points={sofaPunggung.kanan} className="fill-tubruk/40" />
      <polygon points={sofaPunggung.atas} className="fill-blirik" />
      <polygon points={sofaDudukan.kiri} className="fill-blirik" />
      <polygon points={sofaDudukan.kanan} className="fill-tubruk/40" />
      <polygon points={sofaDudukan.atas} className="fill-blirik" />
      <polygon points={sofaDudukan.atas} className="fill-putih/10" />
      <path
        d={garis(titik(0.62, 8.32, 0.5), titik(1.55, 8.32, 0.5))}
        className="stroke-malam/35"
        strokeWidth={1}
      />
      <path
        d={garis(titik(0.62, 9.28, 0.5), titik(1.55, 9.28, 0.5))}
        className="stroke-malam/35"
        strokeWidth={1}
      />
      <polygon points={lenganB.kiri} className="fill-blirik" />
      <polygon points={lenganB.kanan} className="fill-tubruk/40" />
      <polygon points={lenganB.atas} className="fill-blirik" />
      <polygon points={kotak(titik, 0.72, 1.12, 7.6, 8.1, 0.5, 0.85).atas} className="fill-lampu" />
      <polygon
        points={kotak(titik, 0.72, 1.12, 7.6, 8.1, 0.5, 0.85).kiri}
        className="fill-lampu/80"
      />
      <polygon
        points={kotak(titik, 0.72, 1.12, 9.7, 10.2, 0.5, 0.85).atas}
        className="fill-krema"
      />
      <polygon
        points={kotak(titik, 0.72, 1.12, 9.7, 10.2, 0.5, 0.85).kiri}
        className="fill-krema/80"
      />

      {/* Lampu lantai di samping sofa */}
      <path
        d={garis(titik(0.45, 6.55, 0), titik(0.45, 6.55, 2.1))}
        className="stroke-tubruk"
        strokeWidth={2.2}
      />
      <ellipse
        cx={titik(0.45, 6.55, 0)[0]}
        cy={titik(0.45, 6.55, 0)[1]}
        rx={9}
        ry={4}
        className="fill-tubruk"
      />
      <path
        d={`M${titik(0.45, 6.55, 2.1)[0] - 12} ${titik(0.45, 6.55, 2.1)[1]} l4 -14 h16 l4 14 z`}
        className="fill-lampu/85 stroke-sangrai"
        strokeWidth={1}
      />
      <ellipse
        cx={titik(0.45, 6.55, 1.6)[0]}
        cy={titik(0.45, 6.55, 1.6)[1]}
        rx={34}
        ry={22}
        fill="url(#kafe-cahaya)"
      />

      {/* Lampu gantung */}
      <Lampu u={11.6} v={1.1} z={2.45} />
      <Lampu u={14.3} v={1.1} z={2.45} />
      <Lampu u={12.1} v={9.0} z={2.3} />
      <Lampu u={14.9} v={9.0} z={2.3} />
    </g>
  );
});
