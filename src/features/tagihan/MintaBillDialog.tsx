import { QrCode, Storefront } from '@phosphor-icons/react';
import { useState, type ReactNode } from 'react';
import { Button, Dialog, Spinner } from '../../components/ui';
import { showAlert } from '../../lib/alertStore';
import { toUserMessage } from '../../lib/errors';
import { formatRupiah } from '../../lib/format';
import type { MetodeBayar } from '../../types/domain';
import { useMintaBill } from './hooks';

function PilihanBayar({
  ikon,
  judul,
  catatan,
  onClick,
  loading,
  disabled,
}: {
  ikon: ReactNode;
  judul: string;
  catatan: string;
  onClick: () => void;
  loading: boolean;
  disabled: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className="flex min-h-16 w-full items-center gap-4 rounded-kartu border border-garis bg-putih p-4 text-left transition-[border-color,background-color,transform] duration-200 ease-premium hover:border-tubruk hover:bg-tegel active:scale-[0.98] disabled:cursor-not-allowed disabled:text-ampas disabled:hover:border-garis disabled:hover:bg-putih disabled:active:scale-100"
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-ui bg-tegel text-blirik">
        {loading ? <Spinner size={22} /> : ikon}
      </span>
      <span className="min-w-0">
        <span className="block font-semibold">{judul}</span>
        <span className="block text-body-s text-ampas">{catatan}</span>
      </span>
    </button>
  );
}

/** Dialog pilih cara bayar: QRIS atau kasir (FR-08). */
export function MintaBillDialog({
  open,
  onClose,
  nomorMeja,
  total,
  onBerhasil,
}: {
  open: boolean;
  onClose: () => void;
  nomorMeja: number;
  total: number;
  onBerhasil: () => void;
}) {
  const minta = useMintaBill(nomorMeja);
  const [dipilih, setDipilih] = useState<MetodeBayar | null>(null);

  function pilih(metode: MetodeBayar) {
    setDipilih(metode);
    minta.mutate(metode, {
      onSuccess: () => {
        onClose();
        onBerhasil();
      },
      onError: (error) =>
        showAlert({
          tone: 'error',
          title: 'Bill belum bisa diminta',
          message: toUserMessage(error),
          actions: [{ label: 'Mengerti' }],
        }),
    });
  }

  function tutup() {
    if (minta.isPending) return;
    minta.reset();
    onClose();
  }

  return (
    <Dialog
      open={open}
      onClose={tutup}
      title="Pilih cara bayar"
      description={`Total tagihan meja ${nomorMeja}: ${formatRupiah(total)}.`}
    >
      <div className="flex flex-col gap-3">
        <PilihanBayar
          ikon={<QrCode size={26} aria-hidden="true" />}
          judul="Bayar pakai QRIS"
          catatan="Scan dari HP, tanpa antre."
          onClick={() => pilih('qris')}
          loading={minta.isPending && dipilih === 'qris'}
          disabled={minta.isPending}
        />
        <PilihanBayar
          ikon={<Storefront size={26} aria-hidden="true" />}
          judul="Bayar di kasir"
          catatan="Sebut nomor mejamu ke kasir."
          onClick={() => pilih('kasir')}
          loading={minta.isPending && dipilih === 'kasir'}
          disabled={minta.isPending}
        />
        <Button variant="ghost" onClick={tutup} disabled={minta.isPending}>
          Batal
        </Button>
      </div>
    </Dialog>
  );
}
