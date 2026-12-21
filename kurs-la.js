'use strict';
/* Латынь (LingvoFiber): курс по жизни Горация, от детства в Венузии до «Exegi monumentum».
   Движок заданий общий с хинди и турецким (KENGINE в kurs-hi2.js), формат банков описан там.
   Латынь внутри русского текста выделяется *звёздочками*. Темы лежат в kurs-la1.js и дальше. */
(() => {
const nfc = s => String(s).normalize('NFC').trim();
/* долготы, j и регистр на проверку не влияют */
const clean = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0304\u0306]/g, '').normalize('NFC').replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/j/g, 'i').replace(/[.!?;:,"«»…—–()]/g, ' ').replace(/\s+/g, ' ').trim();
const SK = { w: 'Слова' };

const K = window.KURSLA = { L: 'la', of: 'латыни', by: 'По-латыни', by2: 'по-латыни', adj: 'мой латинский текст', ph: 'Quīntus…', folder: 'Курс латыни', rt: 'Маршрут',
  skid: 'tk:lsk', SK, make: () => [], check: (v, q) => ({ ok: q.a.some(a => clean(a) === clean(v)), sk: [], note: '' }), clean, ROUTE: [], SEC: {}, themes: {}, pool: [], _: {},
  about: 'Сюжет идёт через весь курс: жизнь Квинта Горация Флакка от детства в Венузии до славы первого поэта Рима. Грамматика идёт в порядке латинской системы: имя, глагол, синтаксис. Каждая тема опирается на уже пройденное.' };

/* проверка: порядок слов в латыни свободный, поэтому верны любые перестановки верных слов */
function check(v, q) {
  const x = clean(v); if (!x) return { ok: false, sk: [], note: '' };
  if (q.a.some(a => clean(a) === x)) return { ok: true };
  if (q.t === 'pick') return { ok: false, sk: [], note: q.hint || '' };
  const sorted = s => s.split(' ').sort().join(' '), X = x.split(' ');
  for (const a of q.a) if (sorted(clean(a)) === sorted(x)) return q.t === 'order' ? { ok: false, sk: [], note: 'Слова верные. Здесь нужен обычный порядок: ' + q.a[0] } : { ok: true, note: 'Верно: порядок слов в латыни свободный. Обычный порядок: ' + a };
  let best = null;
  for (const a of q.a) { const A = clean(a).split(' '), O = a.normalize('NFC').replace(/[.!?;:,"«»…—–()]/g, ' ').trim().split(/\s+/), miss = A.filter(w => !X.includes(w)), extra = X.filter(w => !A.includes(w)), n = miss.length + extra.length; if (!best || n < best.n) best = { n, miss: miss.map(w => O[A.indexOf(w)] || w), extra }; }
  const { miss, extra } = best, [m, e] = [miss[0], extra[0]];
  const stem = (a, b) => { a = clean(a); b = clean(b); let i = 0; while (i < a.length && a[i] === b[i]) i++; return i >= 3 && i >= Math.min(a.length, b.length) - 3; };
  const note = miss.length === 1 && extra.length === 1 ? (stem(m, e) ? `Проверьте окончание: не ${e}, а ${m}.` : `Вместо ${e} нужно ${m}.`) : miss.length && !extra.length ? `Не хватает: ${miss.join(', ')}.` : !miss.length && extra.length ? `Лишнее: ${extra.join(', ')}.` : '';
  return { ok: false, sk: [], note: [note, q.hint].filter(Boolean).join(' ') };
}
window.KENGINE(K, { nrm: clean, soft: clean, mark: s => s.replace(/\*([^*]+)\*/g, '<b lang="la">$1</b>'), check: (v, q) => check(v, q) });

const E = K._.E, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
/* глава для чтения. Строки — абзацы; [латынь|подсказка] — слово с переводом по нажатию; после строки --- идёт перевод */
E.read = (t, src, more) => {
  const [la, ru = ''] = src.split(/\n\s*---\s*\n/), P = s => s.split('\n').map(nfc).filter(Boolean);
  const word = p => esc(p).replace(/\[([^\]|]+)\|([^\]]+)\]/g, (_, w, g) => `<span class="lgw" data-act="kGloss" data-g="${g.trim()}">${w}</span>`);
  const html = `<p class="sm mut">Слова с точечным подчёркиванием можно нажать: появится перевод. Остальное вы уже знаете.</p><div class="lread" lang="la">${P(la).map((p, i) => `<p><span class="lno">${i + 1}</span>${word(p)}</p>`).join('')}</div>`
    + (ru ? `<details class="ltr"><summary>Перевод</summary>${P(ru).map(p => `<p>${esc(p)}</p>`).join('')}</details>` : '') + (more ? E.md(more) : '');
  return { k: 'rule', t, btn: 'Прочитано, дальше', html, plain: P(la).map(p => p.replace(/\[([^\]|]+)\|[^\]]+\]/g, '$1')) };
};
/* вопросы по прочитанной главе: текст главы виден рядом с вопросом */
/* строка «вопрос => верный | неверный | …» — выбор; «вопрос => ответ // другой верный» — ответ вписывают */
E.qs = (t, R, src) => { const T = E.text(t, R.plain.join('\n'), ''); T.qs = src.split('\n').map(nfc).filter(Boolean).map(l => { const i = l.indexOf(' => '), q = l.slice(0, i).trim(), r = l.slice(i + 4); return r.includes(' | ') ? [q, [r.split(' | ')[0].trim()], r.split(' | ').map(nfc)] : [q, r.split(' // ').map(nfc)]; }); return T; };
E.culture = (t, s) => ({ ...E.rule(t, s), btn: 'Дальше' });

K.put = o => { const T = E.theme(o); const i = K.ROUTE.findIndex(x => x.id === o.id); K.ROUTE[i] = T; return T; };
/* маршрут: [раздел, подпись, [[id, тема, глава]]] */
const PLAN = [
  ['Часть I. Венузия', 'Детство Квинта. Настоящее время, первое и второе склонения, все падежи', [
    ['c01', 'Произношение и ударение. Именительный падеж', 'Caput I. Venusia'],
    ['c02', 'Винительный падеж. Прямое дополнение', 'Caput II. Capella'],
    ['c03', 'Множественное число. Четыре спряжения', 'Caput III. In agrō'],
    ['c04', 'Прилагательные I–II склонения. Средний род', 'Caput IV. Praecō'],
    ['c05', 'Предлоги. Аблатив места и орудия', 'Caput V. Fōns Bandusiae'],
    ['c06', 'Все лица настоящего времени. Императив и вокатив', 'Caput VI. Palumbēs'],
    ['c07', 'Генитив и датив. Полная парадигма I–II склонений', 'Caput VII. Lūdus Flāviī'],
    ['c08', 'Имперфект. Инфинитив. Глагол posse', 'Caput VIII. Diomēdēs'],
    ['c09', 'III склонение: согласные основы', 'Caput IX. Post Cannās'],
    ['c10', 'III склонение: основы на -i. Прилагательные III склонения', 'Caput X. Via Appia'],
    ['c11', 'Будущее время', 'Caput XI. Rōmam!'] ]],
  ['Часть II. Рим', 'Школа Орбилия и конец республики. Перфектная система, пассив, местоимения', [
    ['c12', 'Перфект. Основы перфекта', 'Caput XII. Iter'],
    ['c13', 'Личные, возвратные и притяжательные местоимения. is, ea, id', 'Caput XIII. Orbilius plāgōsus'],
    ['c14', 'Плюсквамперфект и второе будущее', 'Caput XIV. Odyssīa'],
    ['c15', 'Страдательный залог: система инфекта', 'Caput XV. Forum'],
    ['c16', 'IV и V склонения', 'Caput XVI. Rēs pūblica'],
    ['c17', 'Страдательный залог: система перфекта. Причастие прошедшего времени', 'Caput XVII. Ālea iacta est'],
    ['c18', 'Указательные местоимения: hic, ille, iste, ipse, īdem', 'Caput XVIII. Triumphus'],
    ['c19', 'Относительное и вопросительное местоимения', 'Caput XIX. Toga virīlis'],
    ['c20', 'Степени сравнения. Наречия', 'Caput XX. Lūdī'] ]],
  ['Часть III. Афины и война', 'Академия, мартовские иды, Филиппы. Синтаксис имени и причастия', [
    ['c21', 'Числительные. Римский календарь', 'Caput XXI. Īdūs Mārtiae'],
    ['c22', 'Accusativus cum infinitivo', 'Caput XXII. Acadēmīa'],
    ['c23', 'Причастие настоящего времени. Ablativus absolutus', 'Caput XXIII. Brūtus'],
    ['c24', 'Отложительные глаголы', 'Caput XXIV. Philippī'],
    ['c25', 'Неправильные глаголы: īre, ferre, velle, fierī', 'Caput XXV. Paupertās audāx'] ]],
  ['Часть IV. Поэт', 'Вергилий, Меценат, сабинская усадьба. Конъюнктив и сложное предложение', [
    ['c26', 'Конъюнктив: формы и независимые употребления', 'Caput XXVI. Scrība'],
    ['c27', 'Придаточные цели и следствия. Cum historicum', 'Caput XXVII. Maecēnās'],
    ['c28', 'Consecutio temporum. Косвенный вопрос', 'Caput XXVIII. Iter Brundisīnum'],
    ['c29', 'Герундий, герундив, супин', 'Caput XXIX. Hoc erat in vōtīs'],
    ['c30', 'Условные предложения. Косвенная речь', 'Caput XXX. Augustus'],
    ['c31', 'Стихосложение. Чтение од', 'Caput XXXI. Exēgī monumentum'] ]],
];
PLAN.forEach(([sec, d2, l]) => { K.SEC[K.ROUTE.length] = [sec, d2]; l.forEach(([id, t, d]) => K.ROUTE.push({ id, t, d })); });
})();
