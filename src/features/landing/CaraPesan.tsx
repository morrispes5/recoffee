import { CARA_PESAN } from './data';
import { LabelBagian, Reveal, RevealLi, WADAH } from './Dasar';

export function CaraPesan() {
  return (
    <section
      id="cara-pesan"
      aria-labelledby="judul-cara"
      className="scroll-mt-16 py-24 sm:py-32 lg:py-40"
    >
      <div className={WADAH}>
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <LabelBagian nomor="06" nama="Cara pesan" className="text-ampas" />
          </Reveal>
          <Reveal className="lg:col-span-9">
            <h2 id="judul-cara" className="font-display text-display-xl text-balance">
              Tiga langkah, <em className="text-blirik">tanpa</em> menunggu kasir.
            </h2>
          </Reveal>
        </div>

        <ol className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-3 lg:gap-8 lg:pl-[25%] xl:pl-0">
          {CARA_PESAN.map((l, i) => (
            <RevealLi key={l.judul} delay={i * 0.1} className="relative">
              <div className="flex items-center gap-4">
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-blirik font-display text-display-m text-putih tabular-nums">
                  {i + 1}
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-garis" />
                <l.ikon size={28} aria-hidden="true" className="shrink-0 text-ampas" />
              </div>
              <h3 className="mt-6 font-display text-display-m">{l.judul}</h3>
              <p className="mt-2 max-w-[34ch] text-ampas">{l.teks}</p>
            </RevealLi>
          ))}
        </ol>
      </div>
    </section>
  );
}
