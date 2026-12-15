import { FAKTA, type GayaFakta } from './data';
import { LabelBagian, Reveal, RevealLi, WADAH } from './Dasar';
import { cn } from '../../lib/cn';

const GAYA: Record<GayaFakta, { kartu: string; angka: string; teks: string }> = {
  terang: { kartu: 'bg-putih border border-garis', angka: 'text-krema', teks: 'text-ampas' },
  gelap: { kartu: 'bg-tubruk text-susu', angka: 'text-krema', teks: 'text-susu/80' },
  krema: {
    kartu: 'bg-krema/35 border border-krema/60',
    angka: 'text-sangrai',
    teks: 'text-sangrai',
  },
};

export function Fakta() {
  return (
    <section
      id="fakta"
      aria-labelledby="judul-fakta"
      className="scroll-mt-16 bg-tegel py-24 sm:py-32 lg:py-40"
    >
      <div className={WADAH}>
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <LabelBagian nomor="05" nama="Fakta kopi" className="text-ampas" />
          </Reveal>
          <Reveal className="lg:col-span-8">
            <h2 id="judul-fakta" className="font-display text-display-xl text-balance">
              Delapan hal yang mungkin belum kamu tahu dari{' '}
              <em className="text-blirik">secangkir</em> kopi.
            </h2>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-5">
          {FAKTA.map((f, i) => {
            const g = GAYA[f.gaya];
            return (
              <RevealLi
                key={f.judul}
                delay={(i % 4) * 0.07}
                className={cn(f.lebar && 'sm:col-span-2')}
              >
                <article
                  className={cn(
                    'flex h-full min-h-[15rem] flex-col justify-between rounded-kartu p-6 transition-transform duration-500 ease-premium hover:-translate-y-1.5 hover:rotate-[-0.4deg] sm:p-8',
                    g.kartu,
                  )}
                >
                  <span className={cn('font-display text-display-xl italic tabular-nums', g.angka)}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="mt-8">
                    <h3 className="font-display text-display-m text-balance">{f.judul}</h3>
                    <p className={cn('mt-2 max-w-[52ch]', g.teks)}>{f.teks}</p>
                  </div>
                </article>
              </RevealLi>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
