import { GoogleLogo } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Logo } from '../components/brand/Logo';
import { RakKafe } from '../components/brand/RakKafe';
import { Button } from '../components/ui';
import { konsumsiErrorLogin, PESAN_LOGIN_GAGAL } from '../features/auth/oauthError';
import { useAuth } from '../features/auth/useAuth';
import { showAlert } from '../lib/alertStore';
import { toUserMessage } from '../lib/errors';

/** `/admin/masuk` (PRD 16.5). */
export default function AdminLoginPage() {
  const { signIn } = useAuth();
  const { state } = useLocation();
  const [proses, setProses] = useState(false);

  useEffect(() => {
    if (state === 'akses-ditolak') {
      showAlert({
        tone: 'error',
        title: 'Akun ini bukan admin',
        message:
          'Email yang kamu pakai belum terdaftar sebagai admin RE:coffee. Masuk dengan akun kasir yang terdaftar.',
        actions: [{ label: 'Mengerti' }],
      });
    } else if (konsumsiErrorLogin()) {
      showAlert({
        tone: 'error',
        title: 'Masuk dengan Google gagal',
        message: PESAN_LOGIN_GAGAL,
        actions: [{ label: 'Coba lagi' }],
      });
    }
  }, [state]);

  async function masuk() {
    setProses(true);
    try {
      await signIn(`${window.location.origin}/admin`);
    } catch (e) {
      showAlert({
        tone: 'error',
        title: 'Belum bisa masuk',
        message: toUserMessage(e),
        actions: [{ label: 'Mengerti' }],
      });
      setProses(false);
    }
  }

  return (
    <div className="latar-kopi min-h-dvh bg-kertas lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <aside
        aria-hidden="true"
        className="butiran relative hidden overflow-hidden bg-malam text-susu [--opasitas-butiran:0.1] lg:flex lg:flex-col lg:justify-between lg:p-14 xl:p-20"
      >
        <Logo size="md" tone="terang" />
        <div className="relative">
          <p className="max-w-[12em] font-display text-display-xl leading-[1.02] text-balance">
            Semua meja, semua pesanan, <span className="italic text-krema">dalam satu layar.</span>
          </p>
        </div>
        <svg
          viewBox="0 0 320 200"
          className="relative h-auto w-full max-w-[22rem] text-krema"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M92 86c-8-14 8-22 0-38" />
          <path d="M124 80c-8-14 8-22 0-38" />
          <path d="M156 86c-8-14 8-22 0-38" />
          <path d="M70 110h130v42a40 40 0 0 1-40 40h-50a40 40 0 0 1-40-40z" />
          <path d="M200 124h14a18 18 0 0 1 0 36h-18" />
          <path d="M40 192h190" />
          <path d="M76 124c0 10 3 22 12 28" opacity="0.5" />
          <ellipse cx="256" cy="168" rx="14" ry="8" />
          <ellipse cx="282" cy="164" rx="14" ry="8" />
          <path d="M248 156c4-10 12-14 16-18" opacity="0.6" />
        </svg>
      </aside>

      <main className="flex min-h-dvh items-center justify-center px-5 py-12 sm:px-8 lg:min-h-0 lg:px-12 lg:py-16">
        <div className="flex w-full max-w-pelanggan flex-col items-start gap-0 bg-putih px-6 pt-10 pb-10 sm:rounded-kartu sm:border sm:border-garis/80 sm:p-10 sm:shadow-lembut">
          <Logo size="md" />
          <h1 className="mt-10 font-display text-display-m text-balance">
            Masuk untuk mengelola meja dan pesanan.
          </h1>
          <p className="mt-3 text-ampas">Khusus kasir dan barista dengan akun Google terdaftar.</p>
          <Button
            className="mt-8"
            fullWidth
            onClick={() => void masuk()}
            loading={proses}
            icon={<GoogleLogo size={20} weight="bold" aria-hidden="true" />}
          >
            Masuk dengan Google
          </Button>
          <RakKafe className="mt-10 w-full" />
          <Link
            to="/"
            className="mt-6 inline-flex min-h-11 items-center rounded-ui text-body-s text-ampas underline-offset-4 hover:text-tubruk hover:underline"
          >
            Ke beranda pelanggan
          </Link>
        </div>
      </main>
    </div>
  );
}
