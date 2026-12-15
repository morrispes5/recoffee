import { ArrowRight } from '@phosphor-icons/react';
import { m } from 'motion/react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { cn } from '../../lib/cn';
import { formatRupiah } from '../../lib/format';
import { useCountUp } from '../../lib/useCountUp';

type Tone = 'netral' | 'blirik' | 'lampu';

const IKON_TONE: Record<Tone, string> = {
  netral: 'bg-tegel text-tubruk',
  blirik: 'bg-blirik text-putih',
  lampu: 'bg-lampu text-tubruk',
};

const AKSEN: Record<Tone, string> = {
  netral: 'bg-krema',
  blirik: 'bg-blirik',
  lampu: 'bg-lampu',
};

/** Kartu angka utama di dasbor kasir; angka berjalan saat berubah. */
export function StatCard({
  label,
  nilai,
  rupiah = false,
  ikon,
  keterangan,
  tone = 'netral',
  to,
  delay = 0,
  sorot = false,
}: {
  label: string;
  nilai: number;
  rupiah?: boolean;
  ikon: ReactNode;
  keterangan: ReactNode;
  tone?: Tone;
  to?: string;
  delay?: number;
  /** Beri sorotan lampu (berpendar), misalnya saat ada meja yang menunggu bill. */
  sorot?: boolean;
}) {
  const tampil = useCountUp(nilai);
  return (
    <m.article
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      style={{ animationDelay: `${delay}ms` }}
      className={cn(
        'animate-muncul relative flex flex-col gap-5 overflow-hidden rounded-kartu border bg-putih p-5 shadow-lembut transition-[border-color,box-shadow] duration-300',
        sorot ? 'border-lampu shadow-[0_18px_40px_-18px_var(--color-lampu)]' : 'border-garis/80',
      )}
    >
      <span
        aria-hidden="true"
        className={cn('absolute inset-x-5 top-0 h-[3px] rounded-b-full', AKSEN[tone])}
      />
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-body-s font-semibold text-ampas">{label}</h2>
        <span
          aria-hidden="true"
          className={cn('grid size-11 place-items-center rounded-ui', IKON_TONE[tone])}
        >
          {ikon}
        </span>
      </div>
      <p className="font-display text-display-l leading-none tabular-nums" aria-live="polite">
        {rupiah ? formatRupiah(tampil) : tampil}
      </p>
      <div className="mt-auto flex items-end justify-between gap-3 text-body-s text-ampas">
        <span>{keterangan}</span>
        {to ? (
          <Link
            to={to}
            aria-label={`Buka ${label.toLowerCase()}`}
            className="group grid size-10 shrink-0 place-items-center rounded-full border border-garis text-tubruk transition-colors hover:border-tubruk hover:bg-tegel"
          >
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        ) : null}
      </div>
    </m.article>
  );
}
