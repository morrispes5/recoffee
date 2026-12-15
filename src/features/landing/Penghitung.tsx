import { animate, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { TOTAL_MEJA } from '../../lib/meja';
import { LABEL_KATEGORI } from '../../types/domain';
import { useMenu } from '../menu/hooks';
import { WADAH } from './Dasar';

/** Angka yang menghitung naik (atau turun) sekali saat masuk layar. */
function Angka({ nilai, dari = 0 }: { nilai: number; dari?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const terlihat = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const kurangi = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !terlihat) return;
    if (kurangi) {
      el.textContent = String(nilai);
      return;
    }
    const kontrol = animate(dari, nilai, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = String(Math.round(v));
      },
    });
    return () => kontrol.stop();
  }, [terlihat, nilai, dari, kurangi]);

  return (
    <span ref={ref} aria-label={String(nilai)} className="tabular-nums">
      {dari}
    </span>
  );
}

export function Penghitung() {
  const menuQ = useMenu();
  const jumlahKategori = menuQ.data
    ? new Set(menuQ.data.filter((m) => m.tersedia && !m.diarsipkan).map((m) => m.kategori)).size
    : Object.keys(LABEL_KATEGORI).length;

  const data: { nilai: number; dari?: number; label: string }[] = [
    { nilai: TOTAL_MEJA, label: 'meja siap dipesan' },
    { nilai: jumlahKategori || Object.keys(LABEL_KATEGORI).length, label: 'kategori menu' },
    { nilai: 1, label: 'kali scan QR untuk mulai' },
    { nilai: 0, dari: 12, label: 'antre di kasir' },
  ];

  return (
    <section aria-label="Angka RE:coffee" className="bg-blirik py-16 text-putih sm:py-20">
      <dl className={`${WADAH} grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-10`}>
        {data.map((d) => (
          <div
            key={d.label}
            className="flex flex-col-reverse justify-end border-t border-putih/30 pt-5"
          >
            <dt className="mt-3 text-body-s text-putih/80">{d.label}</dt>
            <dd className="font-display text-hero leading-none">
              <Angka nilai={d.nilai} dari={d.dari} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
