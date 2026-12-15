import { ALASAN } from './data';
import { LabelBagian, Reveal, RevealLi, WADAH } from './Dasar';

export function Kenapa() {
  return (
    <section aria-labelledby="judul-kenapa" className="py-24 sm:py-32 lg:py-40">
      <div className={WADAH}>
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <LabelBagian nomor="01" nama="Kenapa RE:coffee" className="text-ampas" />
          </Reveal>
          <Reveal className="lg:col-span-9">
            <h2 id="judul-kenapa" className="font-display text-display-xl text-balance">
              Biji dipilih pelan-pelan, <em className="text-blirik">pesannya</em> tanpa antre.
            </h2>
          </Reveal>
        </div>

        <ol className="mt-16 lg:mt-24">
          {ALASAN.map((a, i) => (
            <RevealLi
              key={a.judul}
              delay={0.05}
              className="group grid items-start gap-4 border-t border-garis py-8 last:border-b lg:grid-cols-12 lg:gap-6 lg:py-10"
            >
              <span className="font-display text-display-xl text-krema italic tabular-nums transition-transform duration-500 ease-premium group-hover:translate-x-2 lg:col-span-3">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display text-display-m lg:col-span-4">{a.judul}</h3>
              <p className="max-w-[46ch] text-ampas lg:col-span-4">{a.teks}</p>
              <span className="text-blirik lg:col-span-1 lg:justify-self-end">
                <a.ikon size={32} aria-hidden="true" />
              </span>
            </RevealLi>
          ))}
        </ol>
      </div>
    </section>
  );
}
