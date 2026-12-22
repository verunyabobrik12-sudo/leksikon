#!/usr/bin/env python3
"""Собирает демоверсию курса турецкого из кода ЛингвоБобрика: без входа и синхронизации, только курс турецкого
и карточки его слов, без хинди и раздела «Грамматика». Прогресс хранится в браузере посетителя (своя база lingvodemo).

    python3 build_demo.py          # результат в ../turkce-demo-app

Код правится только здесь: app.js и styles.css общие (режим DEMO), курс в kurs.js и kurs-tr*.js, движок заданий в kurs-hi2.js.
"""
import os, re, shutil

SRC = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(SRC, '..', 'turkce-demo-app')

def read(p): return open(os.path.join(SRC, p), encoding='utf-8').read()
def write(p, s): open(os.path.join(OUT, p), 'w', encoding='utf-8').write(s)
def sub(s, a, b):
    assert a in s, a
    return s.replace(a, b)

os.makedirs(OUT, exist_ok=True)
for d in ['fonts', 'assets/bob', 'icons']:
    shutil.copytree(os.path.join(SRC, d), os.path.join(OUT, d), dirs_exist_ok=True)
TR = ['kurs.js', 'kurs-hi2.js'] + sorted(f for f in os.listdir(SRC) if re.fullmatch(r'kurs-tr\d*\.js', f))
for f in ['app.js', 'styles.css', *TR]:
    shutil.copy(os.path.join(SRC, f), os.path.join(OUT, f))

# gcode открывает справочник правил (data/g): его собирает leksikon-data/gram/gram_demo.mjs, упражнений там нет
write('config.js', "// Демоверсия: без базы и входа, всё хранится в браузере\nwindow.LEKSIKON_CONFIG = { app: 'demo', gcode: 'turkce-demo' };\n")
html = re.sub(r'<script src="kurs[^"]*"></script>\n', '', read('index.html'))
html = sub(html, '<script src="app.js"></script>', ''.join(f'<script src="{f}"></script>\n' for f in TR) + '<script src="app.js"></script>')
write('index.html', html)
write('manifest.webmanifest', sub(read('manifest.webmanifest'), 'Карточки для иностранных слов', 'Курс турецкого A1: слова, правила, упражнения, диалоги'))
sw = read('sw.js')
sw = re.sub(r"'leksikon-v(\d+)'", r"'turkcedemo-v\1'", sw)
sw = sub(sw, "k.startsWith('leksikon-')", "k.startsWith('turkcedemo-')")
sw = re.sub(r" 'kurs[^']*\.js',", '', sw)
sw = sub(sw, "'app.js',", "'app.js', " + ', '.join(f"'{f}'" for f in TR) + ',')
write('sw.js', sw)
write('README.md', '# ЛингвоБобрик: курс турецкого, демо\n\nСобирается из репозитория leksikon командой `python3 build_demo.py`. Здесь руками ничего не править.\n')
if not os.path.exists(os.path.join(OUT, 'data/g/index.bin')):
    print('нет справочника: node ../leksikon-data/gram/gram_demo.mjs data/g ../leksikon-data/gram/code.txt turkce-demo ../turkce-demo-app/data/g')
print('готово:', os.path.abspath(OUT))
