"""Bantu merapikan laporan di Google Docs setelah HTML ditempel (lihat docs/PROGRESS.md bagian M8).

Perintah:
  python scripts/rapikan-gdocs.py pagebreak DOC.json OUT.json
      Garis <hr> hasil tempel diganti page break: setiap Heading 1 diberi pageBreakBefore, garisnya dihapus.
  python scripts/rapikan-gdocs.py halaman LAPORAN.pdf DOC.json OUT.json [--geser 1]
      Cari halaman setiap keterangan "Gambar x.y" dan "Tabel x.y" di ekspor PDF, lalu buat request untuk
      menambahkan "\\t<halaman>" di baris Daftar Gambar dan Daftar Tabel. Nomor di footer = halaman fisik
      dikurangi --geser (1 bila sampul tidak bernomor dan penomoran mulai di halaman 2 dengan angka 1).
  python scripts/rapikan-gdocs.py info DOC.json
      Ringkasan: revisionId, jumlah gambar, tabel, Heading 1, dan posisi daftar isi.

DOC.json adalah hasil read_doc (Google Docs connector) yang disimpan ke berkas. OUT.json berisi
{"rev": revisionId, "requests": [...]} untuk dikirim ke update_doc.
"""

import json
import re
import sys


def muat(path):
    d = json.load(open(path, encoding="utf-8"))
    d = d.get("content", d)
    return d, d["tabs"][0]["documentTab"]


def teks(p):
    return "".join(e.get("textRun", {}).get("content", "") for e in p["elements"])


def info(path):
    d, tab = muat(path)
    body = tab["body"]["content"]
    h1 = [(el["startIndex"], teks(el["paragraph"]).strip()) for el in body
          if "paragraph" in el and el["paragraph"]["paragraphStyle"].get("namedStyleType") == "HEADING_1"]
    print("rev", d["revisionId"])
    print("gambar", len(tab.get("inlineObjects", {})), "tabel", sum("table" in el for el in body),
          "akhir", body[-1]["endIndex"])
    print("toc", [(el["startIndex"], el["endIndex"]) for el in body if "tableOfContents" in el])
    print("hr", sum(any("horizontalRule" in e for e in el["paragraph"]["elements"]) for el in body if "paragraph" in el))
    for h in h1:
        print("  H1", h)


def pagebreak(path, out):
    d, tab = muat(path)
    pasangan, tunda = [], None
    for el in tab["body"]["content"]:
        p = el.get("paragraph")
        if not p:
            continue
        hrs = [e for e in p["elements"] if "horizontalRule" in e]
        if hrs:
            # paragraf yang hanya berisi garis dihapus seluruhnya, selain itu garisnya saja
            tunda = (el["startIndex"], el["endIndex"]) if not teks(p).strip() else (hrs[0]["startIndex"], hrs[0]["endIndex"])
            continue
        if tunda and p["paragraphStyle"].get("namedStyleType") == "HEADING_1":
            pasangan.append((tunda, (el["startIndex"], el["endIndex"])))
            tunda = None
    req = []
    for (hs, he), (gs, ge) in sorted(pasangan, reverse=True):
        req.append({"updateParagraphStyle": {"range": {"startIndex": gs, "endIndex": ge, "tabId": "t.0"},
                                             "paragraphStyle": {"pageBreakBefore": True}, "fields": "pageBreakBefore"}})
        req.append({"deleteContentRange": {"range": {"startIndex": hs, "endIndex": he, "tabId": "t.0"}}})
    json.dump({"rev": d["revisionId"], "requests": req}, open(out, "w"))
    print(len(pasangan), "page break")


def halaman(pdf, path, out, geser):
    import fitz  # PyMuPDF

    doc = fitz.open(pdf)
    temu = {}
    for i, pg in enumerate(doc):
        for m in re.finditer(r"(Gambar|Tabel) ([0-9L]+\.\d+)\s", pg.get_text()):
            temu.setdefault(f"{m.group(1)} {m.group(2)}", []).append(i + 1)
    # halaman isi = kemunculan terakhir (kemunculan pertama ada di daftar)
    hal = {k: max(v) - geser for k, v in temu.items()}
    d, tab = muat(path)
    mode, sisip = None, []
    for el in tab["body"]["content"]:
        p = el.get("paragraph")
        if not p:
            continue
        t = teks(p).strip()
        if p["paragraphStyle"].get("namedStyleType") == "HEADING_1":
            mode = t if t in ("DAFTAR GAMBAR", "DAFTAR TABEL") else None
            continue
        m = re.match(r"^(Gambar|Tabel) ([0-9L]+\.\d+) ", t) if mode else None
        if m and "\t" not in t:
            sisip.append((el["endIndex"] - 1, hal[f"{m.group(1)} {m.group(2)}"]))
    req = [{"insertText": {"location": {"index": i, "tabId": "t.0"}, "text": f"\t{h}"}} for i, h in sorted(sisip, reverse=True)]
    json.dump({"rev": d["revisionId"], "requests": req}, open(out, "w"))
    print(len(temu), "keterangan di PDF,", len(sisip), "baris daftar,", doc.page_count, "halaman")


def perbarui(pdf, path, out, geser=1):
    """Ganti nomor halaman yang sudah ada di Daftar Gambar/Tabel ("...\\t36") dengan nomor dari PDF terbaru."""
    import fitz  # PyMuPDF

    doc = fitz.open(pdf)
    temu = {}
    for i, pg in enumerate(doc):
        for m in re.finditer(r"(Gambar|Tabel) ([0-9L]+\.\d+)\s", pg.get_text()):
            temu.setdefault(f"{m.group(1)} {m.group(2)}", []).append(i + 1)
    hal = {k: max(v) - geser for k, v in temu.items()}
    d, tab = muat(path)
    req, mode = [], None
    for el in tab["body"]["content"]:
        p = el.get("paragraph")
        if not p:
            continue
        t = teks(p)
        if p["paragraphStyle"].get("namedStyleType") == "HEADING_1":
            mode = t.strip() in ("DAFTAR GAMBAR", "DAFTAR TABEL")
            continue
        m = re.match(r"^(Gambar|Tabel) ([0-9L]+\.\d+) .*\t(\d+)\n$", t) if mode else None
        if m and int(m.group(3)) != hal[f"{m.group(1)} {m.group(2)}"]:
            awal = el["startIndex"] + len(t.encode("utf-16-le")) // 2 - 1 - len(m.group(3))
            req.append((awal, el["endIndex"] - 1, str(hal[f"{m.group(1)} {m.group(2)}"])))
    reqs = []
    for a, b, baru in sorted(req, reverse=True):
        reqs.append({"deleteContentRange": {"range": {"startIndex": a, "endIndex": b}}})
        reqs.append({"insertText": {"location": {"index": a}, "text": baru}})
    json.dump({"rev": d["revisionId"], "requests": reqs}, open(out, "w"))
    print(len(req), "nomor diganti dari", doc.page_count, "halaman")


def keepnext(path, out):
    """Judul, keterangan tabel, dan paragraf gambar diberi keepWithNext agar tidak terpisah dari isinya."""
    d, tab = muat(path)
    req, n = [], 0
    for el in tab["body"]["content"]:
        p = el.get("paragraph")
        if not p:
            continue
        gaya = p["paragraphStyle"].get("namedStyleType", "")
        t = teks(p).strip()
        gambar = any("inlineObjectElement" in e for e in p["elements"]) and not t
        if gaya.startswith("HEADING") or re.match(r"^Tabel [0-9L]+\.\d+ ", t) or gambar:
            req.append({"updateParagraphStyle": {"range": {"startIndex": el["startIndex"], "endIndex": el["endIndex"], "tabId": "t.0"},
                                                 "paragraphStyle": {"keepWithNext": True, "keepLinesTogether": True},
                                                 "fields": "keepWithNext,keepLinesTogether"}})
            n += 1
        if t in ("Penulis",) or t.startswith("Tangerang Selatan, November"):
            req.append({"updateParagraphStyle": {"range": {"startIndex": el["startIndex"], "endIndex": el["endIndex"], "tabId": "t.0"},
                                                 "paragraphStyle": {"spaceAbove": {"magnitude": 6 if t == "Penulis" else 0, "unit": "PT"}},
                                                 "fields": "spaceAbove"}})
    json.dump({"rev": d["revisionId"], "requests": req}, open(out, "w"))
    print(n, "paragraf diberi keepWithNext,", len(req), "request")


if __name__ == "__main__":
    if sys.argv[1] == "perbarui":
        perbarui(sys.argv[2], sys.argv[3], sys.argv[4])
        sys.exit()
    if sys.argv[1] == "keepnext":
        keepnext(sys.argv[2], sys.argv[3])
        sys.exit()
    a = sys.argv[1:]
    if a[0] == "info":
        info(a[1])
    elif a[0] == "pagebreak":
        pagebreak(a[1], a[2])
    elif a[0] == "halaman":
        halaman(a[1], a[2], a[3], int(a[5]) if len(a) > 5 and a[4] == "--geser" else 1)
