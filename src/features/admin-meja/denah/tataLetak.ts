export type JenisMeja = 'counter' | 'bulat' | 'kotak' | 'komunal' | 'lounge';

export interface TataMeja {
  nomor: number;
  u: number;
  v: number;
  jenis: JenisMeja;
  /** Jumlah kursi di denah; dibatasi oleh `kapasitas` dari database bila lebih kecil. */
  kursi: number;
  /** Tambahan tinggi chip (negatif = naik). Dipakai selang-seling supaya chip tetangga tidak bertumpuk. */
  angkat: number;
}

export interface ProfilMeja {
  /** Setengah panjang meja pada sumbu u dan v (unit lantai). */
  hu: number;
  hv: number;
  /** Tinggi permukaan meja dan dudukan kursi. */
  tinggi: number;
  dudukan: number;
  bentuk: 'bulat' | 'kotak' | 'balok';
  /** Arah kursi (du, dv), urut dari yang paling dulu terisi. */
  arah: ReadonlyArray<readonly [number, number]>;
  sandaran: boolean;
}

export const PROFIL: Record<JenisMeja, ProfilMeja> = {
  counter: {
    hu: 0.7,
    hv: 0.5,
    tinggi: 1.0,
    dudukan: 0.7,
    bentuk: 'balok',
    arah: [[0, 1]],
    sandaran: false,
  },
  bulat: {
    hu: 0.6,
    hv: 0.6,
    tinggi: 0.78,
    dudukan: 0.45,
    bentuk: 'bulat',
    arah: [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ],
    sandaran: true,
  },
  kotak: {
    hu: 0.65,
    hv: 0.65,
    tinggi: 0.78,
    dudukan: 0.45,
    bentuk: 'kotak',
    arah: [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ],
    sandaran: true,
  },
  komunal: {
    hu: 0.7,
    hv: 0.85,
    tinggi: 0.8,
    dudukan: 0.45,
    bentuk: 'kotak',
    arah: [
      [0, 1],
      [0, -1],
    ],
    sandaran: false,
  },
  lounge: {
    hu: 0.5,
    hv: 0.5,
    tinggi: 0.4,
    dudukan: 0.35,
    bentuk: 'bulat',
    arah: [
      [0, 1],
      [0, -1],
    ],
    sandaran: true,
  },
};

const ANGKAT = -60;

function baris(
  awal: number,
  jenis: JenisMeja,
  kursi: number,
  v: number,
  us: readonly number[],
  selangSeling = false,
  dasar = 0,
): TataMeja[] {
  return us.map((u, i) => ({
    nomor: awal + i,
    u,
    v,
    jenis,
    kursi,
    angkat: dasar + (selangSeling && i % 2 === 1 ? ANGKAT : 0),
  }));
}

/** 28 meja: meja counter di jendela, meja bulat, meja kotak, meja komunal, sudut lounge. */
export const TATA_MEJA: readonly TataMeja[] = [
  // Chip meja jendela dinaikkan 40 lagi supaya tidak menabrak chip baris meja bulat di depannya.
  ...baris(1, 'counter', 1, 1.0, [3.0, 4.4, 5.8, 7.2, 8.6], true, -40),
  ...baris(6, 'bulat', 2, 3.8, [2.0, 4.0, 6.0, 8.0, 10.2, 12.2, 14.2], true),
  ...baris(13, 'kotak', 4, 6.2, [2.8, 5.0, 7.2, 9.4, 11.6, 13.8]),
  ...baris(19, 'kotak', 4, 8.9, [4.6, 6.9, 9.2]),
  ...baris(22, 'komunal', 2, 9.0, [11.4, 12.8, 14.2, 15.6], true),
  { nomor: 26, u: 2.4, v: 7.8, jenis: 'lounge', kursi: 2, angkat: 0 },
  { nomor: 27, u: 2.4, v: 9.8, jenis: 'lounge', kursi: 2, angkat: 0 },
  { nomor: 28, u: 16.0, v: 6.2, jenis: 'bulat', kursi: 2, angkat: 0 },
];

export interface TataTanaman {
  u: number;
  v: number;
  skala: number;
}

export const TATA_TANAMAN: readonly TataTanaman[] = [
  { u: 0.9, v: 5.0, skala: 1.5 },
  { u: 9.3, v: 0.6, skala: 0.8 },
  { u: 16.5, v: 2.8, skala: 1.0 },
  { u: 16.6, v: 0.9, skala: 1.3 },
];
