import { m } from 'motion/react';
import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

/** Lebar konten landing: sama di semua section supaya garis kiri-kanan rapi. */
export const WADAH = 'mx-auto w-full max-w-situs px-5 sm:px-8 lg:px-12';

const EASE = [0.22, 1, 0.36, 1] as const;

/** Muncul sekali saat masuk layar: naik pelan sambil memudar masuk. */
export function Reveal({
  children,
  className,
  delay = 0,
  jarak = 20,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  jarak?: number;
}) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: jarak }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </m.div>
  );
}

export function RevealLi({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <m.li
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </m.li>
  );
}

/** Label bagian bernomor, contoh "02 / Alasan". */
export function LabelBagian({
  nomor,
  nama,
  className,
}: {
  nomor: string;
  nama: string;
  className?: string;
}) {
  return (
    <p className={cn('label-kecil flex items-center gap-3', className)}>
      <span className="tabular-nums">{nomor}</span>
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-50" />
      <span>{nama}</span>
    </p>
  );
}
