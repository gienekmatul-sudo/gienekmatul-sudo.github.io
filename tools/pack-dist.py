#!/usr/bin/env python3
"""Pakuje katalog dist/ do ZIP-a gotowego do rozpakowania w DirectAdmin (cyber_Folks).

- sciezki z ukosnikiem "/" (Compress-Archive w PowerShellu zapisuje "\" i po rozpakowaniu
  na Linuksie powstaja plaskie pliki typu "assets\\index.js"),
- uprawnienia Unix zapisane w archiwum: katalogi 755, pliki 644 (bez tego DirectAdmin
  ustawia 777/666),
- prawdziwe daty modyfikacji plikow. WAZNE: LiteSpeed na cyber_Folks trzyma skompresowane
  (brotli) kopie plikow i rozpoznaje zmiane po rozmiarze + dacie. Gdy wszystkie pliki mialy
  date 1980-01-01, nowy index.html o tej samej dlugosci byl brany za stary i przegladarki
  dostawaly nieaktualna wersje strony.

Uzycie (z katalogu projektu):  python tools/pack-dist.py [sciezka-wyjsciowa.zip]
"""
import os
import sys
import time
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, 'dist')
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(ROOT), 'jakubmatul-site-dist.zip')


def add(zf, arcname, data=None, is_dir=False, mtime=None):
    stamp = time.localtime(mtime if mtime is not None else time.time())
    info = zipfile.ZipInfo(arcname, date_time=stamp[:6])
    info.create_system = 3  # Unix - zeby external_attr byl respektowany
    if is_dir:
        info.external_attr = (0o40755 << 16) | 0x10
        zf.writestr(info, b'')
    else:
        info.external_attr = 0o100644 << 16
        info.compress_type = zipfile.ZIP_DEFLATED
        zf.writestr(info, data)


if not os.path.isdir(DIST):
    sys.exit('Brak katalogu dist/ - najpierw uruchom: npm run build')

count = 0
with zipfile.ZipFile(OUT, 'w') as zf:
    for dirpath, dirnames, filenames in os.walk(DIST):
        dirnames.sort()
        rel_dir = os.path.relpath(dirpath, DIST).replace(os.sep, '/')
        if rel_dir != '.':
            add(zf, rel_dir + '/', is_dir=True)
        for name in sorted(filenames):
            rel = name if rel_dir == '.' else f'{rel_dir}/{name}'
            path = os.path.join(dirpath, name)
            with open(path, 'rb') as fh:
                add(zf, rel, fh.read(), mtime=os.stat(path).st_mtime)
            count += 1

print(f'{OUT}: {count} plikow, {os.path.getsize(OUT) / 1024 / 1024:.2f} MB')
