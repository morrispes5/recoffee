import { CaraPesan } from '../features/landing/CaraPesan';
import { CtaAkhir } from '../features/landing/CtaAkhir';
import { Fakta } from '../features/landing/Fakta';
import { FooterSitus } from '../features/landing/FooterSitus';
import { HeaderSitus } from '../features/landing/HeaderSitus';
import { Hero } from '../features/landing/Hero';
import { Kenapa } from '../features/landing/Kenapa';
import { Manfaat } from '../features/landing/Manfaat';
import { Marquee } from '../features/landing/Marquee';
import { MenuShowcase } from '../features/landing/MenuShowcase';
import { Penghitung } from '../features/landing/Penghitung';
import { Proses } from '../features/landing/Proses';

/**
 * `/` Landing page pemesanan (rombak premium 15 Des 2026). Pelanggan tanpa QR mengetik nomor
 * meja di kotak pesan pada hero; yang scan QR langsung ke `/meja/:nomor`.
 */
export default function HomePage() {
  return (
    <>
      <HeaderSitus />
      <main>
        <Hero />
        <Marquee />
        <Kenapa />
        <Manfaat />
        <Proses />
        <MenuShowcase />
        <Fakta />
        <Penghitung />
        <CaraPesan />
        <CtaAkhir />
      </main>
      <FooterSitus />
    </>
  );
}
