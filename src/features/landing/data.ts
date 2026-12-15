import type { Icon } from '@phosphor-icons/react';
import {
  CookingPot,
  Fire,
  Hash,
  Heartbeat,
  Leaf,
  Lightning,
  Plant,
  QrCode,
  Receipt,
  Scales,
  Users,
} from '@phosphor-icons/react';

export const ASAL_DAN_KATA = [
  'Gayo',
  'Toraja',
  'Kintamani',
  'Flores Bajawa',
  'Java Preanger',
  'Espresso',
  'Manual brew',
  'Susu oat',
];

export const TAUTAN_HEADER = [
  { href: '#menu', label: 'Menu' },
  { href: '#proses', label: 'Proses' },
  { href: '#fakta', label: 'Fakta' },
];

export const ALASAN: { ikon: Icon; judul: string; teks: string }[] = [
  {
    ikon: Plant,
    judul: 'Biji single origin Nusantara',
    teks: 'Biji datang dari satu daerah, jadi karakter tiap daerah terasa jelas di cangkir.',
  },
  {
    ikon: Fire,
    judul: 'Disangrai kecil-kecilan',
    teks: 'Sangrai dalam jumlah kecil supaya aroma tetap segar dan tingkat sangrai terjaga.',
  },
  {
    ikon: QrCode,
    judul: 'Pesan dari meja, tanpa antre',
    teks: 'Scan QR di meja atau ketik nomornya, pilih menu dari HP. Barista langsung meracik.',
  },
  {
    ikon: Receipt,
    judul: 'Bayar di akhir',
    teks: 'Semua pesanan tercatat di satu bill. Minta bill kalau sudah selesai, bayar lewat QRIS atau di kasir.',
  },
];

export const MANFAAT: { ikon: Icon; judul: string; teks: string }[] = [
  {
    ikon: Lightning,
    judul: 'Membantu fokus',
    teks: 'Kafein membantu kewaspadaan dan konsentrasi, terutama saat mulai mengantuk.',
  },
  {
    ikon: Leaf,
    judul: 'Kaya polifenol',
    teks: 'Kopi mengandung antioksidan jenis polifenol, termasuk asam klorogenat.',
  },
  {
    ikon: Users,
    judul: 'Jeda yang menyenangkan',
    teks: 'Ngopi sering jadi alasan berhenti sebentar: ngobrol, rapat kecil, atau diam menikmati aroma.',
  },
];

export const LANGKAH_PROSES: { judul: string; teks: string; ikon: Icon }[] = [
  {
    judul: 'Panen',
    teks: 'Ceri kopi dipetik saat merah matang, dipilih satu per satu supaya buah mentah tidak ikut.',
    ikon: Plant,
  },
  {
    judul: 'Sortir',
    teks: 'Biji yang cacat atau pecah dipisahkan. Hasilnya lebih bersih dan rasanya lebih seragam.',
    ikon: Scales,
  },
  {
    judul: 'Sangrai',
    teks: 'Biji hijau dipanaskan sampai cokelat. Aroma dan rasa terbentuk di sini, jadi suhu dan waktu dijaga.',
    ikon: Fire,
  },
  {
    judul: 'Seduh',
    teks: 'Bubuk kopi bertemu air panas pelan-pelan. Takaran dan suhu menentukan hasil di cangkir.',
    ikon: Heartbeat,
  },
  {
    judul: 'Sajikan',
    teks: 'Dari bar langsung diantar ke mejamu, selagi masih panas dan harum.',
    ikon: CookingPot,
  },
];

export type GayaFakta = 'terang' | 'gelap' | 'krema';

export const FAKTA: { judul: string; teks: string; lebar: boolean; gaya: GayaFakta }[] = [
  {
    judul: 'Biji kopi adalah biji buah',
    teks: 'Kopi berasal dari biji di dalam ceri kopi. Ceri dipetik, bijinya dikeluarkan, dikeringkan, lalu disangrai.',
    lebar: true,
    gaya: 'gelap',
  },
  {
    judul: 'Dua biji per ceri',
    teks: 'Satu ceri biasanya berisi dua biji. Kalau hanya ada satu biji bulat, namanya peaberry.',
    lebar: false,
    gaya: 'terang',
  },
  {
    judul: 'Robusta lebih berkafein',
    teks: 'Robusta umumnya berkafein sekitar dua kali Arabika.',
    lebar: false,
    gaya: 'terang',
  },
  {
    judul: 'Arabika dari Ethiopia',
    teks: 'Arabika berasal dari dataran tinggi Ethiopia. Cerita penggembala Kaldi hanyalah legenda.',
    lebar: false,
    gaya: 'krema',
  },
  {
    judul: 'Indonesia produsen besar',
    teks: 'Indonesia termasuk empat besar produsen kopi dunia, dengan banyak daerah penghasil yang rasanya khas.',
    lebar: true,
    gaya: 'terang',
  },
  {
    judul: 'Asal kata java',
    teks: 'Sebutan "java" untuk kopi berasal dari Pulau Jawa.',
    lebar: false,
    gaya: 'terang',
  },
  {
    judul: 'Kopi luwak',
    teks: 'Kopi luwak berasal dari Indonesia: biji yang sebelumnya dimakan dan dikeluarkan lagi oleh luwak.',
    lebar: true,
    gaya: 'krema',
  },
  {
    judul: 'Menyerbuk sendiri',
    teks: 'Arabika sebagian besar menyerbuk sendiri. Robusta tidak, ia butuh serbuk sari dari tanaman lain.',
    lebar: true,
    gaya: 'gelap',
  },
];

export const CARA_PESAN: { ikon: Icon; judul: string; teks: string }[] = [
  {
    ikon: Hash,
    judul: 'Masukkan nomor meja',
    teks: 'Ketik nomor di atas, atau scan QR yang ada di mejamu.',
  },
  {
    ikon: CookingPot,
    judul: 'Pilih menu, kirim pesanan',
    teks: 'Masuk dengan Google sekali, pesanan tercatat atas namamu.',
  },
  {
    ikon: Receipt,
    judul: 'Minta bill',
    teks: 'Bayar kalau sudah selesai, pakai QRIS atau di kasir.',
  },
];
