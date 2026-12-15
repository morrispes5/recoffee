import { Receipt, Storefront } from '@phosphor-icons/react';
import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { CangkirTubruk, Uap } from '../../components/brand/icons';
import { Button, buttonClass, InlineMessage, Skeleton } from '../../components/ui';
import { toUserMessage } from '../../lib/errors';
import { notify } from '../../lib/notify';
import type { Tagihan } from '../../types/domain';
import { useStatusTerakhir, useTagihan } from './hooks';
import { MintaBillDialog } from './MintaBillDialog';
import { QrisPanel } from './QrisPanel';
import { bacaSesiTerakhir, simpanSesiTerakhir } from './sesiStorage';
import { RingkasanTagihan, TagihanView } from './TagihanView';

/** Isi halaman tagihan untuk user yang sudah login (PRD 16.4). */
export function TagihanMeja({ nomor }: { nomor: number }) {
  const tagihanQ = useTagihan(nomor);
  const tagihan = tagihanQ.data;

  useEffect(() => {
    if (tagihan) simpanSesiTerakhir(nomor, tagihan.sesi_id);
  }, [tagihan, nomor]);

  // Tagihan kosong: cek apakah sesi yang terakhir dilihat di tab ini sudah ditutup kasir.
  const sesiTerakhir = tagihan === null ? bacaSesiTerakhir(nomor) : null;
  const statusQ = useStatusTerakhir(nomor, sesiTerakhir);

  if (tagihanQ.isPending) return <Skeleton lines={6} label="Memuat tagihan" />;

  if (tagihanQ.isError && tagihan === undefined) {
    return (
      <InlineMessage
        tone="error"
        action={
          <Button variant="ghost" className="-my-2" onClick={() => void tagihanQ.refetch()}>
            Coba lagi
          </Button>
        }
      >
        {toUserMessage(tagihanQ.error)}
      </InlineMessage>
    );
  }

  if (!tagihan) {
    if (sesiTerakhir && statusQ.isPending) return <Skeleton lines={3} label="Memuat" />;
    if (sesiTerakhir && statusQ.isError) {
      return (
        <InlineMessage
          tone="error"
          action={
            <Button variant="ghost" onClick={() => void statusQ.refetch()}>
              Coba lagi
            </Button>
          }
        >
          {toUserMessage(statusQ.error)}
        </InlineMessage>
      );
    }
    if (statusQ.data === 'selesai') return <TerimaKasih nomor={nomor} />;
    if (statusQ.data === 'batal') {
      return (
        <Kosong nomor={nomor} judul="Tagihan meja ini sudah ditutup kasir." teksLink="Ke menu" />
      );
    }
    return <Kosong nomor={nomor} judul="Belum ada pesanan di meja ini." teksLink="Pilih menu" />;
  }

  return <TagihanAktif key={tagihan.sesi_id} nomor={nomor} tagihan={tagihan} />;
}

function TagihanAktif({ nomor, tagihan }: { nomor: number; tagihan: Tagihan }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const pemesan = tagihan.pesanan.some((p) => p.milik_saya);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_23rem] lg:items-start lg:gap-12 xl:grid-cols-[minmax(0,1fr)_26rem]">
      <TagihanView tagihan={tagihan} />

      <div className="flex flex-col gap-6 lg:sticky lg:top-24">
        <RingkasanTagihan tagihan={tagihan} nomor={nomor}>
          {tagihan.status === 'aktif' ? (
            pemesan ? (
              <Button fullWidth onClick={() => setDialogOpen(true)}>
                Minta bill
              </Button>
            ) : (
              <p className="text-body-s text-ampas">
                Minta bill bisa dilakukan oleh yang sudah memesan di meja ini.
              </p>
            )
          ) : (
            <>
              <p className="inline-flex items-center gap-2 self-start rounded-full bg-lampu px-3 py-1 text-body-s font-semibold">
                <Receipt size={16} aria-hidden="true" />
                Bill sudah diminta
              </p>
              {pemesan ? (
                <Button variant="secondary" fullWidth onClick={() => setDialogOpen(true)}>
                  Ganti cara bayar
                </Button>
              ) : null}
            </>
          )}
        </RingkasanTagihan>

        {tagihan.status === 'minta_bill' ? (
          tagihan.metode_bayar === 'qris' ? (
            <QrisPanel total={tagihan.total} />
          ) : (
            <section className="flex items-start gap-4 rounded-kartu border border-garis bg-putih px-6 py-6 shadow-lembut">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-ui bg-tegel text-blirik">
                <Storefront size={26} aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-display-m tracking-tight">Bayar di kasir</h2>
                <p className="mt-1 text-ampas">Silakan ke kasir dan sebut meja {nomor}.</p>
              </div>
            </section>
          )
        ) : null}
      </div>

      <MintaBillDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        nomorMeja={nomor}
        total={tagihan.total}
        onBerhasil={() =>
          notify.success('Bill diminta', 'Kasir akan segera memproses pembayaranmu.')
        }
      />
    </div>
  );
}

/** Kartu keadaan kosong di halaman tagihan: ilustrasi, kalimat, satu tautan balik. */
function KartuKeadaan({
  ilustrasi,
  judul,
  teksLink,
  nomor,
  status = false,
}: {
  ilustrasi: ReactNode;
  judul: string;
  teksLink: string;
  nomor: number;
  status?: boolean;
}) {
  return (
    <section
      role={status ? 'status' : undefined}
      className="flex max-w-xl flex-col items-start gap-5 rounded-besar border border-garis bg-putih p-8 shadow-lembut sm:p-12"
    >
      <span aria-hidden="true" className="text-ampas">
        {ilustrasi}
      </span>
      <p className="font-display text-display-m tracking-tight">{judul}</p>
      <Link to={`/meja/${nomor}`} className={buttonClass('primary')}>
        {teksLink}
      </Link>
    </section>
  );
}

/** Struk kosong: kertas bergerigi dengan garis putus-putus, digambar tangan. */
function IlustrasiStrukKosong() {
  return (
    <svg
      width="72"
      height="84"
      viewBox="0 0 72 84"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
    >
      <path d="M10 6h52v68l-6.5-5-6.5 5-6.5-5-6.5 5-6.5-5-6.5 5-6.5-5-5.5 5z" />
      <path d="M20 22h32" />
      <path d="M20 34h32" strokeDasharray="2 5" />
      <path d="M20 46h22" strokeDasharray="2 5" />
      <circle cx="52" cy="60" r="0.5" />
    </svg>
  );
}

function TerimaKasih({ nomor }: { nomor: number }) {
  return (
    <KartuKeadaan
      status
      nomor={nomor}
      judul="Pembayaran sudah dikonfirmasi. Terima kasih sudah mampir."
      teksLink="Kembali ke menu"
      ilustrasi={
        <span className="flex flex-col items-center text-blirik">
          <Uap size={26} strokeWidth={1.25} className="-mb-1.5 animate-uap-loop" />
          <CangkirTubruk size={64} strokeWidth={1.25} />
        </span>
      }
    />
  );
}

function Kosong({ nomor, judul, teksLink }: { nomor: number; judul: string; teksLink: string }) {
  return (
    <KartuKeadaan
      nomor={nomor}
      judul={judul}
      teksLink={teksLink}
      ilustrasi={<IlustrasiStrukKosong />}
    />
  );
}
