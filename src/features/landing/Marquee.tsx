import type { CSSProperties } from 'react';
import { BijiKopi } from '../../components/brand/icons';
import { ASAL_DAN_KATA } from './data';

const GAYA = { '--durasi-marquee': '44s' } as CSSProperties;

function Deret() {
  return (
    <div className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
      {ASAL_DAN_KATA.map((kata) => (
        <span key={kata} className="flex items-center gap-8 sm:gap-12">
          <span className="font-display text-display-l whitespace-nowrap italic">{kata}</span>
          <BijiKopi size={22} className="shrink-0 text-krema" />
        </span>
      ))}
    </div>
  );
}

/** Pita berjalan asal biji dan jenis seduhan; berhenti saat disorot. */
export function Marquee() {
  return (
    <section
      aria-label="Asal biji dan cara seduh"
      className="overflow-hidden bg-tubruk py-6 text-susu sm:py-8"
    >
      <p className="sr-only">{ASAL_DAN_KATA.join(', ')}</p>
      <div
        aria-hidden="true"
        style={GAYA}
        className="flex w-max animate-marquee hover:[animation-play-state:paused]"
      >
        <Deret />
        <Deret />
      </div>
    </section>
  );
}
