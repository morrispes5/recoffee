import { useState } from 'react';
import { formatRupiah } from '../../lib/format';

/** Empat sudut bingkai pemindai QR, digambar tangan. */
function SudutBingkai() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      className="pointer-events-none absolute inset-0 size-full text-tubruk"
    >
      <path d="M2 18V8a6 6 0 0 1 6-6h10" />
      <path d="M82 2h10a6 6 0 0 1 6 6v10" />
      <path d="M98 82v10a6 6 0 0 1-6 6H82" />
      <path d="M18 98H8a6 6 0 0 1-6-6V82" />
    </svg>
  );
}

/**
 * Panel QRIS statis (FR-09). Gambar `public/qris.png` disediakan pemilik (sudah dipotong tanpa
 * nama, alamat, NMID). Bila file belum ada, tampil kotak penanda, bukan QR palsu.
 */
export function QrisPanel({ total }: { total: number }) {
  const [gagal, setGagal] = useState(false);
  return (
    <section
      aria-labelledby="judul-qris"
      className="flex flex-col items-center gap-5 rounded-kartu border border-garis bg-putih px-5 py-7 text-center shadow-lembut"
    >
      <h2 id="judul-qris" className="font-display text-display-m tracking-tight">
        Bayar pakai QRIS
      </h2>
      <div className="relative w-full max-w-[300px] p-5">
        <SudutBingkai />
        {gagal ? (
          <div className="grid aspect-square w-full place-items-center rounded-ui bg-tegel px-6 text-body-s text-ampas">
            Gambar QRIS belum dipasang. Tempel file public/qris.png.
          </div>
        ) : (
          <img
            src="/qris.png"
            alt="Kode QRIS RE:coffee"
            width={280}
            height={280}
            className="h-auto w-full"
            onError={() => setGagal(true)}
          />
        )}
      </div>
      <div className="w-full border-t border-dashed border-batas/60 pt-4">
        <p className="text-body-s text-ampas">Nominal yang dibayar</p>
        <p className="font-display text-display-l tabular-nums">{formatRupiah(total)}</p>
      </div>
      <ol className="flex w-full max-w-[34ch] flex-col gap-1.5 text-left text-body-s text-ampas">
        <li>1. Scan QRIS di atas.</li>
        <li>2. Masukkan nominal sesuai total.</li>
        <li>3. Tunjukkan bukti ke kasir.</li>
      </ol>
    </section>
  );
}
