/**
 * Proyeksi isometrik (30 derajat) untuk denah kafe.
 * Dunia dipakai dalam "unit lantai": u melebar ke kanan-bawah, v ke kiri-bawah, z naik.
 * Layar: x = (u - v) * cos30 * S, y = (u + v) * sin30 * S - z * S.
 */
export type Titik = readonly [number, number];
export type Proyeksi = (u: number, v: number, z?: number) => Titik;

export const S = 42;
const C = Math.cos(Math.PI / 6);

export const LEBAR = 17;
export const DALAM = 11;
export const TINGGI_DINDING = 3.1;

const PAD = 24;
export const OX = PAD + DALAM * C * S;
export const OY = PAD + TINGGI_DINDING * S + 40;
export const VB_W = Math.ceil((LEBAR + DALAM) * C * S + PAD * 2);
export const VB_H = Math.ceil(OY + ((LEBAR + DALAM) * S) / 2 + PAD + 14);

/** Titik relatif terhadap pusat objek (asal 0,0). */
export const lokal: Proyeksi = (u, v, z = 0) => [(u - v) * C * S, ((u + v) * S) / 2 - z * S];

/** Titik mutlak di kanvas SVG. */
export const titik: Proyeksi = (u, v, z = 0) => {
  const [x, y] = lokal(u, v, z);
  return [OX + x, OY + y];
};

const bulat = (n: number) => Math.round(n * 10) / 10;

export function poligon(daftar: readonly Titik[]): string {
  return daftar.map(([x, y]) => `${bulat(x)},${bulat(y)}`).join(' ');
}

/** Jari-jari elips di layar untuk lingkaran berjari-jari `r` unit di lantai. */
export function jari(r: number): { rx: number; ry: number } {
  return { rx: bulat(r * S * C * Math.SQRT2), ry: bulat((r * S * Math.SQRT2) / 2) };
}

export interface Kotak {
  atas: string;
  kiri: string;
  kanan: string;
}

/** Balok: tiga sisi yang terlihat (atas, kiri-bawah di v1, kanan-bawah di u1). */
export function kotak(
  p: Proyeksi,
  u0: number,
  u1: number,
  v0: number,
  v1: number,
  z0: number,
  z1: number,
): Kotak {
  return {
    atas: poligon([p(u0, v0, z1), p(u1, v0, z1), p(u1, v1, z1), p(u0, v1, z1)]),
    kiri: poligon([p(u0, v1, z1), p(u1, v1, z1), p(u1, v1, z0), p(u0, v1, z0)]),
    kanan: poligon([p(u1, v0, z1), p(u1, v1, z1), p(u1, v1, z0), p(u1, v0, z0)]),
  };
}

/** Bidang tegak pada v tetap (dinding belakang kanan). */
export function bidangV(
  p: Proyeksi,
  v: number,
  u0: number,
  u1: number,
  z0: number,
  z1: number,
): string {
  return poligon([p(u0, v, z0), p(u1, v, z0), p(u1, v, z1), p(u0, v, z1)]);
}

/** Bidang tegak pada u tetap (dinding belakang kiri). */
export function bidangU(
  p: Proyeksi,
  u: number,
  v0: number,
  v1: number,
  z0: number,
  z1: number,
): string {
  return poligon([p(u, v0, z0), p(u, v1, z0), p(u, v1, z1), p(u, v0, z1)]);
}

/** Bidang datar di lantai. */
export function lantai(p: Proyeksi, u0: number, u1: number, v0: number, v1: number, z = 0): string {
  return poligon([p(u0, v0, z), p(u1, v0, z), p(u1, v1, z), p(u0, v1, z)]);
}
