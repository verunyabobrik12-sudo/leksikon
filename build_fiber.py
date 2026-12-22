#!/usr/bin/env python3
"""Собирает LingvoFiber (латынь) из того же кода, что и ЛингвоБобрик. Fiber по-латыни «бобр».

    python3 build_fiber.py          # результат в ../lingvofiber-app

Код правится только здесь: app.js и styles.css общие, курс латыни в kurs-la*.js, движок заданий в kurs-hi2.js.
"""
import os, re, shutil

SRC = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(SRC, '..', 'lingvofiber-app')

def read(p): return open(os.path.join(SRC, p), encoding='utf-8').read()
def write(p, s):
    open(os.path.join(OUT, p), 'w', encoding='utf-8').write(s)
def sub(s, a, b):
    assert a in s, a
    return s.replace(a, b)

os.makedirs(OUT, exist_ok=True)
for d in ['fonts', 'assets/bob']:
    shutil.copytree(os.path.join(SRC, d), os.path.join(OUT, d), dirs_exist_ok=True)
shutil.copytree(os.path.join(SRC, 'fiber/la'), os.path.join(OUT, 'assets/la'), dirs_exist_ok=True)   # картинки курса латыни: в ЛингвоБобрик не попадают
icons = os.path.join(SRC, 'fiber/icons')
shutil.copytree(icons if os.path.isdir(icons) else os.path.join(SRC, 'icons'), os.path.join(OUT, 'icons'), dirs_exist_ok=True)
LA = sorted(f for f in os.listdir(SRC) if re.fullmatch(r'kurs-la\d*\.js', f))
for f in ['app.js', 'styles.css', 'kurs-hi2.js', *LA]:
    shutil.copy(os.path.join(SRC, f), os.path.join(OUT, f))

write('config.js', sub(read('config.js'), 'window.LEKSIKON_CONFIG = {', "window.LEKSIKON_CONFIG = {\n  app: 'fiber',"))
html = re.sub(r'<script src="kurs[^"]*"></script>\n', '', sub(read('index.html'), 'ЛингвоБобрик', 'LingvoFiber'))
html = sub(html, '<script src="app.js"></script>', ''.join(f'<script src="{f}"></script>\n' for f in ['kurs-hi2.js', *LA]) + '<script src="app.js"></script>')
html = sub(html, '<html lang="ru">', '<html lang="ru">')
write('index.html', html)
man = sub(read('manifest.webmanifest'), 'ЛингвоБобрик', 'LingvoFiber')
write('manifest.webmanifest', sub(man, 'Карточки для иностранных слов', 'Латынь: курс по жизни Горация и карточки'))
sw = read('sw.js')
sw = re.sub(r"'leksikon-v(\d+)'", r"'lingvofiber-v\1'", sw)
sw = sub(sw, "k.startsWith('leksikon-')", "k.startsWith('lingvofiber-')")
sw = re.sub(r" 'kurs[^']*\.js',", '', sw)
sw = sub(sw, "'app.js',", "'app.js', " + ', '.join(f"'{f}'" for f in ['kurs-hi2.js', *LA]) + ',')
write('sw.js', sw)
write('README.md', '# LingvoFiber\n\nЛатынь: курс по жизни Горация и карточки. Собирается из репозитория leksikon командой `python3 build_fiber.py`. Здесь руками ничего не править.\n')
print('готово:', os.path.abspath(OUT))
