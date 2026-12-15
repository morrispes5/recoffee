import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { useNavigate, useParams } from 'react-router';
import { CustomerFooter } from '../components/layout/CustomerFooter';
import { CustomerHeader } from '../components/layout/CustomerHeader';
import { kontainerClass } from '../components/layout/CustomerTopBar';
import { Button, InlineMessage, Skeleton } from '../components/ui';
import { MasukGoogleButton } from '../features/auth/MasukGoogleButton';
import { clearPending, peekPending, setPending } from '../features/auth/pending';
import { useAuth } from '../features/auth/useAuth';
import { CartAside } from '../features/cart/CartAside';
import { CartBar } from '../features/cart/CartBar';
import { CartProvider } from '../features/cart/CartProvider';
import { CartSheet } from '../features/cart/CartSheet';
import { useCart } from '../features/cart/useCart';
import { useMenu } from '../features/menu/hooks';
import { MejaHero } from '../features/menu/MejaHero';
import { MenuBoard } from '../features/menu/MenuBoard';
import { useProfil } from '../features/profil/hooks';
import { ProfilDialog } from '../features/profil/ProfilDialog';
import { useKirimPesanan, useTagihan } from '../features/tagihan/hooks';
import { showAlert } from '../lib/alertStore';
import { errorCode, toUserMessage } from '../lib/errors';
import { parseNomorMeja } from '../lib/meja';
import { simpanMejaTerakhir } from '../lib/mejaTerakhir';
import { MejaTidakDitemukan } from './MejaTidakDitemukan';

const QUERY_DESKTOP = '(min-width: 1024px)';

/** true saat lebar layar lg+ (kolom "Pesanan kamu" tampil, bar keranjang dan sheet tidak dipakai). */
function useDesktop(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(QUERY_DESKTOP);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    },
    () => window.matchMedia(QUERY_DESKTOP).matches,
    () => false,
  );
}

/** `/meja/:nomor` Menu + keranjang (PRD 16.3). */
export default function MejaPage() {
  const nomor = parseNomorMeja(useParams().nomor);
  if (nomor === null) return <MejaTidakDitemukan />;
  return (
    <CartProvider key={nomor} nomorMeja={nomor}>
      <MejaView nomor={nomor} />
    </CartProvider>
  );
}

function MejaView({ nomor }: { nomor: number }) {
  const { user, loading } = useAuth();
  const profilQ = useProfil(user?.id ?? null);
  const tagihanQ = useTagihan(nomor);
  const menuQ = useMenu();
  const { state, dispatch } = useCart();
  const kirim = useKirimPesanan(nomor);
  const navigate = useNavigate();
  const desktop = useDesktop();

  // Kembali dari login Google dengan aksi "kirim" tertunda: buka lagi sheet keranjang.
  const [sheetOpen, setSheetOpen] = useState(() => peekPending(nomor) === 'kirim');
  const [profilDitunda, setProfilDitunda] = useState(false);
  const [ubahProfil, setUbahProfil] = useState(false);

  useEffect(() => {
    if (user) clearPending(nomor);
  }, [user, nomor]);

  // Untuk tombol "Lanjut ke meja X" di beranda.
  useEffect(() => simpanMejaTerakhir(nomor), [nomor]);

  const profil = profilQ.data ?? null;
  const belumAdaProfil = user !== null && profilQ.isSuccess && profilQ.data === null;
  // Dialog data diri muncul sekali setelah login pertama (TC-27), sebelum pesanan dikirim.
  const lengkapiOpen = belumAdaProfil && !profilDitunda;
  const billDiminta = tagihanQ.data?.status === 'minta_bill';

  const habisIds = useMemo(() => {
    if (!menuQ.data) return new Set<string>();
    const availableIds = new Set(menuQ.data.filter((menu) => menu.tersedia).map((menu) => menu.id));
    return new Set(state.items.map((item) => item.menuId).filter((id) => !availableIds.has(id)));
  }, [menuQ.data, state.items]);

  function kirimSekarang() {
    if (kirim.isPending || billDiminta || habisIds.size > 0 || state.items.length === 0) return;
    kirim.mutate(
      {
        items: state.items.map((i) => ({ menu_id: i.menuId, qty: i.qty })),
        catatan: state.catatan,
      },
      {
        onSuccess: () => {
          dispatch({ type: 'kosongkan' });
          setSheetOpen(false);
          showAlert({
            tone: 'success',
            icon: 'cup',
            celebrate: true,
            title: 'Pesanan terkirim!',
            message: `Barista lagi meracik pesanan meja ${nomor}. Pantau statusnya di tagihan meja.`,
            actions: [
              { label: 'Lihat tagihan', onClick: () => void navigate(`/meja/${nomor}/tagihan`) },
              { label: 'Pesan lagi', variant: 'ghost' },
            ],
          });
        },
        onError: (error) => {
          const menuHabis = errorCode(error) === 'MENU_TIDAK_TERSEDIA';
          showAlert({
            tone: 'error',
            title: 'Pesanan gagal dikirim',
            message: toUserMessage(error),
            actions: [
              menuHabis
                ? { label: 'Cek keranjang', onClick: () => setSheetOpen(true) }
                : { label: 'Coba lagi', onClick: kirimSekarang },
              { label: 'Tutup', variant: 'ghost' },
            ],
          });
        },
      },
    );
  }

  function handleKirim() {
    if (belumAdaProfil) {
      setProfilDitunda(false);
      return;
    }
    if (profil) kirimSekarang();
  }

  function bukaSheet() {
    kirim.reset();
    setSheetOpen(true);
  }

  let aksi;
  if (loading) {
    aksi = <Skeleton lines={1} label="Memeriksa sesi masuk" />;
  } else if (!user) {
    aksi = (
      <div className="flex flex-col gap-3">
        <p className="text-body-s text-ampas">Biar pesanan tercatat atas namamu.</p>
        <MasukGoogleButton
          label="Masuk dengan Google untuk pesan"
          sebelumMasuk={() => setPending(nomor, 'kirim')}
          fullWidth
        />
      </div>
    );
  } else if (billDiminta) {
    aksi = (
      <InlineMessage tone="info">Bill sudah diminta. Tambah pesanan lewat kasir.</InlineMessage>
    );
  } else if (profilQ.isError && !profil) {
    aksi = (
      <InlineMessage
        tone="error"
        action={
          <Button variant="ghost" onClick={() => void profilQ.refetch()}>
            Coba lagi
          </Button>
        }
      >
        {toUserMessage(profilQ.error)}
      </InlineMessage>
    );
  } else {
    aksi = (
      <div className="flex flex-col gap-3">
        <Button
          fullWidth
          onClick={handleKirim}
          loading={kirim.isPending}
          disabled={state.items.length === 0 || profilQ.isPending || habisIds.size > 0}
        >
          Kirim pesanan
        </Button>
      </div>
    );
  }

  return (
    <>
      <CustomerHeader
        nomorMeja={nomor}
        nama={profil?.nama ?? null}
        onUbahProfil={() => setUbahProfil(true)}
      />

      <main className={kontainerClass}>
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_23.75rem] lg:items-start lg:gap-12 xl:grid-cols-[minmax(0,1fr)_26.25rem] xl:gap-16">
          <div className="min-w-0">
            <MejaHero nomor={nomor} billDiminta={billDiminta} />
            <MenuBoard terkunci={billDiminta} />
          </div>
          <CartAside nomorMeja={nomor} habisIds={habisIds} aksi={aksi} />
        </div>
      </main>

      <CustomerFooter />

      <CartBar onBuka={bukaSheet} />

      <CartSheet
        open={sheetOpen && !desktop}
        onClose={() => setSheetOpen(false)}
        habisIds={habisIds}
        aksi={aksi}
      />

      {user ? (
        <ProfilDialog
          open={lengkapiOpen || ubahProfil}
          onClose={() => {
            if (ubahProfil) setUbahProfil(false);
            else setProfilDitunda(true);
          }}
          mode={lengkapiOpen ? 'lengkapi' : 'ubah'}
          email={user.email}
          awal={profil}
          onSaved={() => {
            // Lanjutkan kirim pesanan yang tertunda (PRD 16.3). Di desktop keranjang selalu terlihat.
            if (lengkapiOpen && (sheetOpen || desktop) && state.items.length > 0) kirimSekarang();
          }}
        />
      ) : null}
    </>
  );
}
