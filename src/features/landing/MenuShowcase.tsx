import { ArrowRight } from '@phosphor-icons/react';
import { IkonKategori } from '../../components/brand/icons';
import { buttonClass, Skeleton } from '../../components/ui';
import { formatRupiah } from '../../lib/format';
import { LABEL_KATEGORI, type KategoriMenu, type Menu } from '../../types/domain';
import { useMenu } from '../menu/hooks';
import { LabelBagian, Reveal, WADAH } from './Dasar';
import { keKotakPesan } from './scroll';

const URUTAN: KategoriMenu[] = ['kopi', 'non_kopi', 'makanan', 'camilan'];

function Kartu({ item }: { item: Menu }) {
  return (
    <li className="flex min-h-[14rem] w-[15.5rem] shrink-0 snap-start flex-col justify-between rounded-kartu border border-garis bg-putih p-5 shadow-lembut transition-[transform,box-shadow] duration-300 ease-premium hover:-translate-y-1 hover:shadow-angkat sm:w-[17rem]">
      <div>
        <span className="grid size-11 place-items-center rounded-full bg-tegel text-blirik">
          <IkonKategori kategori={item.kategori} size={24} />
        </span>
        <h4 className="mt-4 font-display text-display-m text-balance">{item.nama}</h4>
        {item.deskripsi ? (
          <p className="mt-2 line-clamp-2 text-body-s text-ampas">{item.deskripsi}</p>
        ) : null}
      </div>
      <p className="mt-5 border-t border-dotted border-batas pt-3 font-semibold tabular-nums">
        {formatRupiah(item.harga)}
      </p>
    </li>
  );
}

/** Menu hidup dari database, dikelompokkan per kategori dalam rel yang bisa digeser. */
export function MenuShowcase() {
  const menuQ = useMenu();
  const tersedia = (menuQ.data ?? []).filter((m) => m.tersedia && !m.diarsipkan);
  const kelompok = URUTAN.map((k) => ({
    kategori: k,
    item: tersedia.filter((m) => m.kategori === k),
  })).filter((g) => g.item.length > 0);

  return (
    <section
      id="menu"
      aria-labelledby="judul-menu"
      className="scroll-mt-16 py-24 sm:py-32 lg:py-40"
    >
      <div className={WADAH}>
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <LabelBagian nomor="04" nama="Menu" className="text-ampas" />
          </Reveal>
          <Reveal className="lg:col-span-6">
            <h2 id="judul-menu" className="font-display text-display-xl text-balance">
              Yang bisa kamu pesan <em className="text-blirik">hari ini</em>.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-3 lg:justify-self-end">
            <button type="button" onClick={keKotakPesan} className={buttonClass('primary')}>
              Pesan dari meja
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </Reveal>
        </div>

        {menuQ.isPending ? (
          <Skeleton lines={5} label="Memuat menu" className="mt-14" />
        ) : menuQ.isError ? (
          <p role="alert" className="mt-14 text-ampas">
            Menu belum bisa dimuat. Coba muat ulang halaman, atau masukkan nomor meja untuk melihat
            menu.
          </p>
        ) : kelompok.length === 0 ? (
          <p className="mt-14 text-ampas">Belum ada menu yang tersedia saat ini.</p>
        ) : (
          <div className="mt-14 flex flex-col gap-14 lg:mt-20">
            {kelompok.map((g, gi) => (
              <Reveal key={g.kategori} delay={gi * 0.04}>
                <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
                  <div className="flex items-baseline justify-between gap-4 lg:col-span-3 lg:block">
                    <h3 className="font-display text-display-l">{LABEL_KATEGORI[g.kategori]}</h3>
                    <p className="text-body-s text-ampas tabular-nums lg:mt-2">
                      {g.item.length} menu
                    </p>
                  </div>
                  <div className="-mx-5 min-w-0 sm:-mx-8 lg:col-span-9 lg:mx-0">
                    <ul
                      tabIndex={0}
                      aria-label={`Daftar ${LABEL_KATEGORI[g.kategori]}, geser ke samping`}
                      className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pt-1 pb-6 sm:px-8 lg:px-1 [scrollbar-color:var(--color-batas)_transparent] [scrollbar-width:thin]"
                    >
                      {g.item.map((item) => (
                        <Kartu key={item.id} item={item} />
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
