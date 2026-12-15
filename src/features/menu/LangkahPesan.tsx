import { cn } from '../../lib/cn';

const LANGKAH = [
  { judul: 'Pilih menu', catatan: 'Tambah ke pesanan' },
  { judul: 'Kirim pesanan', catatan: 'Barista mulai meracik' },
  { judul: 'Minta bill', catatan: 'Bayar kalau sudah selesai' },
] as const;

/** Alur tiga langkah di bawah hero (nama aksi sama dengan tombol, PRD 15.10). */
export function LangkahPesan({ className }: { className?: string }) {
  return (
    <ol aria-label="Cara pesan" className={cn('grid grid-cols-3 gap-3 sm:gap-6', className)}>
      {LANGKAH.map(({ judul, catatan }, i) => (
        <li key={judul} className="relative flex flex-col gap-1.5 border-t border-tubruk pt-3">
          <span
            aria-hidden="true"
            className="font-display text-[1.75rem] leading-none text-krema italic tabular-nums"
          >
            {String(i + 1).padStart(2, '0')}
          </span>
          <span className="text-body-s leading-tight font-semibold sm:text-body">{judul}</span>
          <span className="hidden text-body-s text-ampas sm:block">{catatan}</span>
        </li>
      ))}
    </ol>
  );
}
