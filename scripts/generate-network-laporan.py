"""Network diagram (precedence diagram) untuk laporan M8, dua baris agar terbaca di lebar halaman A4.

Pemakaian: python scripts/generate-network-laporan.py
Keluaran: docs/laporan/diagram/network.svg (dirender ke PNG oleh scripts/render-diagram.py)
"""

from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "docs" / "laporan" / "diagram" / "network.svg"
INK, KRITIS, PUTIH = "#2B201B", "#FCEFC7", "#FFFFFF"
FONT = "Arial, sans-serif"
BW, BH = 96, 58

# kode: (x tengah, y tengah, TE, kritis)
NODE = {
    "1.1": (150, 150, "1,08", True), "1.2": (270, 150, "1,08", True), "1.3": (390, 150, "1,00", True),
    "1.4": (510, 150, "1,08", True), "2.1": (630, 150, "2,00", True),
    "2.2": (750, 90, "2,17", True), "2.4": (870, 90, "2,00", True),
    "2.3": (750, 210, "1,67", False), "3.1": (870, 210, "2,25", False),
    "3.2": (150, 390, "3,17", True), "3.3": (150, 510, "3,17", True),
    "3.4": (270, 450, "2,00", True), "4.1": (390, 450, "2,00", True), "4.2": (510, 450, "1,08", True),
    "4.3": (630, 450, "1,08", True), "4.4": (750, 450, "2,00", True),
}
EDGES = [("1.1", "1.2"), ("1.2", "1.3"), ("1.3", "1.4"), ("1.4", "2.1"), ("2.1", "2.2"), ("2.2", "2.4"),
         ("2.1", "2.3"), ("2.3", "3.1"), ("3.2", "3.4"), ("3.3", "3.4"), ("3.4", "4.1"), ("4.1", "4.2"),
         ("4.2", "4.3"), ("4.3", "4.4")]


def kanan(k):
    x, y, *_ = NODE[k]
    return x + BW / 2, y


def kiri(k):
    x, y, *_ = NODE[k]
    return x - BW / 2, y


def panah(x1, y1, x2, y2, tebal=False):
    w = 2.4 if tebal else 1.6
    if y1 == y2:
        d = f"M{x1},{y1} L{x2},{y2}"
    else:
        mx = (x1 + x2) / 2
        d = f"M{x1},{y1} L{mx},{y1} L{mx},{y2} L{x2},{y2}"
    return f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="{w}" marker-end="url(#p)"/>'


def main():
    s = [f'<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="610" viewBox="0 0 1000 610">',
         f'<defs><marker id="p" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">'
         f'<path d="M0,0 L10,5 L0,10 Z" fill="{INK}"/></marker></defs>',
         '<rect width="1000" height="610" fill="#fff"/>']
    t = lambda x, y, txt, size=15, w="normal": (
        f'<text x="{x}" y="{y}" text-anchor="middle" font-family="{FONT}" font-size="{size}" font-weight="{w}" '
        f'fill="{INK}">{txt}</text>')
    s.append(t(500, 30, "Baris 1: fase 1 dan 2", 14, "bold"))
    s.append(t(500, 330, "Baris 2: fase 3 dan 4", 14, "bold"))
    # mulai dan selesai
    s.append(f'<circle cx="45" cy="150" r="30" fill="#F4F4F2" stroke="{INK}" stroke-width="1.6"/>')
    s.append(t(45, 155, "Mulai", 13))
    s.append(f'<circle cx="880" cy="450" r="32" fill="#F4F4F2" stroke="{INK}" stroke-width="1.6"/>')
    s.append(t(880, 455, "Selesai", 13))
    s.append(panah(75, 150, *kiri("1.1"), tebal=True))
    for a, b in EDGES:
        s.append(panah(*kanan(a), *kiri(b), tebal=NODE[a][3] and NODE[b][3]))
    s.append(panah(*kanan("4.4"), 848, 450, tebal=True))
    # sambungan baris 1 ke baris 2 lewat jalur bersama
    bus_x, bus_y, kiri_x = 960, 290, 60
    for k in ("2.4", "3.1"):
        x, y = kanan(k)
        s.append(f'<path d="M{x},{y} L{bus_x},{y}" fill="none" stroke="{INK}" stroke-width="{2.4 if k == "2.4" else 1.6}"/>')
    s.append(f'<path d="M{bus_x},90 L{bus_x},{bus_y} L{kiri_x},{bus_y} L{kiri_x},510" fill="none" stroke="{INK}" stroke-width="2.4"/>')
    for k in ("3.2", "3.3"):
        x, y = kiri(k)
        s.append(panah(kiri_x, y, x, y, tebal=True))
    for k, (x, y, te, kritis) in NODE.items():
        s.append(f'<rect x="{x - BW / 2}" y="{y - BH / 2}" width="{BW}" height="{BH}" rx="4" '
                 f'fill="{KRITIS if kritis else PUTIH}" stroke="{INK}" stroke-width="{2 if kritis else 1.4}"/>')
        s.append(t(x, y - 4, k, 17, "bold"))
        s.append(t(x, y + 17, f"TE {te}", 14))
    # legenda
    s.append(f'<rect x="80" y="570" width="22" height="16" fill="{KRITIS}" stroke="{INK}" stroke-width="2"/>')
    s.append(f'<text x="110" y="583" font-family="{FONT}" font-size="14" fill="{INK}">Jalur kritis</text>')
    s.append(f'<rect x="230" y="570" width="22" height="16" fill="{PUTIH}" stroke="{INK}" stroke-width="1.4"/>')
    s.append(f'<text x="260" y="583" font-family="{FONT}" font-size="14" fill="{INK}">Punya slack 0,25 hari</text>')
    s.append(f'<text x="470" y="583" font-family="{FONT}" font-size="14" fill="{INK}">TE dalam hari kerja</text>')
    s.append("</svg>")
    OUT.write_text("\n".join(s), encoding="utf-8")
    print(OUT)


if __name__ == "__main__":
    main()
