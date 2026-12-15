import { Receipt, SignIn, SignOut, UserCircle } from '@phosphor-icons/react';
import { useEffect } from 'react';
import { Link } from 'react-router';
import { konsumsiErrorLogin, PESAN_LOGIN_GAGAL } from '../../features/auth/oauthError';
import { useAuth } from '../../features/auth/useAuth';
import { showAlert } from '../../lib/alertStore';
import { toUserMessage } from '../../lib/errors';
import { notify } from '../../lib/notify';
import { CustomerTopBar } from './CustomerTopBar';

/** Tombol nav atas: ikon saja di HP (target 44px), ikon + teks mulai layar sm. */
export const linkHeaderClass =
  'inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-2.5 text-body-s font-medium text-tubruk transition-colors duration-200 hover:bg-tegel sm:px-3';

/** Header halaman meja: logo, pill meja, tagihan, data diri, Masuk / Keluar (PRD 16.3). */
export function CustomerHeader({
  nomorMeja,
  nama,
  onUbahProfil,
}: {
  nomorMeja: number;
  nama: string | null;
  onUbahProfil: () => void;
}) {
  const { user, loading, signIn, signOut } = useAuth();

  // Kembali dari Google dengan error: beri tahu lewat alert, bukan diam saja.
  useEffect(() => {
    if (konsumsiErrorLogin()) {
      showAlert({
        tone: 'error',
        title: 'Masuk dengan Google gagal',
        message: PESAN_LOGIN_GAGAL,
        actions: [{ label: 'Mengerti' }],
      });
    }
  }, []);

  async function masuk() {
    try {
      await signIn();
    } catch (e) {
      showAlert({
        tone: 'error',
        title: 'Belum bisa masuk',
        message: toUserMessage(e),
        actions: [{ label: 'Mengerti' }],
      });
    }
  }

  async function keluar() {
    try {
      await signOut();
      notify.info('Kamu sudah keluar', 'Sampai ketemu lagi!');
    } catch (e) {
      notify.error('Gagal keluar', e);
    }
  }

  return (
    <CustomerTopBar nomorMeja={nomorMeja}>
      <Link to={`/meja/${nomorMeja}/tagihan`} className={linkHeaderClass} aria-label="Tagihan meja">
        <Receipt size={20} aria-hidden="true" />
        <span className="hidden sm:inline">Tagihan meja</span>
      </Link>
      {user && nama ? (
        <button
          type="button"
          onClick={onUbahProfil}
          aria-label={`Halo, ${nama}. Ubah data diri`}
          title="Ubah data diri"
          className={linkHeaderClass}
        >
          <UserCircle size={20} aria-hidden="true" />
          <span className="hidden max-w-[10ch] truncate sm:inline">{nama}</span>
        </button>
      ) : null}
      {loading ? null : user ? (
        <button
          type="button"
          onClick={() => void keluar()}
          aria-label="Keluar"
          className={linkHeaderClass}
        >
          <SignOut size={20} aria-hidden="true" />
          <span className="hidden sm:inline">Keluar</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => void masuk()}
          className="ml-1 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-tubruk px-4 text-body-s font-semibold text-susu transition-colors duration-200 hover:bg-sangrai"
        >
          <SignIn size={18} aria-hidden="true" />
          Masuk
        </button>
      )}
    </CustomerTopBar>
  );
}
