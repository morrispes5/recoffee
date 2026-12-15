import { m, useMotionValueEvent, useScroll } from 'motion/react';
import { useRef, useState } from 'react';
import { AdeganProses } from '../../components/brand/ilustrasi';
import { cn } from '../../lib/cn';
import { LANGKAH_PROSES } from './data';
import { LabelBagian, Reveal, RevealLi, WADAH } from './Dasar';

/** Desktop: satu ilustrasi lengket berganti adegan mengikuti scroll. */
function ProsesLengket() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [aktif, setAktif] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (v) =>
    setAktif(
      Math.min(LANGKAH_PROSES.length - 1, Math.max(0, Math.floor(v * LANGKAH_PROSES.length))),
    ),
  );

  return (
    <div ref={ref} className="hidden h-[440vh] lg:block">
      <div className="sticky top-0 flex h-dvh items-center pt-16">
        <div className={`${WADAH} grid grid-cols-12 items-center gap-10`}>
          <div className="col-span-5">
            <LabelBagian nomor="03" nama="Proses" className="text-krema" />
            <h2 className="mt-6 font-display text-display-xl text-balance">
              Dari biji ke <em className="text-krema">cangkir</em>.
            </h2>
            <ol className="mt-10">
              {LANGKAH_PROSES.map((l, i) => {
                const hidup = i === aktif;
                return (
                  <li
                    key={l.judul}
                    aria-current={hidup ? 'step' : undefined}
                    className={cn(
                      'border-t border-susu/15 py-4 transition-opacity duration-500',
                      hidup ? 'opacity-100' : 'opacity-40',
                    )}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="w-8 font-display text-body-l text-krema italic tabular-nums">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-display text-display-m">{l.judul}</h3>
                    </div>
                    <div
                      className={cn(
                        'grid transition-[grid-template-rows] duration-500 ease-premium',
                        hidup ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                      )}
                    >
                      <p className="overflow-hidden pl-12 text-susu/80">
                        <span className="block pt-2">{l.teks}</span>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
          <div className="relative col-span-7">
            <AdeganProses
              progress={scrollYProgress}
              className="mx-auto h-auto max-h-[calc(100dvh-9rem)] w-full max-w-[34rem]"
            />
          </div>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-susu/10">
          <m.div className="h-full origin-left bg-lampu" style={{ scaleX: scrollYProgress }} />
        </div>
      </div>
    </div>
  );
}

/** HP dan tablet: daftar langkah vertikal sederhana. */
function ProsesDaftar() {
  return (
    <div className={`${WADAH} py-24 sm:py-32 lg:hidden`}>
      <Reveal>
        <LabelBagian nomor="03" nama="Proses" className="text-krema" />
        <h2 className="mt-6 font-display text-display-xl text-balance">
          Dari biji ke <em className="text-krema">cangkir</em>.
        </h2>
      </Reveal>
      <ol className="mt-12 grid gap-x-10 sm:grid-cols-2">
        {LANGKAH_PROSES.map((l, i) => (
          <RevealLi key={l.judul} className="border-t border-susu/15 py-7">
            <div className="flex items-center justify-between">
              <span className="font-display text-display-l text-krema italic tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
              <l.ikon size={28} aria-hidden="true" className="text-krema" />
            </div>
            <h3 className="mt-3 font-display text-display-m">{l.judul}</h3>
            <p className="mt-2 text-susu/80">{l.teks}</p>
          </RevealLi>
        ))}
      </ol>
    </div>
  );
}

export function Proses() {
  return (
    <section
      id="proses"
      aria-label="Dari biji ke cangkir"
      className="scroll-mt-16 bg-malam text-susu"
    >
      <ProsesLengket />
      <ProsesDaftar />
    </section>
  );
}
