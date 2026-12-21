'use strict';
/* Связный курс турецкого: содержание тем и генератор заданий. Без интерфейса (он в app.js, раздел «курс»).
   Формы слов строятся по правилам, поэтому задания собираются из любых слов словаря N. */
(() => {
const BACK = 'aıou', FRONT = 'eiöü', VOW = BACK + FRONT, HARD = 'fstkçşhp';
const low = s => String(s).toLocaleLowerCase('tr');
const lastV = w => [...low(w)].reverse().find(c => VOW.includes(c)) || 'e';
const isBack = w => BACK.includes(lastV(w));
const isHard = w => HARD.includes(low(w).slice(-1));
const isName = w => /^[A-ZÇĞİÖŞÜ]/.test(w);
const loc = w => w + (isName(w) ? "'" : '') + (isHard(w) ? 't' : 'd') + (isBack(w) ? 'a' : 'e');
const miOf = w => ({ a: 'mı', ı: 'mı', e: 'mi', i: 'mi', o: 'mu', u: 'mu', ö: 'mü', ü: 'mü' })[lastV(w)];
const cap = s => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);
const capR = s => s.charAt(0).toUpperCase() + s.slice(1);
const rnd = a => a[Math.floor(Math.random() * a.length)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* места: слово → «где» по-русски */
const P = { ev: 'дома', okul: 'в школе', sınıf: 'в классе', ofis: 'в офисе', oda: 'в комнате', mutfak: 'на кухне', bahçe: 'в саду', hastane: 'в больнице', koridor: 'в коридоре', kantin: 'в столовой', masa: 'на столе', sandalye: 'на стуле', dolap: 'в шкафу', raf: 'на полке', çanta: 'в сумке', kutu: 'в коробке', duvar: 'на стене', yatak: 'на кровати', otobüs: 'в автобусе', tramvay: 'в трамвае', uçak: 'в самолёте', park: 'в парке', otel: 'в отеле', sokak: 'на улице', kafe: 'в кафе', market: 'в магазине', banka: 'в банке', eczane: 'в аптеке', köy: 'в деревне', araba: 'в машине', kütüphane: 'в библиотеке', lokanta: 'в ресторане', bavul: 'в чемодане', gemi: 'на корабле', tren: 'в поезде', durak: 'на остановке', İstanbul: 'в Стамбуле', Ankara: 'в Анкаре', Türkiye: 'в Турции', Moskova: 'в Москве', Londra: 'в Лондоне', Paris: 'в Париже' };
/* предметы: слово → [есть что, нет чего] */
const N = { kitap: ['книга', 'книги'], defter: ['тетрадь', 'тетради'], kalem: ['ручка', 'ручки'], anahtar: ['ключ', 'ключа'], telefon: ['телефон', 'телефона'], bilgisayar: ['компьютер', 'компьютера'], gazete: ['газета', 'газеты'], gözlük: ['очки', 'очков'], bardak: ['стакан', 'стакана'], tabak: ['тарелка', 'тарелки'], şemsiye: ['зонт', 'зонта'], para: ['деньги', 'денег'], çiçek: ['цветок', 'цветка'], harita: ['карта', 'карты'], ayna: ['зеркало', 'зеркала'], saat: ['часы', 'часов'], resim: ['картина', 'картины'], kedi: ['кошка', 'кошки'], bilet: ['билет', 'билета'], yastık: ['подушка', 'подушки'], çanta: ['сумка', 'сумки'], televizyon: ['телевизор', 'телевизора'], klima: ['кондиционер', 'кондиционера'], projektör: ['проектор', 'проектора'], kahve: ['кофе', 'кофе'], çay: ['чай', 'чая'] };
/* что где бывает, чтобы фразы были осмысленными */
const PN = { masa: 'kitap defter kalem bilgisayar gazete çiçek bardak telefon', çanta: 'anahtar kitap telefon para şemsiye bilet gözlük kalem', dolap: 'tabak bardak şemsiye çanta', raf: 'kitap saat çiçek gazete gözlük', duvar: 'resim harita saat ayna', yatak: 'yastık kedi kitap telefon', oda: 'bilgisayar ayna televizyon klima', mutfak: 'tabak bardak çay kahve', sandalye: 'kedi gazete çanta', sınıf: 'harita projektör klima bilgisayar', kutu: 'kalem anahtar para gözlük', bavul: 'şemsiye kitap gözlük', ofis: 'bilgisayar telefon klima kahve', araba: 'şemsiye telefon harita çanta' };
const pairs = Object.entries(PN).flatMap(([p, l]) => l.split(' ').map(n => [p, n]));
const WHO = [['bende', 'у меня'], ['sende', 'у тебя'], ['onda', 'у него'], ['bizde', 'у нас'], ['sizde', 'у вас'], ['onlarda', 'у них'], ["Ali'de", 'у Али'], ["Ayşe'de", 'у Айше'], ["Murat'ta", 'у Мурата'], ["Elif'te", 'у Элиф']];
const CARRY = ['anahtar', 'telefon', 'kitap', 'şemsiye', 'bilet', 'para', 'çanta', 'gözlük'];

const SK = {
  ae: '-da или -de', dt: '-da или -ta', ord: 'Книга на столе или на столе есть книга', var: 'Есть и нет: var, yok',
  mi: 'Вопрос с mı, mi, mu', neg: 'Не там: değil', per: 'У кого: bende, sende, onda', w: 'Слова темы',
};

/* одно задание: {t:'type|pick|order|listen', h, q, ru, a:[верные], sk:[навыки], ws:[слова]} */
const wl = (...w) => w;
const G = {
  loc: ([p]) => ({ t: 'type', h: 'Поставьте слово в нужную форму', q: p, ru: P[p], a: [loc(p)], sk: ['ae', 'dt'], ws: [p] }),
  locPick: ([p]) => { const s = p + (isName(p) ? "'" : ''); return { t: 'pick', h: 'Какая форма верная?', q: p, ru: P[p], a: [loc(p)], o: ['da', 'de', 'ta', 'te'].map(x => s + x), sk: ['ae', 'dt'], ws: [p] }; },
  is: ([p, n]) => ({ t: 'type', h: 'Скажите по-турецки', ru: `${capR(N[n][0])} ${P[p]}.`, a: [`${cap(n)} ${loc(p)}`], sk: ['ord', 'ae', 'dt'], ws: [p, n] }),
  va: ([p, n]) => ({ t: 'type', h: 'Скажите по-турецки', ru: `${capR(P[p])} есть ${N[n][0]}.`, a: [`${cap(loc(p))} ${n} var`, `${cap(loc(p))} bir ${n} var`], sk: ['var', 'ord', 'ae', 'dt'], ws: [p, n] }),
  yo: ([p, n]) => ({ t: 'type', h: 'Скажите по-турецки', ru: `${capR(P[p])} нет ${N[n][1]}.`, a: [`${cap(loc(p))} ${n} yok`], sk: ['var', 'ord', 'ae', 'dt'], ws: [p, n] }),
  qva: ([p, n]) => ({ t: 'type', h: 'Спросите по-турецки', ru: `${capR(P[p])} есть ${N[n][0]}?`, a: [`${cap(loc(p))} ${n} var mı`, `${cap(loc(p))} bir ${n} var mı`], end: '?', sk: ['mi', 'var', 'ae', 'dt'], ws: [p, n] }),
  qis: ([p, n]) => ({ t: 'type', h: 'Спросите по-турецки', ru: `${capR(N[n][0])} ${P[p]}?`, a: [`${cap(n)} ${loc(p)} ${miOf(loc(p))}`], end: '?', sk: ['mi', 'ord', 'ae', 'dt'], ws: [p, n] }),
  qwh: ([, n]) => ({ t: 'type', h: 'Спросите по-турецки', ru: `Где ${N[n][0]}?`, a: [`${cap(n)} nerede`, `Nerede ${n}`], end: '?', sk: ['ord'], ws: [n] }),
  neg: ([p, n]) => ({ t: 'type', h: 'Скажите по-турецки', ru: `${capR(N[n][0])} не ${P[p]}.`, a: [`${cap(n)} ${loc(p)} değil`], sk: ['neg', 'ae', 'dt'], ws: [p, n] }),
  but: ([p, n]) => { const p2 = rnd(pairs.filter(x => x[1] === n && x[0] !== p).map(x => x[0])); if (!p2) return G.neg([p, n]); return { t: 'type', h: 'Скажите по-турецки', ru: `${capR(N[n][0])} не ${P[p]}, а ${P[p2]}.`, a: [`${cap(n)} ${loc(p)} değil, ${loc(p2)}`], sk: ['neg', 'ae', 'dt'], ws: [p, p2, n] }; },
  ans: ([p, n]) => ({ t: 'type', h: `Ответьте: ${P[p]}`, q: `${cap(n)} nerede?`, a: [`${cap(loc(p))}`, `${cap(n)} ${loc(p)}`], sk: ['ae', 'dt'], ws: [p, n] }),
  ansNo: ([p, n]) => ({ t: 'type', h: 'Ответьте полной фразой: нет, нету', q: `${cap(loc(p))} ${n} var mı?`, a: [`Hayır, ${loc(p)} ${n} yok`, `${cap(loc(p))} ${n} yok`, 'Hayır, yok'], sk: ['var', 'ae', 'dt'], ws: [p, n] }),
  toQ: ([p, n], only) => { const v = only || Math.random() < .5, s = v ? `${cap(loc(p))} ${n} var` : `${cap(n)} ${loc(p)}`; return { t: 'type', h: 'Превратите в вопрос', q: s + '.', a: [`${s} ${v ? 'mı' : miOf(loc(p))}`], end: '?', sk: ['mi'], ws: [p, n] }; },
  toQv: x => G.toQ(x, true),
  toNo: ([p, n]) => { const v = Math.random() < .5, s = `${cap(v ? loc(p) : n)} ${v ? n : loc(p)}`; return { t: 'type', h: 'Скажите наоборот: нет или не там', q: v ? s + ' var.' : s + '.', a: [v ? s + ' yok' : s + ' değil'], sk: ['neg', 'var'], ws: [p, n] }; },
  err: ([p, n]) => { const ok = `${cap(n)} ${loc(p)}`, f = loc(p), hardBad = Math.random() < .5; const bad = hardBad ? f.slice(0, -2) + (f.slice(-2, -1) === 'd' ? 't' : 'd') + f.slice(-1) : f.slice(0, -1) + (f.slice(-1) === 'a' ? 'e' : 'a'); return { t: 'type', h: 'Здесь одна ошибка. Напишите фразу правильно', q: `${cap(n)} ${bad}.`, a: [ok], sk: [hardBad ? 'dt' : 'ae'], ws: [p, n] }; },
  ord: ([p, n]) => { const k = rnd(['va', 'qva', 'is']), g = G[k]([p, n]); return { ...g, t: 'order', h: 'Соберите фразу', a: g.a.map(x => x.replace(',', '')) }; },
  ear: ([p, n]) => { const g = G[rnd(['is', 'va', 'yo', 'qva'])]([p, n]); return { ...g, t: 'listen', h: 'Послушайте и запишите', ru: '', tr: g.ru, a: [g.a[0]] }; },
  per: ([, n]) => { const [w, r] = rnd(WHO); return { t: 'type', h: 'Скажите по-турецки', ru: `${capR(N[n][0])} ${r}.`, a: [`${cap(n)} ${w}`], sk: ['per'], ws: [n] }; },
  perQ: ([, n]) => { if (Math.random() < .4) return { t: 'type', h: 'Спросите по-турецки', ru: `У кого ${N[n][0]}?`, a: [`${cap(n)} kimde`, `Kimde ${n}`], end: '?', sk: ['per'], ws: [n] }; const [w, r] = rnd(WHO); return { t: 'type', h: 'Спросите по-турецки', ru: `${capR(N[n][0])} ${r}?`, a: [`${cap(n)} ${w} ${miOf(w)}`], end: '?', sk: ['per', 'mi'], ws: [n] }; },
  perN: ([, n]) => { const [w, r] = rnd(WHO); let x = rnd(WHO); if (x[0] === w) x = WHO.find(y => y[0] !== w); return { t: 'type', h: 'Скажите по-турецки', ru: `${capR(N[n][0])} не ${r}, а ${x[1]}.`, a: [`${cap(n)} ${w} değil, ${x[0]}`], sk: ['per', 'neg'], ws: [n] }; },
};
const PER = ['per', 'perQ', 'perN'];
/* какие задания тренируют навык */
const BY = { ae: ['loc', 'ans', 'err'], dt: ['loc', 'ans', 'err'], ord: ['is', 'va', 'ord', 'qwh'], var: ['va', 'yo', 'ansNo', 'toNo'], mi: ['qva', 'qis', 'toQ', 'toQv'], neg: ['neg', 'but', 'toNo'], per: PER };

/* доля верных среди последних ответов; мало данных — считаем средним */
const acc = h => !h || h.length < 3 ? .6 : h.reduce((s, x) => s + x, 0) / h.length;
/* gens — разрешённые виды; o: {h: история навыков, bad: слова с ошибками, known: слова из карточек, ear: есть озвучка} */
function make(gens, n, o) {
  o = o || {}; const H = o.h || {}, bad = o.bad || {}, known = o.known || new Set(), out = [], used = new Set(); let last = '';
  gens = gens.filter(g => g !== 'ear' || o.ear);
  const skip = o.skip || new Set(), prs = pairs.filter(x => !skip.has(x[0]) && !skip.has(x[1])), carry = CARRY.filter(w => !skip.has(w));
  const wG = g => { const s = Object.keys(BY).filter(k => BY[k].includes(g)); return 1 + (s.length ? 4 * Math.max(...s.map(k => 1 - acc(H[k]))) : 1); };
  const wP = w => (bad[w] ? 5 : 1) + (known.has(low(w)) ? 2 : 0);
  const pick = (a, w) => { const ws = a.map(w), t = ws.reduce((x, y) => x + y, 0); let r = Math.random() * t; for (let i = 0; i < a.length; i++) { r -= ws[i]; if (r <= 0) return a[i]; } return a[a.length - 1]; };
  for (let i = 0; out.length < n && i < n * 40; i++) {
    const pool = gens.length > 1 ? gens.filter(g => g !== last) : gens, g = pick(pool, wG);
    let arg;
    if (/^loc/.test(g)) { const all = Object.keys(P), hard = i % 2 === 0; arg = [pick(all.filter(w => isHard(w) === hard), wP)]; }
    else if (PER.includes(g)) arg = ['', pick(carry, wP)];
    else arg = pick(prs, x => wP(x[0]) + wP(x[1]));
    const q = G[g](arg), key = (q.t === 'order' ? 'o' : '') + (q.ru || q.q) + q.a[0];
    if (used.has(key) || (out.length && out[out.length - 1].ws[0] === q.ws[0])) continue;
    used.add(key); last = g; out.push({ ...q, g });
  }
  return out;
}
/* слова: сначала узнать по-турецки, потом вспомнить; всегда с русского */
function words(list, all) {
  const one = shuf(list).map(([tr, ru]) => ({ t: 'pick', h: 'Как это по-турецки?', ru, a: [tr], o: shuf([tr, ...shuf(all.filter(x => x[0] !== tr)).slice(0, 3).map(x => x[0])]), sk: ['w'], ws: [tr] }));
  const two = shuf(list).map(([tr, ru, alt]) => ({ t: 'type', h: 'Напишите по-турецки', ru, a: [tr, ...(alt || [])], sk: ['w'], ws: [tr] }));
  const out = []; for (let i = 0; i < one.length; i += 4) { const part = one.slice(i, i + 4), k = part.map(x => x.a[0]); out.push(...part, ...two.filter(x => k.includes(x.a[0]))); }
  return out;
}

/* проверка ответа: строгая, с объяснением причины. sk — какой навык подвёл */
const clean = s => low(s).replace(/̇/g, '').replace(/[’`´‘]/g, "'").replace(/[.!?;:"«»…,]/g, ' ').replace(/\s+/g, ' ').trim();
const flat = s => clean(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i');
const ON = { ben: 1, sen: 1, on: 1, biz: 1, siz: 1, onlar: 1 };
function why(g, e) {
  if (g === e) return null;
  if (/^m[ıiuü]$/.test(e)) return ['mi', `Нужна частица «${e}»: она подстраивается под последнюю гласную предыдущего слова.`];
  if (/^(var|yok)$/.test(e)) return ['var', 'var — есть, yok — нет.'];
  if (e === 'değil' && flat(g) !== flat(e)) return ['neg', '«Не там» — это değil, оно стоит после места.'];
  const m = e.match(/^(.+?)('?)([dt])([ae])$/);
  if (m) {
    const stem = m[1], x = g.replace("'", '').match(/^(.+)([dt])([ae])$/);
    if (e === 'onda' && g !== e) return ['per', 'o + da даёт onda: появляется n.'];
    if (g.replace("'", '') === stem) return [ON[stem] ? 'per' : 'ae', `Не хватает окончания: ${e}.`];
    if (x && x[1] === stem) {
      if (x[3] !== m[4]) return ['ae', `Последняя гласная в «${stem}» — ${lastV(stem)}, поэтому -${m[3]}${m[4]}.`];
      if (x[2] !== m[3]) return ['dt', m[3] === 't' ? `«${stem}» кончается на глухую ${stem.slice(-1)}, поэтому -t${m[4]}.` : `«${stem}» кончается не на глухую согласную, поэтому -d${m[4]}.`];
    }
  }
  if (flat(g) === flat(e)) return ['w', `Проверьте буквы: ${e}.`];
  return ['w', ''];
}
function check(v, q) {
  const x = clean(v); if (!x) return { ok: false, sk: [], note: '' };
  if (q.a.some(a => clean(a) === x)) return { ok: true };
  if (q.a.some(a => clean(a).replace(/'/g, '') === x.replace(/'/g, ''))) return { ok: true, note: 'Верно. У имён и названий перед окончанием ставится апостроф: ' + q.a[0] };
  let best = null;
  for (const a of q.a) {
    const E = clean(a).split(' '), X = x.split(' ');
    if (E.length === X.length && E.slice().sort().join() === X.slice().sort().join()) { best = { n: 0, sk: ['ord'], note: 'Слова верные, порядок другой. Место в начале и var в конце: «на столе есть книга». Предмет в начале: «книга на столе».' }; break; }
    if (E.length === X.length) {
      const d = E.map((e, i) => why(X[i], e)).filter(Boolean), r = { n: d.length, sk: [...new Set(d.map(y => y[0]))], note: d.map(y => y[1]).filter(Boolean).join(' ') };
      if (!best || r.n < best.n) best = r;
    } else if (!best) {
      const miss = E.filter(e => !X.includes(e)), k = miss.find(e => /^m[ıiuü]$/.test(e)) ? ['mi', 'В вопросе не хватает частицы mı или mi.'] : miss.find(e => /^(var|yok)$/.test(e)) ? ['var', 'В конце нужно var или yok.'] : miss.includes('değil') ? ['neg', 'Не хватает değil после места.'] : null;
      best = { n: 9, sk: k ? [k[0]] : [], note: k ? k[1] : '' };
    }
  }
  return { ok: false, sk: best.sk, note: best.note };
}

/* ---------- тема 4 ---------- */
const W1 = [['okul', 'Школа'], ['sınıf', 'Класс, аудитория'], ['ofis', 'Офис'], ['oda', 'Комната, номер в отеле'], ['mutfak', 'Кухня'], ['masa', 'Стол'], ['sandalye', 'Стул'], ['dolap', 'Шкаф'], ['raf', 'Полка'], ['duvar', 'Стена'], ['çanta', 'Сумка'], ['dosya', 'Папка с документами'], ['anahtar', 'Ключ'], ['nerede', 'Где']];
const W2 = [['gazete', 'Газета'], ['gözlük', 'Очки'], ['şemsiye', 'Зонт'], ['ayna', 'Зеркало'], ['çiçek', 'Цветок'], ['bardak', 'Стакан'], ['tabak', 'Тарелка'], ['harita', 'Карта'], ['yastık', 'Подушка'], ['var', 'Есть, имеется'], ['yok', 'Нет, отсутствует']];
const W3 = [['burada', 'Здесь'], ['orada', 'Там'], ['şimdi', 'Сейчас'], ['çünkü', 'Потому что'], ['bina', 'Здание'], ['üst kat', 'Верхний этаж'], ['alt kat', 'Нижний этаж'], ['yiyecek', 'Еда, продукты'], ['kimde', 'У кого'], ['değil', 'Не (отрицание места или признака)']];
const ALLW = [...W1, ...W2, ...W3];
const ex = l => `<ul class="kx">${l.map(([t, r]) => `<li><b lang="tr">${t}</b><span>${r}</span></li>`).join('')}</ul>`;
const T04 = {
  id: 't04', t: 'Где что находится', can: 'Скажете, где вещь или человек, спросите, есть ли что-то в номере или в офисе, и поймёте ответ.', gram: 'k04', words: ALLW,
  les: [
    { t: 'Где это?', s: [
      { k: 'words', t: 'Слова', list: W1 },
      { k: 'rule', t: 'Правило: окончание «где»', html: `
        <p>По-русски место показывают предлог и окончание: <em>в шкафу, на столе</em>. В турецком предлога нет, всё делает одно окончание в конце слова. Оно отвечает на вопросы <b>nerede?</b> (где?) и <b>kimde?</b> (у кого?) и называется местным падежом.</p>
        <p>У окончания четыре вида. Выбирают в два шага.</p>
        <h3>Шаг 1. Гласная: a или e</h3>
        <p>Смотрим на последнюю гласную слова. После <b>a, ı, o, u</b> будет <b>a</b>, после <b>e, i, ö, ü</b> будет <b>e</b>.</p>
        ${ex([['okul → okul<b class="cr">da</b>', 'в школе'], ['ev → ev<b class="cb">de</b>', 'дома']])}
        <h3>Шаг 2. Согласная: d или t</h3>
        <p>Если слово кончается на глухую <b>f, s, t, k, ç, ş, h, p</b>, вместо d пишем и произносим <b>t</b>. Во всех остальных случаях остаётся d.</p>
        <div class="tw"><table><tr><th></th><th>a, ı, o, u</th><th>e, i, ö, ü</th></tr><tr><th>обычно</th><td>-da: masa<b>da</b>, duvar<b>da</b></td><td>-de: ev<b>de</b>, bahçe<b>de</b></td></tr><tr><th>после глухой</th><td>-ta: dolap<b>ta</b>, raf<b>ta</b></td><td>-te: ofis<b>te</b>, otobüs<b>te</b></td></tr></table></div>
        <h3>Фраза целиком</h3>
        <p>Глагола «находится» нет: сначала предмет, потом место.</p>
        ${ex([['Kitap masada.', 'Книга на столе.'], ['Kitap nerede?', 'Где книга?']])}
        <h3>Нюансы</h3>
        <ul><li>«В», «на» и «у» не различаются: <b lang="tr">masada</b> это «на столе», <b lang="tr">dolapta</b> это «в шкафу». Подсказывает смысл.</li><li>После имён и названий ставится апостроф: <b lang="tr">İstanbul'da, Paris'te</b>.</li><li>Исключение: <b lang="tr">saat → saatte</b>, хотя последняя гласная a.</li></ul>` },
      { k: 'drill', t: 'Тренажёр форм', n: 16, gens: ['locPick', 'loc'], split: 4 },
      { k: 'drill', t: 'Фразы', n: 12, gens: ['is', 'qwh', 'ans', 'err'] },
      { k: 'dlg', t: 'Диалог: кого и что ищут в офисе', lines: [
        ['Elif', 'Merhaba! Murat nerede?'], ['', 'Он на кухне.', ['Mutfakta', 'O mutfakta', 'Murat mutfakta']],
        ['Elif', 'Dosya nerede?'], ['', 'Папка в шкафу.', ['Dosya dolapta', 'Dolapta']],
        ['Elif', 'Anahtar nerede?'], ['', 'Ключ на столе. А где Айше?', ['Anahtar masada. Ayşe nerede', 'Masada. Ayşe nerede', 'Anahtar masada. Peki Ayşe nerede', 'Masada. Peki Ayşe nerede']],
        ['Elif', 'Ayşe evde.'], ['', 'Спасибо!', ['Teşekkürler', 'Teşekkür ederim', 'Sağ ol', 'Sağol', 'Çok teşekkürler', 'Çok teşekkür ederim']]] },
    ] },
    { t: 'Есть и нет', s: [
      { k: 'warm', t: 'Разминка', n: 8, gens: ['loc', 'is', 'ans', 'err'] },
      { k: 'words', t: 'Слова', list: W2 },
      { k: 'rule', t: 'Правило: var и yok', html: `
        <p><b>Var</b> значит «есть, имеется», <b>yok</b> значит «нет, отсутствует». Они стоят в самом конце фразы и не меняются.</p>
        ${ex([['Odada klima var.', 'В номере есть кондиционер.'], ['Odada klima yok.', 'В номере нет кондиционера.']])}
        <h3>Что поставить первым</h3>
        <p>Порядок слов меняет смысл. Когда сообщаем, <em>что</em> есть в каком-то месте, начинаем с места и заканчиваем var. Когда говорим, <em>где</em> уже известная вещь, начинаем с вещи, и var не нужно.</p>
        <div class="tw"><table><tr><th>О чём речь</th><th>Порядок</th><th>Пример</th></tr><tr><td>Что там есть?</td><td>место + предмет + var</td><td lang="tr">Masada kitap <b>var</b>.<br>На столе есть книга.</td></tr><tr><td>Где эта вещь?</td><td>предмет + место</td><td lang="tr">Kitap masada.<br>Книга на столе.</td></tr></table></div>
        <h3>Вопрос</h3>
        <p>После var ставится <b>mı</b>, после yok ставится <b>mu</b>. Пишутся отдельно.</p>
        ${ex([['Otelde lokanta var mı?', 'В отеле есть ресторан?'], ['Evet, var. / Hayır, yok.', 'Да, есть. / Нет.']])}
        <h3>Нюансы</h3>
        <ul><li>Падеж предмета не меняется: по-русски «нет ключ<em>а</em>», по-турецки просто <b lang="tr">anahtar yok</b>.</li><li>Можно добавить <b lang="tr">bir</b>, «один, какой-то»: <b lang="tr">Masada bir kitap var.</b></li><li>На вопрос с var не отвечают одним hayır: добавляют <b lang="tr">yok</b>.</li></ul>` },
      { k: 'drill', t: 'Тренажёр: есть и нет', n: 14, gens: ['va', 'yo', 'is', 'ord'] },
      { k: 'drill', t: 'Вопросы и ответы', n: 12, gens: ['qva', 'ansNo', 'toQv', 'ear', 'ord'] },
      { k: 'dlg', t: 'Диалог: заселяемся в отель', lines: [
        ['Resepsiyonist', 'Hoş geldiniz!'], ['', 'Ответьте на приветствие.', ['Hoş bulduk']],
        ['Resepsiyonist', 'Buyurun, anahtar burada.'], ['', 'Спасибо. В номере есть кондиционер?', ['Teşekkürler. Odada klima var mı', 'Teşekkür ederim. Odada klima var mı', 'Sağ olun. Odada klima var mı', 'Odada klima var mı']],
        ['Resepsiyonist', 'Evet, var. Televizyon da var.'], ['', 'В отеле есть ресторан?', ['Otelde lokanta var mı', 'Otelde restoran var mı', 'Otelde bir lokanta var mı', 'Otelde bir restoran var mı']],
        ['Resepsiyonist', 'Hayır, lokanta yok ama kafe var.'], ['', 'Где кафе?', ['Kafe nerede', 'Nerede kafe']],
        ['Resepsiyonist', 'Alt katta.']] },
    ] },
    { t: 'Не там и у кого', s: [
      { k: 'warm', t: 'Разминка', n: 10, gens: ['loc', 'va', 'yo', 'qva', 'is', 'err'] },
      { k: 'words', t: 'Слова', list: W3 },
      { k: 'rule', t: 'Правило: değil, mı и bende', html: `
        <h3>Не там</h3>
        <p><b>Değil</b> отрицает место и стоит сразу после него. Сравните: yok говорит, что вещи нет вообще, değil говорит, что она в другом месте.</p>
        ${ex([['Kitap masada değil, çantada.', 'Книга не на столе, а в сумке.'], ['Masada kitap yok.', 'На столе нет книги.']])}
        <h3>Там ли?</h3>
        <p>В вопросе «да или нет» частица ставится после места. После -da и -ta это <b>mı</b>, после -de и -te это <b>mi</b>.</p>
        ${ex([['Kitap masada mı?', 'Книга на столе?'], ['Murat evde mi?', 'Мурат дома?']])}
        <h3>У кого</h3>
        <p>То же окончание с местоимением значит «у меня, у тебя»: вещь сейчас при этом человеке.</p>
        <div class="tw"><table><tr><td lang="tr"><b>bende</b></td><td>у меня</td><td lang="tr"><b>bizde</b></td><td>у нас</td></tr><tr><td lang="tr"><b>sende</b></td><td>у тебя</td><td lang="tr"><b>sizde</b></td><td>у вас</td></tr><tr><td lang="tr"><b>onda</b></td><td>у него, у неё</td><td lang="tr"><b>onlarda</b></td><td>у них</td></tr></table></div>
        ${ex([['Anahtar kimde?', 'У кого ключ?'], ["Anahtar Ayşe'de.", 'Ключ у Айше.']])}
        <h3>Нюансы</h3>
        <ul><li>В форме <b lang="tr">onda</b> появляется n: o + n + da.</li><li>Bende говорит о том, что при себе. Постоянное «у меня есть брат, машина» строится иначе, через принадлежность, это будет в теме про семью.</li></ul>` },
      { k: 'drill', t: 'Тренажёр: не там и у кого', n: 16, gens: ['neg', 'but', 'qis', 'per', 'perQ', 'perN', 'toNo'] },
      { k: 'text', t: 'Чтение: офис', tx: ['Ofis büyük bir binada. Binada altı kat var. Ofis üst katta, kantin alt katta. Ofiste beş masa ve büyük bir dolap var. Duvarda harita ve saat var.', 'Mutfakta çay ve kahve var ama yiyecek yok. Murat şimdi ofiste değil, bankada. Anahtar onda. Elif ofiste, çünkü bilgisayar orada.'], qs: [
        ['Kantin nerede?', ['Alt katta', 'Kantin alt katta']], ['Duvarda ne var?', ['Duvarda harita ve saat var', 'Harita ve saat var', 'Harita ve saat', 'Saat ve harita var', 'Saat ve harita', 'Duvarda saat ve harita var']], ['Mutfakta yiyecek var mı?', ['Hayır, yok', 'Yok', 'Hayır, mutfakta yiyecek yok', 'Mutfakta yiyecek yok', 'Hayır, yiyecek yok', 'Yiyecek yok']], ['Murat ofiste mi?', ['Hayır, bankada', 'Hayır, ofiste değil', 'Hayır, ofiste değil, bankada', 'Ofiste değil', 'Ofiste değil, bankada', 'Hayır, Murat ofiste değil, bankada', 'Murat ofiste değil, bankada', 'Hayır, Murat ofiste değil', 'Murat ofiste değil', 'Hayır, Murat bankada', 'Hayır, değil']], ['Anahtar kimde?', ["Murat'ta", "Anahtar Murat'ta", 'Onda', 'Anahtar onda']]] },
      { k: 'dlg', t: 'Диалог: где ключ', lines: [
        ['Murat', 'Anahtar sende mi?'], ['', 'Нет, не у меня. Ключ у Айше.', ["Hayır, bende değil. Anahtar Ayşe'de", "Hayır, bende değil. Ayşe'de", "Hayır, anahtar bende değil. Ayşe'de", "Bende değil. Anahtar Ayşe'de"]],
        ['Murat', 'Ayşe nerede? Evde mi?'], ['', 'Она не дома, а в офисе.', ['Evde değil, ofiste', 'O evde değil, ofiste', 'Ayşe evde değil, ofiste', 'Hayır, evde değil, ofiste', 'Hayır, o evde değil, ofiste', 'Hayır, Ayşe evde değil, ofiste']],
        ['Murat', 'Çantada ne var?'], ['', 'В сумке есть телефон и деньги.', ['Çantada telefon ve para var', 'Telefon ve para var', 'Çantada para ve telefon var', 'Para ve telefon var']],
        ['Murat', 'Şemsiye kimde?'], ['', 'Зонт у меня.', ['Şemsiye bende', 'Bende']]] },
      { k: 'free', t: 'Свой рассказ', task: 'Опишите свою комнату или рабочее место: 5–7 фраз. Что есть, чего нет, что где лежит, что у вас с собой. Потом прочитайте вслух.', sample: 'Odada bir masa ve bir dolap var. Masada bilgisayar ve kitap var. Duvarda ayna var. Odada televizyon yok. Kedi yatakta değil, sandalyede. Telefon bende, anahtar çantada.' },
    ] },
    { t: 'Проверка темы', s: [{ k: 'test', t: 'Проверка темы', n: 20, gens: ['loc', 'is', 'va', 'yo', 'qva', 'qis', 'but', 'per', 'perQ', 'ear', 'toNo', 'ansNo'] }] },
  ],
};
/* маршрут A1: строка — тема ещё не написана */
const ROUTE = ['Знакомство и приветствия', 'Звуки и гармония гласных', 'Это что и кто', T04, 'Числа и цены', 'Кто я и какой', 'Мой день: настоящее время', 'Куда и откуда', 'Желания и покупки', 'Семья: мой, твой, его', 'Страны и языки', 'Кого и что: винительный падеж', 'Часы и время', 'Дни, месяцы, планы', 'Что было вчера: прошедшее время', 'Как пройти', 'Здоровье и сравнение', 'Поездка: отель, трансфер, кафе'];
const MIX = ['loc', 'is', 'va', 'yo', 'qva', 'qis', 'but', 'per', 'perQ', 'err', 'ord', 'ear', 'toNo', 'ansNo', 'toQ'];
window.KURS = { SK, make, words, check, clean, loc, ROUTE, MIX, themes: { t04: T04 }, pool: [...new Set([...Object.keys(P), ...Object.keys(N)])], _: { G, pairs, P, N } };
})();
