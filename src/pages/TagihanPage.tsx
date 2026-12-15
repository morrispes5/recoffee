import { ArrowLeft } from '@phosphor-icons/react';
import { Link, useParams } from 'react-router';
import { CustomerFooter } from '../components/layout/CustomerFooter';
import { linkHeaderClass } from '../components/layout/CustomerHeader';
import { CustomerTopBar, kontainerClass } from '../components/layout/CustomerTopBar';
import { RequireLogin } from '../features/auth/RequireLogin';
import { TagihanMeja } from '../features/tagihan/TagihanMeja';
import { parseNomorMeja } from '../lib/meja';
import { MejaTidakDitemukan } from './MejaTidakDitemukan';

/** `/meja/:nomor/tagihan` Tagihan meja + minta bill + QRIS (PRD 16.4). */
export default function TagihanPage() {
  const nomor = parseNomorMeja(useParams().nomor);
  if (nomor === null) return <MejaTidakDitemukan />;

  return (
    <>
      <CustomerTopBar nomorMeja={nomor}>
        <Link to={`/meja/${nomor}`} className={linkHeaderClass} aria-label="Kembali ke menu">
          <ArrowLeft size={20} aria-hidden="true" />
          <span className="hidden sm:inline">Kembali ke menu</span>
        </Link>
      </CustomerTopBar>
      <main className={`${kontainerClass} animate-muncul pt-10 sm:pt-14`}>
        <header className="mb-8 sm:mb-10">
          <p className="label-kecil text-ampas">Meja {nomor}</p>
          <h1 className="mt-2 font-display text-display-xl tracking-tight">
            Tagihan <span className="text-ampas italic">meja {nomor}</span>
          </h1>
        </header>
        <RequireLogin penjelasan="Masuk dulu untuk melihat tagihan meja ini. Menu tetap bisa dilihat tanpa masuk.">
          <TagihanMeja nomor={nomor} />
        </RequireLogin>
      </main>
      <CustomerFooter />
    </>
  );
}
