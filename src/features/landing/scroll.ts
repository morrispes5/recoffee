export const ID_KOTAK_PESAN = 'pesan';

/** Gulir ke kotak "Duduk di meja berapa?" lalu fokuskan kolom nomor meja. */
export function keKotakPesan(): void {
  const kotak = document.getElementById(ID_KOTAK_PESAN);
  if (!kotak) return;
  kotak.scrollIntoView({ block: 'center' });
  window.setTimeout(() => {
    kotak.querySelector('input')?.focus({ preventScroll: true });
  }, 500);
}
