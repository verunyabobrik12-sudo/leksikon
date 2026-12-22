#!/usr/bin/env python3
"""Собирает демоверсию курса турецкого (для показа преподавателям) из кода ЛингвоБобрика.

    python3 build_demo.py          # результат в ../turkce-demo-app

Сам ЛингвоБобрик эта сборка не меняет: файлы копируются, и правки демо накладываются только на копии.
Демо: без входа и синхронизации (данные в браузере посетителя), только курс турецкого и карточки его слов,
без хинди, готовых наборов и «Перенести из Claude»; грамматика — справочник правил без упражнений
(data/g собирает leksikon-data/gram/gram_demo.mjs, код открытый, в config.js); разминки во всех занятиях
(demo/kurs-tr7.js); в правиле про -yor добавлено demek → diyor.
Если правка не находит свой текст (код ЛингвоБобрика изменился), сборка остановится на assert: поправить строку здесь.
"""
import os, re, shutil

SRC = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(SRC, '..', 'turkce-demo-app')
DEMO_REV = 1   # поднимать при каждой новой сборке демо: версия кэша = версия ЛингвоБобрика + эта цифра

def read(p): return open(os.path.join(SRC, p), encoding='utf-8').read()
def write(p, s): open(os.path.join(OUT, p), 'w', encoding='utf-8').write(s)
def sub(s, a, b):
    assert s.count(a) == 1, a
    return s.replace(a, b)

os.makedirs(OUT, exist_ok=True)
for d in ['fonts', 'assets/bob', 'icons']:
    shutil.copytree(os.path.join(SRC, d), os.path.join(OUT, d), dirs_exist_ok=True)
TR = ['kurs.js', 'kurs-hi2.js'] + sorted(f for f in os.listdir(SRC) if re.fullmatch(r'kurs-tr\d*\.js', f))
for f in ['styles.css', *TR]:
    shutil.copy(os.path.join(SRC, f), os.path.join(OUT, f))
shutil.copy(os.path.join(SRC, 'demo/kurs-tr7.js'), os.path.join(OUT, 'kurs-tr7.js'))
TR.append('kurs-tr7.js')

# ---- app.js: режим демо
a = read('app.js')
a = sub(a, "const CASTOR = CFG.app === 'castor', FIBER = CFG.app === 'fiber';", "const CASTOR = false, FIBER = false, DEMO = true;   // сборка build_demo.py")
a = sub(a, "const OWNL = CASTOR ? 'es' : FIBER ? 'la' : '';", "const OWNL = 'tr';")
a = sub(a, "const KS = CASTOR ? {} : FIBER ? { la: window.KURSLA } : { tr: window.KURS, hi: window.KURSHI };", "const KS = { tr: window.KURS };")
a = sub(a, "const PRE = CASTOR ? 'lc.' : FIBER ? 'lf.' : '';", "const PRE = 'ld.';")   # localStorage и IndexedDB свои: github.io общий с ЛингвоБобриком
a = sub(a, "indexedDB.open(CASTOR ? 'lingvocastor' : FIBER ? 'lingvofiber' : 'leksikon', 1)", "indexedDB.open('lingvodemo', 1)")
a = sub(a, "GCACHE = CASTOR ? 'lc-gram' : 'lb-gram';", "GCACHE = 'ld-gram';")   # иначе демо стирало бы кэш грамматики ЛингвоБобрика
a = sub(a, "const hasTR = () => Object.values", "const hasTR = () => DEMO || Object.values")
a = sub(a, "const gShow = () => CASTOR || gOn() || hasTR();", "const gShow = () => true;")
a = sub(a, "function vGram() {\n", "function vGram() {\n  if (!gOn()) { if (!GR.err) gNeed(() => gUnlock(CFG.gcode || '')); return gWait('<h2>Грамматика</h2>'); }\n")
a = sub(a, "${S.deck.ist01a || !hasTR()", "${DEMO || S.deck.ist01a || !hasTR()")
a = sub(a, "${S.deck.bs19336738 || !hasTR()", "${DEMO || S.deck.bs19336738 || !hasTR()")
a = sub(a, "${decks().some(d => d.folder === TR_FOLDER) || !hasTR()", "${DEMO || decks().some(d => d.folder === TR_FOLDER) || !hasTR()")
a = sub(a, """  const acc = !SYNC_ON ? `<p class="mut">Синхронизация ещё не настроена: данные хранятся только на этом устройстве.</p>`""",
        """  const acc = DEMO ? `<p class="mut">Демоверсия без входа: прогресс хранится в этом браузере.</p>` : !SYNC_ON ? `<p class="mut">Синхронизация ещё не настроена: данные хранятся только на этом устройстве.</p>`""")
a = sub(a, """<h2 class="sh">Данные</h2><div class="panel"><h3>Перенести из Claude</h3>""", """<h2 class="sh">Данные</h2><div class="panel" hidden><h3>Перенести из Claude</h3>""")
a = sub(a, '<button data-act="settings"><b>Колода из Claude или резервная копия</b>', '<button data-act="settings"><b>Резервная копия</b>')
# справочник: заголовок, повторённый жирным в начале абзаца, не дублируем
a = sub(a, "function gHTML(h, P) {\n  return h.replace(", "function gHTML(h, P) {\n  return h.replace(/<h4>([^<]+)<\\/h4>(?=<p><b>\\1<\\/b>)/g, '').replace(")
write('app.js', a)

# ---- курс: правило про -yor
t3 = sub(read('kurs-tr3.js'), "        - *yemek → yiyor*: односложная основа *ye-* даёт *yi-*.\n",
         "        - *yemek → yiyor, demek → diyor*: в односложных основах *ye-* и *de-* гласная сужается до *i*: *yiyorum* «я ем», *ne diyorsun?* «что ты говоришь?».\n")
write('kurs-tr3.js', t3)

write('config.js', "// Демоверсия: без базы и входа, всё хранится в браузере. gcode открывает справочник правил (data/g)\nwindow.LEKSIKON_CONFIG = { app: 'demo', gcode: 'turkce-demo' };\n")
html = re.sub(r'<script src="kurs[^"]*"></script>\n', '', read('index.html'))
html = sub(html, '<script src="app.js"></script>', ''.join(f'<script src="{f}"></script>\n' for f in TR) + '<script src="app.js"></script>')
write('index.html', html)
write('manifest.webmanifest', sub(read('manifest.webmanifest'), 'Карточки для иностранных слов', 'Курс турецкого A1: слова, правила, упражнения, диалоги'))
sw = read('sw.js')
sw = re.sub(r"'leksikon-v(\d+)'", lambda m: f"'turkcedemo-v{m.group(1)}-{DEMO_REV}'", sw)
sw = sub(sw, "k.startsWith('leksikon-')", "k.startsWith('turkcedemo-')")
sw = re.sub(r" 'kurs[^']*\.js',", '', sw)
sw = sub(sw, "'app.js',", "'app.js', " + ', '.join(f"'{f}'" for f in TR) + ',')
write('sw.js', sw)
write('README.md', '# ЛингвоБобрик: курс турецкого, демо\n\nСобирается из репозитория leksikon командой `python3 build_demo.py`. Здесь руками ничего не править.\n')
if not os.path.exists(os.path.join(OUT, 'data/g/index.bin')):
    print('нет справочника: node ../leksikon-data/gram/gram_demo.mjs data/g ../leksikon-data/gram/code.txt turkce-demo ../turkce-demo-app/data/g')
print('готово:', os.path.abspath(OUT))
