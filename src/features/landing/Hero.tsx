import { ArrowRight } from '@phosphor-icons/react';
import { m, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { BijiSvg, CangkirHero, LencanaPutar } from '../../components/brand/ilustrasi';
import { MasukMejaForm } from '../meja/MasukMejaForm';
import { bacaMejaTerakhir } from '../../lib/mejaTerakhir';
import { TOTAL_MEJA } from '../../lib/meja';
import { WADAH } from './Dasar';
import { ID_KOTAK_PESAN } from './scroll';

/** Lapisan yang bergeser lebih lambat/cepat dari halaman saat digulir (parallax). */
function Paralaks({
  progress,
  jarak,
  className,
  children,
}: {
  progress: MotionValue<number>;
  jarak: number;
  className?: string;
  children: ReactNode;
}) {
  const kurangi = useReducedMotion();
  const y = useTransform(progress, [0, 1], [0, kurangi ? 0 : jarak]);
  return (
    <m.div aria-hidden="true" style={{ y }} className={className}>
      {children}
    </m.div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [mejaTerakhir] = useState(bacaMejaTerakhir);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  return (
    <section ref={ref} id="atas" className="relative overflow-x-clip">
      <div
        className={`${WADAH} grid items-center gap-10 pt-8 pb-16 sm:pt-12 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-12 lg:gap-6 lg:py-16`}
      >
        <div className="lg:col-span-7">
          <p className="label-kecil animate-muncul text-blirik">Kopi nusantara, meja kamu</p>
          <h1 className="mt-5 animate-muncul font-display text-hero text-balance [animation-delay:80ms]">
            Kopi pilihan, <em className="text-blirik">langsung</em> ke mejamu.
          </h1>
          <p className="mt-6 max-w-[44ch] animate-muncul text-body-l text-ampas [animation-delay:160ms]">
            Pilih menu dari HP, barista langsung meracik. Bayar kalau sudah selesai.
          </p>

          <section
            id={ID_KOTAK_PESAN}
            aria-labelledby="judul-masuk-meja"
            className="mt-9 max-w-[30rem] scroll-mt-28 animate-muncul rounded-besar border border-garis bg-putih p-6 shadow-angkat [animation-delay:240ms] sm:p-8"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="label-kecil text-ampas">Pesan dari meja</p>
              <p className="rounded-full bg-tegel px-3 py-1 text-label text-ampas tabular-nums">
                Meja 1 sampai {TOTAL_MEJA}
              </p>
            </div>
            <h2 id="judul-masuk-meja" className="mt-3 font-display text-display-m">
              Duduk di meja berapa?
            </h2>
            <p className="mt-1 text-body-s text-ampas">
              Nomornya ada di stiker QR di atas meja kamu.
            </p>
            <div className="mt-5">
              <MasukMejaForm />
            </div>
            {mejaTerakhir ? (
              <Link
                to={`/meja/${mejaTerakhir}`}
                className="group mt-4 flex min-h-11 items-center justify-between gap-3 rounded-ui bg-tegel px-4 py-3 text-body-s font-semibold transition-colors hover:bg-garis"
              >
                Lanjut ke meja {mejaTerakhir}
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            ) : null}
          </section>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem] animate-muncul [animation-delay:200ms] lg:col-span-5 lg:-mr-8 lg:max-w-none">
          <Paralaks progress={scrollYProgress} jarak={-40}>
            <CangkirHero className="h-auto w-full drop-shadow-lembut" />
          </Paralaks>
          <Paralaks
            progress={scrollYProgress}
            jarak={-120}
            className="absolute -top-2 right-2 sm:right-6"
          >
            <BijiSvg size={64} rotate={-30} tone="sangrai" className="animate-melayang" />
          </Paralaks>
          <Paralaks
            progress={scrollYProgress}
            jarak={90}
            className="absolute bottom-[18%] -left-1 sm:left-2"
          >
            <BijiSvg
              size={44}
              rotate={50}
              tone="tubruk"
              className="animate-melayang [animation-delay:1.2s]"
            />
          </Paralaks>
          <Paralaks
            progress={scrollYProgress}
            jarak={-70}
            className="absolute top-[34%] -right-1 sm:right-0"
          >
            <BijiSvg
              size={34}
              rotate={12}
              tone="krema"
              className="animate-melayang [animation-delay:2.4s]"
            />
          </Paralaks>
          <Paralaks
            progress={scrollYProgress}
            jarak={60}
            className="absolute top-6 left-0 sm:left-4"
          >
            <LencanaPutar className="size-24 sm:size-28" />
          </Paralaks>
        </div>
      </div>
    </section>
  );
}
