import { ArrowRight } from '@phosphor-icons/react';
import { BijiG } from '../../components/brand/ilustrasi';
import { buttonClass } from '../../components/ui';
import { Reveal, WADAH } from './Dasar';
import { keKotakPesan } from './scroll';

export function CtaAkhir() {
  return (
    <section
      aria-labelledby="judul-cta"
      className="butiran relative overflow-hidden bg-malam py-28 text-susu [--opasitas-butiran:0.5] sm:py-36 lg:py-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-1/3 -right-1/4 size-[60rem] rounded-full bg-sangrai/50 blur-3xl"
      />
      <svg
        viewBox="-60 -60 120 120"
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none absolute right-[-3rem] bottom-[-3rem] size-72 opacity-40 sm:size-96"
      >
        <BijiG rotate={30} scale={2.6} tone="sangrai" garis="var(--color-krema)" />
      </svg>
      <div className={`${WADAH} relative`}>
        <Reveal>
          <h2 id="judul-cta" className="max-w-[16ch] font-display text-hero text-balance">
            Duduk dulu, <em className="text-krema">sisanya</em> dari HP.
          </h2>
          <p className="mt-8 max-w-[44ch] text-body-l text-susu/80">
            Masukkan nomor mejamu, pilih menu, dan barista mulai meracik.
          </p>
          <button
            type="button"
            onClick={keKotakPesan}
            className={`${buttonClass('secondary')} mt-10 min-h-14! px-8! text-body-l!`}
          >
            Pesan sekarang
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
