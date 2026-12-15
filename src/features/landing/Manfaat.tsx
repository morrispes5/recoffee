import { Coffee } from '@phosphor-icons/react';
import { BijiG } from '../../components/brand/ilustrasi';
import { MANFAAT } from './data';
import { LabelBagian, Reveal, WADAH } from './Dasar';

export function Manfaat() {
  return (
    <section aria-labelledby="judul-manfaat" className="bg-tegel py-24 sm:py-32 lg:py-40">
      <div className={WADAH}>
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <LabelBagian nomor="02" nama="Manfaat" className="text-ampas" />
          </Reveal>
          <Reveal className="lg:col-span-7">
            <h2 id="judul-manfaat" className="font-display text-display-xl text-balance">
              Secangkir yang <em className="text-blirik">layak</em> dinikmati, dengan takaran wajar.
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-besar bg-malam p-8 text-susu sm:p-10">
              <svg
                viewBox="-60 -60 120 120"
                aria-hidden="true"
                focusable="false"
                className="pointer-events-none absolute -right-10 -bottom-10 size-56 opacity-60"
              >
                <BijiG rotate={35} scale={2.6} tone="sangrai" garis="var(--color-krema)" />
              </svg>
              <p className="label-kecil text-krema">Batas harian</p>
              <p className="mt-6 font-display text-hero leading-none tabular-nums">
                400<span className="ml-2 text-display-m text-krema italic">mg kafein</span>
              </p>
              <p className="mt-6 max-w-[30ch] text-body-l text-susu/85">
                Per hari untuk orang dewasa yang sehat, kira-kira empat sampai lima cangkir kopi
                seduh. Rujukannya dari FDA.
              </p>
              <p className="relative mt-8 flex items-start gap-2 text-body-s text-susu/70">
                <Coffee size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-krema" />
                Sedang hamil, menyusui, atau punya kondisi kesehatan tertentu? Tanyakan ke dokter.
              </p>
            </div>
          </Reveal>

          <ul className="flex flex-col lg:col-span-7">
            {MANFAAT.map((b, i) => (
              <Reveal key={b.judul} delay={i * 0.08}>
                <li className="grid grid-cols-[auto_1fr] gap-x-5 border-t border-batas/60 py-8 first:border-t-0 first:pt-0 sm:gap-x-8">
                  <span className="grid size-14 place-items-center rounded-full bg-putih text-blirik shadow-lembut">
                    <b.ikon size={28} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-display-m">{b.judul}</h3>
                    <p className="mt-2 max-w-[48ch] text-ampas">{b.teks}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
