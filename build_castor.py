#!/usr/bin/env python3
"""Собирает LingvoCastor (испанский) из того же кода, что и ЛингвоБобрик.

    python3 build_castor.py          # результат в ../lingvocastor-app

Код правится только здесь. Испанский курс лежит в ../lingvocastor-app/data/ges (его пишет gram-es/es_build.mjs),
сборка эту папку и .git не трогает.
"""
import os, re, shutil

SRC = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(SRC, '..', 'lingvocastor-app')

def read(p): return open(os.path.join(SRC, p), encoding='utf-8').read()
def write(p, s):
    open(os.path.join(OUT, p), 'w', encoding='utf-8').write(s)
def sub(s, a, b):
    assert a in s, a
    return s.replace(a, b)

os.makedirs(OUT, exist_ok=True)
for d in ['fonts', 'assets/bob']:
    shutil.copytree(os.path.join(SRC, d), os.path.join(OUT, d), dirs_exist_ok=True)
shutil.copytree(os.path.join(SRC, 'castor/icons'), os.path.join(OUT, 'icons'), dirs_exist_ok=True)
for f in ['app.js', 'styles.css']:
    shutil.copy(os.path.join(SRC, f), os.path.join(OUT, f))

write('config.js', sub(read('config.js'), 'window.LEKSIKON_CONFIG = {', "window.LEKSIKON_CONFIG = {\n  app: 'castor',"))
# курсы турецкого и хинди (kurs.js, kurs-hi.js) в испанское приложение не входят
write('index.html', sub(sub(read('index.html'), 'ЛингвоБобрик', 'LingvoCastor'), '<script src="kurs.js"></script>\n<script src="kurs-hi.js"></script>\n', ''))
man = sub(read('manifest.webmanifest'), 'ЛингвоБобрик', 'LingvoCastor')
write('manifest.webmanifest', sub(man, 'Карточки для иностранных слов', 'Испанский: карточки и грамматика'))
sw = read('sw.js')
sw = re.sub(r"'leksikon-v(\d+)'", r"'lingvocastor-v\1'", sw)
sw = sub(sw, "k.startsWith('leksikon-')", "k.startsWith('lingvocastor-')")
sw = sub(sw, " 'kurs.js', 'kurs-hi.js',", '')
write('sw.js', sw)
write('README.md', '# LingvoCastor\n\nСобирается из репозитория leksikon командой `python3 build_castor.py`. Здесь руками ничего не править.\n')
print('готово:', os.path.abspath(OUT))
