import { cn } from '../../lib/cn';
import { BijiKopi } from './icons/BijiKopi';

type LogoSize = 'sm' | 'md' | 'lg';
type LogoTone = 'gelap' | 'terang';

const UKURAN: Record<LogoSize, { text: string; biji: number }> = {
  sm: { text: 'text-[1.25rem]', biji: 9 },
  md: { text: 'text-display-m', biji: 12 },
  lg: { text: 'text-display-l', biji: 17 },
};

/**
 * Wordmark RE:coffee (PRD 15.7). Titik dua diganti dua biji kopi bertumpuk.
 * `tone="terang"` untuk latar gelap (sidebar admin, section malam).
 */
export function Logo({
  size = 'md',
  tone = 'gelap',
  className,
}: {
  size?: LogoSize;
  tone?: LogoTone;
  className?: string;
}) {
  const { text, biji } = UKURAN[size];
  return (
    <span
      role="img"
      aria-label="RE:coffee"
      className={cn(
        'inline-flex items-center font-display leading-none tracking-tight select-none',
        tone === 'terang' ? 'text-susu' : 'text-tubruk',
        text,
        className,
      )}
    >
      <span aria-hidden="true">RE</span>
      <span
        aria-hidden="true"
        className={cn(
          'mx-[0.08em] inline-flex flex-col items-center gap-[0.02em]',
          tone === 'terang' ? 'text-krema' : 'text-sangrai',
        )}
      >
        <BijiKopi size={biji} filled strokeWidth={2} />
        <BijiKopi size={biji} filled strokeWidth={2} />
      </span>
      <span aria-hidden="true">coffee</span>
    </span>
  );
}
