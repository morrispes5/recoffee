import { AntrianList } from '../features/admin-antrian/AntrianList';

/** `/admin/antrian` Antrian pesanan (PRD 16.8). */
export default function AdminAntrianPage() {
  return (
    <section className="flex flex-col gap-8">
      <div className="animate-muncul">
        <h1 className="font-display text-display-l">Antrian pesanan</h1>
        <p className="mt-2 max-w-[60ch] text-ampas">
          Urut dari yang terlama. Kartu bergaris hijau adalah pesanan baru; pesanan yang sudah
          diantar hilang dari daftar.
        </p>
      </div>
      <AntrianList />
    </section>
  );
}
