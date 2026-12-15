import { ChartBar } from '@phosphor-icons/react';
import { formatRupiah } from '../../lib/format';
import type { MenuTerlaris } from './api';

/** Lima menu terlaris hari ini sebagai daftar peringkat dengan batang relatif terhadap teratas. */
export function Terlaris({ data }: { data: MenuTerlaris[] }) {
  if (data.length === 0) {
    return (
      <p className="flex items-center gap-3 rounded-ui bg-tegel px-4 py-4 text-body-s text-ampas">
        <ChartBar size={20} aria-hidden="true" />
        Belum ada pesanan hari ini.
      </p>
    );
  }
  const maks = data[0]?.qty ?? 1;
  return (
    <ol className="flex flex-col divide-y divide-garis">
      {data.map((m, i) => (
        <li
          key={m.nama_menu}
          className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 py-4 first:pt-0 last:pb-0"
        >
          <span
            aria-hidden="true"
            className="font-display text-[1.75rem] leading-none text-ampas tabular-nums"
          >
            {i + 1}
          </span>
          <div className="flex min-w-0 flex-col gap-2">
            <div className="flex items-baseline justify-between gap-3">
              <span className="truncate font-semibold">
                <span className="sr-only">Peringkat {i + 1}: </span>
                {m.nama_menu}
              </span>
              <span className="shrink-0 text-body-s text-ampas tabular-nums">
                {m.qty} porsi, {formatRupiah(m.omzet)}
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-tegel" aria-hidden="true">
              <div
                className="h-full origin-left animate-tumbuh rounded-full bg-blirik"
                style={{
                  width: `${Math.max(6, (m.qty / maks) * 100)}%`,
                  animationDelay: `${i * 80}ms`,
                }}
              />
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
