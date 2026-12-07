'use strict';
(() => {
const CFG = window.LEKSIKON_CONFIG || {};
const SYNC_ON = !!(CFG.url && CFG.key);

/* ---------- utils ---------- */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const now = () => Date.now();
const DAY = 864e5;
const pl = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 10 || h >= 20) ? b : c; };
const cards = n => n + ' ' + pl(n, 'карточка', 'карточки', 'карточек');
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => ymd(new Date());
const LANGS = [['en','английский'],['de','немецкий'],['fr','французский'],['es','испанский'],['it','итальянский'],['pl','польский'],['pt','португальский'],['tr','турецкий'],['lt','литовский'],['zh','китайский'],['ja','японский'],['ko','корейский'],['xx','другой']];
const langName = c => (LANGS.find(l => l[0] === c) || ['', 'другой'])[1];
const RL = ['Новые', 'Не помню', 'Смутно', 'Средне', 'Почти', 'Знаю'];
const SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
const STAR = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>';

/* ---------- local store (IndexedDB) ---------- */
let idb = null;
const req = r => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const store = (n, m) => idb.transaction(n, m).objectStore(n);
const kvGet = k => idb ? req(store('kv', 'readonly').get(k)) : Promise.resolve(null);
const kvSet = (k, v) => idb ? req(store('kv', 'readwrite').put(v, k)) : Promise.resolve();
const itemPut = (k, v) => idb ? req(store('items', 'readwrite').put(v, k)).catch(storeErr) : Promise.resolve();
function itemsAll() { return new Promise((res, rej) => { const out = []; const c = store('items', 'readonly').openCursor(); c.onsuccess = () => { const cur = c.result; if (cur) { out.push([cur.key, cur.value]); cur.continue(); } else res(out); }; c.onerror = () => rej(c.error); }); }
function openIDB() { return new Promise((res, rej) => { const r = indexedDB.open('leksikon', 1); r.onupgradeneeded = () => { const d = r.result; d.createObjectStore('items'); d.createObjectStore('kv'); }; r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
let storeWarned = false;
function storeErr(e) { console.warn(e); if (!storeWarned) { storeWarned = true; toast('Память устройства переполнена или недоступна'); } }

let S = { deck: {}, card: {}, day: {}, set: {} };
const tombs = {};
const dirty = new Set();
const splitKey = key => { const i = key.indexOf(':'); return [key.slice(0, i), key.slice(i + 1)]; };
const getAny = key => { const [k, id] = splitKey(key); return (S[k] && S[k][id]) || tombs[key]; };

function put(k, o) {
  const prev = S[k][o.id];
  o = { ...o, k, mod: Math.max(now(), ((prev && prev.mod) || 0) + 1, (o.mod || 0) + 1) };
  const key = k + ':' + o.id;
  S[k][o.id] = o; delete tombs[key]; dirty.add(key);
  itemPut(key, { ...o, dirty: 1 }); scheduleSync();
  return o;
}
function del(k, id) {
  const o = S[k][id]; if (!o) return;
  const key = k + ':' + id, t = { k, id, del: 1, mod: Math.max(now(), o.mod + 1) };
  delete S[k][id]; tombs[key] = t; dirty.add(key);
  itemPut(key, { ...t, dirty: 1 }); scheduleSync();
}
const setts = () => ({ goal: 20, auto: false, rate: 0.9, ...(S.set.main || {}) });
const saveSet = o => put('set', { ...setts(), ...o, id: 'main' });

/* ---------- cloud sync (Supabase REST) ---------- */
let sess = null, syncing = false, again = false, syncT = null, syncState = 'local', syncMsg = '';
function scheduleSync(ms) { if (!sess) return; clearTimeout(syncT); syncT = setTimeout(sync, ms ?? 1500); }
async function call(path, opt = {}, auth = true) {
  const h = { apikey: CFG.key, 'Content-Type': 'application/json', ...(opt.headers || {}) };
  if (auth && sess) h.Authorization = 'Bearer ' + sess.access_token;
  const r = await fetch(CFG.url.replace(/\/$/, '') + path, { ...opt, headers: h });
  const t = await r.text(); let j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {}
  if (!r.ok) { const e = new Error((j && (j.msg || j.message || j.error_description || j.error)) || ('HTTP ' + r.status)); e.status = r.status; e.code = j && (j.error_code || j.code); throw e; }
  return j;
}
function setSess(j) {
  sess = { access_token: j.access_token, refresh_token: j.refresh_token, expires_at: j.expires_at || Math.floor(now() / 1000) + (j.expires_in || 3600), user: { id: j.user.id, email: j.user.email } };
  return kvSet('sess', sess);
}
async function ensureToken() {
  if (sess.expires_at * 1000 - now() > 90e3) return;
  try { await setSess(await call('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: JSON.stringify({ refresh_token: sess.refresh_token }) }, false)); }
  catch (e) { if (e.status === 400 || e.status === 401 || e.status === 403) { sess = null; await kvSet('sess', null); setSync('err', 'Вход истёк, войдите снова'); } throw e; }
}
function setSync(st, msg) {
  syncState = st; syncMsg = msg || '';
  const el = $('#sync'); if (!el) return;
  const txt = { local: SYNC_ON ? 'Войти для синхронизации' : 'На этом устройстве', ok: 'Синхронизировано', busy: 'Синхронизирую…', off: 'Офлайн: всё сохранено', err: msg || 'Ошибка синхронизации' }[st];
  el.className = 'sync ' + st; el.lastElementChild.textContent = txt;
}
const fixTs = s => new Date(String(s).replace(/(\.\d{3})\d+/, '$1')).getTime();
async function sync() {
  if (!sess || !SYNC_ON) { setSync('local'); return; }
  if (syncing) { again = true; return; }
  if (!navigator.onLine) { setSync('off'); return; }
  syncing = true; setSync('busy');
  let changed = false;
  try {
    await ensureToken();
    const keys = [...dirty];
    for (let i = 0; i < keys.length; i += 100) {
      const rows = keys.slice(i, i + 100).map(key => { const o = getAny(key); return o ? { user_id: sess.user.id, id: key, kind: o.k, data: o.del ? null : o, mod: o.mod, deleted: !!o.del } : null; }).filter(Boolean);
      if (!rows.length) continue;
      await call('/rest/v1/items?on_conflict=user_id,id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(rows) });
      rows.forEach(r => { const cur = getAny(r.id); if (cur && cur.mod === r.mod) { dirty.delete(r.id); itemPut(r.id, { ...cur }); } else if (!cur) dirty.delete(r.id); });
    }
    const since = (await kvGet('since')) || '1970-01-01T00:00:00Z';
    let cursor = new Date(Math.max(0, fixTs(since) - 300e3)).toISOString(), last = since;
    for (let page = 0; page < 100; page++) {
      const rows = await call('/rest/v1/items?select=id,kind,data,mod,deleted,srv&srv=gt.' + encodeURIComponent(cursor) + '&order=srv.asc&limit=1000');
      for (const r of rows) {
        const [k, id] = splitKey(r.id); if (!S[k]) continue;
        const loc = getAny(r.id);
        if (loc && loc.mod >= r.mod) continue;
        if (r.deleted) { delete S[k][id]; tombs[r.id] = { k, id, del: 1, mod: r.mod }; itemPut(r.id, tombs[r.id]); }
        else { const o = { ...r.data, k, id, mod: r.mod }; S[k][id] = o; delete tombs[r.id]; itemPut(r.id, o); }
        dirty.delete(r.id); changed = true;
      }
      if (rows.length) { cursor = rows[rows.length - 1].srv; if (fixTs(cursor) > fixTs(last)) last = cursor; }
      if (rows.length < 1000) break;
    }
    await kvSet('since', last);
    setSync(dirty.size ? 'busy' : 'ok');
  } catch (e) {
    console.warn(e);
    if (!sess) {} else if (!navigator.onLine || e instanceof TypeError) setSync('off');
    else setSync('err', e.status === 404 ? 'Нет таблицы items в базе' : 'Ошибка синхронизации');
  }
  syncing = false;
  if (changed && !busyView()) render();
  if (again) { again = false; scheduleSync(300); }
}
const busyView = () => ['study', 'learn', 'test', 'match'].includes(view.name) || !!$('#modal').innerHTML || (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName));
async function signIn(email, pass, signup) {
  if (signup) {
    const j = await call('/auth/v1/signup', { method: 'POST', body: JSON.stringify({ email, password: pass }) }, false);
    if (!j.access_token) return 'confirm';
    await setSess(j);
  } else await setSess(await call('/auth/v1/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email, password: pass }) }, false));
  Object.keys(S).forEach(k => Object.values(S[k]).forEach(o => dirty.add(k + ':' + o.id)));
  Object.keys(tombs).forEach(k => dirty.add(k));
  sync(); return 'ok';
}
async function signOut() { try { await call('/auth/v1/logout', { method: 'POST' }); } catch (e) {} sess = null; await kvSet('sess', null); await kvSet('since', null); setSync('local'); }

/* ---------- model ---------- */
const decks = () => Object.values(S.deck).sort((a, b) => (b.used || b.created) - (a.used || a.created));
const cardsOf = id => Object.values(S.card).filter(c => c.deck === id).sort((a, b) => a.created - b.created);
const folders = () => [...new Set(decks().map(d => d.folder || '').filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ru'));
function stats(cs) { const n = cs.length, by = [0, 0, 0, 0, 0, 0]; let sum = 0, due = 0; const t = now(); cs.forEach(c => { by[c.conf || 0]++; sum += c.conf || 0; if (c.conf && c.due <= t) due++; }); return { n, by, m: n ? Math.round(sum / (5 * n) * 100) : 0, due, fresh: by[0] }; }
const IV = { 1: 10 * 60e3, 2: DAY, 3: 3 * DAY, 4: 7 * DAY, 5: 21 * DAY };
function rated(c, r) { const n = { ...c }; n.conf = r; n.reps = (n.reps || 0) + 1; n.streak = r >= 4 ? (n.streak || 0) + 1 : 0; let iv = IV[r]; if (r >= 4) iv *= Math.pow(1.7, Math.max(0, n.streak - 1)); n.due = now() + Math.min(iv, 180 * DAY); n.seen = now(); return n; }
function newCard(deck, o) { return { id: uid(), deck, term: '', tr: '', ex: '', note: '', img: '', star: false, conf: 0, due: 0, reps: 0, streak: 0, created: now() + Math.random(), ...o }; }
function newDeck(name, lang, folder) { return put('deck', { id: uid(), name: name || 'Новый набор', lang: lang || 'en', dir: 'fwd', folder: folder || '', created: now(), used: now(), best: 0 }); }
function touch(id) { const d = S.deck[id]; if (d) put('deck', { ...d, used: now() }); }
function logDay(ok) { const d = today(); const o = S.day[d] || { id: d, n: 0, ok: 0 }; put('day', { ...o, n: (o.n || 0) + 1, ok: (o.ok || 0) + (ok ? 1 : 0) }); }
function streakDays() { const d = new Date(); let s = 0; if (!(S.day[ymd(d)] && S.day[ymd(d)].n)) d.setDate(d.getDate() - 1); while (S.day[ymd(d)] && S.day[ymd(d)].n) { s++; d.setDate(d.getDate() - 1); } return s; }
function fmtDue(c) { if (!c.conf) return 'новая'; const d = c.due - now(); if (d <= 0) return 'повторить сейчас'; if (d < 3600e3) return 'через ' + Math.max(1, Math.round(d / 60e3)) + ' мин'; if (d < DAY) return 'через ' + Math.round(d / 3600e3) + ' ч'; const n = Math.round(d / DAY); return 'через ' + n + ' ' + pl(n, 'день', 'дня', 'дней'); }
function barHTML(st, big) { if (!st.n) return `<div class="bar${big ? ' big' : ''}"></div>`; return `<div class="bar${big ? ' big' : ''}">${[1, 2, 3, 4, 5, 0].map(k => st.by[k] ? `<span ${big ? `data-act="filt" data-k="${k}" title="${RL[k]}: ${st.by[k]}"` : ''} style="width:${st.by[k] / st.n * 100}%;background:var(--c${k})"></span>` : '').join('')}</div>`; }
function srcCards(src) {
  const live = Object.values(S.card).filter(c => S.deck[c.deck]); let cs;
  if (src.t === 'deck') cs = live.filter(c => c.deck === src.id);
  else if (src.t === 'folder') { const ids = new Set(decks().filter(d => (d.folder || '') === src.f).map(d => d.id)); cs = live.filter(c => ids.has(c.deck)); }
  else if (src.t === 'due') { const t = now(); cs = live.filter(c => c.conf && c.due <= t); }
  else if (src.t === 'ids') cs = src.ids.map(i => S.card[i]).filter(Boolean);
  else cs = live;
  if (src.star) cs = cs.filter(c => c.star);
  return cs.sort((a, b) => a.created - b.created);
}
function srcName(src) { if (src.t === 'all' && src.star) return 'Избранное'; return src.t === 'deck' ? (S.deck[src.id] || {}).name || 'Набор' : src.t === 'folder' ? 'Папка «' + src.f + '»' : src.t === 'due' ? 'Все срочные' : src.t === 'ids' ? 'Ошибки' : 'Все наборы'; }
const backAct = src => src.t === 'deck' ? `data-act="open" data-id="${esc(src.id)}"` : 'data-act="home"';
const dirOf = c => (S.deck[c.deck] || {}).dir || 'fwd';
const langOf = c => (S.deck[c.deck] || {}).lang;

/* ---------- speech (device voices, work offline) ---------- */
function speak(text, lang) {
  if (!text || !window.speechSynthesis) return;
  try {
    const u = new SpeechSynthesisUtterance(text);
    if (lang && lang !== 'xx') { u.lang = lang; const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith(lang)); if (v) u.voice = v; }
    u.rate = setts().rate; speechSynthesis.cancel(); speechSynthesis.speak(u);
  } catch (e) {}
}
const canSpeak = !!window.speechSynthesis;

/* ---------- ui helpers ---------- */
let toastT = null, undoFn = null, view = { name: 'home' }, post = null, timer = null, edit = null, pendImg = '', fileTarget = null;
const app = $('#app');
function toast(msg, undo) { undoFn = undo || null; $('#toast').innerHTML = `<div class="toast" role="status"><span>${esc(msg)}</span>${undo ? '<button data-act="undo">Вернуть</button>' : ''}</div>`; clearTimeout(toastT); toastT = setTimeout(() => { $('#toast').innerHTML = ''; undoFn = null; }, 5000); }
function modal(html) { $('#modal').innerHTML = html ? `<div class="ov" data-act="ovClose"><div class="dlg" role="dialog" aria-modal="true">${html}</div></div>` : ''; const f = $('#modal [autofocus]'); if (f) f.focus(); }
function go(name, p) { if (timer) { clearInterval(timer); timer = null; } view = { name, ...(p || {}) }; render(); window.scrollTo(0, 0); }
function render() {
  post = null;
  const f = { home: vHome, deck: vDeck, study: vStudy, learn: vLearn, test: vTest, match: vMatch, stats: vStats, settings: vSettings }[view.name] || vHome;
  app.innerHTML = f();
  $$('.nav button').forEach(b => b.classList.toggle('on', b.dataset.act === view.name || (b.dataset.act === 'home' && view.name === 'deck')));
  if (post) post();
}
function readImg(file, max) { return new Promise((res, rej) => { const u = URL.createObjectURL(file), im = new Image(); im.onload = () => { const k = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)); const c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); res(c); }; im.onerror = () => { URL.revokeObjectURL(u); rej(new Error('img')); }; im.src = u; }); }
const toDataURL = async f => (await readImg(f, 560)).toDataURL('image/jpeg', .74);

/* ---------- home ---------- */
function vHome() {
  const ds = decks(), all = srcCards({ t: 'all' }), st = stats(all), s = setts();
  const done = (S.day[today()] || {}).n || 0, sk = streakDays(), stars = all.filter(c => c.star).length;
  const groups = [...folders().map(f => [f, ds.filter(d => d.folder === f)]), ['', ds.filter(d => !d.folder)]].filter(g => g[1].length);
  return `<section class="hero band"><div class="wrap hero-in">
    <div class="today"><span>Сегодня</span><div class="big">${done}<small> / ${s.goal} ${pl(s.goal, 'карточки', 'карточек', 'карточек')}</small></div>
      <div class="gbar"><span style="width:${Math.min(100, done / Math.max(1, s.goal) * 100)}%"></span></div>
      <div class="hstats"><span><b>${sk}</b>${pl(sk, 'день', 'дня', 'дней')} подряд</span><span><b>${st.due}</b>к повторению</span><span><b>${st.m}%</b>освоено всего</span></div></div>
    <div class="hero-act"><button class="btn on-co" data-act="study" data-src="due" ${st.due ? '' : 'disabled'}>Повторить срочное${st.due ? ' (' + st.due + ')' : ''}</button>${stars ? `<button class="btn on-co ghost" data-act="study" data-src="star">Избранное (${stars})</button>` : ''}<button class="btn on-co ghost" data-act="newDeck">Новый набор</button></div>
  </div></section>
  <section class="band"><div class="wrap">${ds.length ? groups.map(([f, list]) => {
    const fs = stats(srcCards({ t: 'folder', f }));
    return `<div class="fold"><div class="row sp"><h3>${f ? esc(f) : (groups.length > 1 ? 'Без папки' : 'Наборы')}</h3>${f ? `<div class="row"><span class="sm mut">${fs.m}% · ${cards(fs.n)}</span><button class="btn sm" data-act="study" data-src="folder" data-f="${esc(f)}" ${fs.n ? '' : 'disabled'}>Учить всю папку</button></div>` : ''}</div><div class="grid">${list.map(tile).join('')}</div></div>`;
  }).join('') : emptyHome()}</div></section>`;
}
function tile(d) {
  const st = stats(cardsOf(d.id));
  return `<div class="deck" data-act="open" data-id="${esc(d.id)}" tabindex="0" role="button">
  <div><h3>${esc(d.name)}</h3><p class="sm mut">${esc(langName(d.lang))} · ${cards(st.n)}</p></div>
  <div class="meta"><div><div class="pct">${st.m}%</div><span class="sm mut">освоено</span></div><span class="sm" style="text-align:right">${st.due ? `<b>${st.due}</b> к повторению` : st.fresh ? `<b>${st.fresh}</b> ${pl(st.fresh, 'новая', 'новые', 'новых')}` : '<span class="mut">всё повторено</span>'}</span></div>
  ${barHTML(st)}
  <div class="row"><button class="btn pri sm" data-act="study" data-src="deck" data-id="${esc(d.id)}" ${st.n ? '' : 'disabled'}>Учить</button><button class="btn sm" data-act="learn" data-id="${esc(d.id)}" ${st.n > 1 ? '' : 'disabled'}>Заучивание</button><button class="btn sm" data-act="test" data-id="${esc(d.id)}" ${st.n > 1 ? '' : 'disabled'}>Тест</button></div></div>`;
}
function emptyHome() {
  return `<div class="empty">
  <button data-act="settings"><b>Перенести из Claude</b><span class="mut">Наборы, которые Claude составил по фото, копируются кнопкой «В приложение» и вставляются сюда.</span></button>
  <button data-act="newDeck"><b>Создать набор</b><span class="mut">Слово, перевод, картинка, пример. Можно вставить список из Quizlet.</span></button>
  <button data-act="demo"><b>Посмотреть на примере</b><span class="mut">12 английских слов о путешествиях, часть уже «выучена», чтобы было видно, как работает повторение.</span></button></div>`;
}

/* ---------- deck ---------- */
function vDeck() {
  const d = S.deck[view.id]; if (!d) { view = { name: 'home' }; return vHome(); }
  const all = cardsOf(d.id), st = stats(all), q = (view.q || '').toLowerCase(), stars = all.filter(c => c.star).length;
  let cs = all; if (view.k != null) cs = cs.filter(c => (c.conf || 0) === view.k); if (view.starOnly) cs = cs.filter(c => c.star); if (q) cs = cs.filter(c => (c.term + ' ' + c.tr + ' ' + (c.ex || '')).toLowerCase().includes(q));
  post = () => { if (view.focus) { const e = $('#nt'); if (e) e.focus(); view.focus = false; } };
  const so = view.starOnly ? ' data-star="1"' : '';
  return `<section class="band"><div class="wrap">
  <button class="link" data-act="home">← Все наборы</button>
  <div class="dh"><div><h2>${esc(d.name)}</h2><p class="mut" style="margin-top:6px">${d.folder ? esc(d.folder) + ' · ' : ''}${esc(langName(d.lang))} · ${cards(st.n)} · ${st.due ? st.due + ' к повторению' : 'срочных нет'}</p>
    <div class="modes">
      <button class="mode pri" data-act="study" data-src="deck" data-id="${esc(d.id)}"${so} ${st.n ? '' : 'disabled'}><b>Карточки</b><span>оценка 1–5, слабые чаще</span></button>
      <button class="mode" data-act="learn" data-id="${esc(d.id)}"${so} ${st.n > 1 ? '' : 'disabled'}><b>Заучивание</b><span>выбор, потом написание</span></button>
      <button class="mode" data-act="test" data-id="${esc(d.id)}" ${st.n > 1 ? '' : 'disabled'}><b>Тест</b><span>с оценкой в конце</span></button>
      <button class="mode" data-act="match" data-id="${esc(d.id)}" ${st.n > 2 ? '' : 'disabled'}><b>Подбор пар</b><span>на время</span></button>
    </div>
    <div class="row" style="margin-top:12px"><label class="chk sm"><input type="checkbox" id="starOnly" ${view.starOnly ? 'checked' : ''} ${stars ? '' : 'disabled'}>Только избранные (${stars})</label><button class="btn sm" data-act="deckSet">Настройки набора</button></div></div>
    <div><div class="big">${st.m}%</div><span class="mut sm">освоено: сумма оценок от максимума</span>
      <div style="margin-top:14px">${barHTML(st, true)}</div>
      <div class="lg">${[1, 2, 3, 4, 5, 0].map(k => `<button style="--k:var(--c${k})" class="${view.k === k ? 'sel' : ''}" data-act="filt" data-k="${k}"><b>${st.by[k]}</b>${RL[k]}</button>`).join('')}</div></div></div>
  <div class="add"><input type="text" id="nt" placeholder="Слово или фраза" autocomplete="off" autocapitalize="off" aria-label="Слово"><input type="text" id="ntr" placeholder="Перевод" autocomplete="off" aria-label="Перевод">
    <button class="btn" data-act="pickImg" data-for="new">${pendImg ? `<img class="thumb" style="width:26px;height:26px" src="${pendImg}" alt="">` : ''}Картинка</button><button class="btn pri" data-act="addCard">Добавить</button></div>
  <div class="row sp" style="margin-top:16px"><div style="flex:1;max-width:360px"><input type="search" id="q" placeholder="Поиск по набору" value="${esc(view.q || '')}" aria-label="Поиск"></div>
    <div class="row">${view.k != null ? `<button class="btn sm" data-act="filt" data-k="-1">Показать все</button>` : ''}<button class="btn sm" data-act="import">Вставить списком</button><button class="btn sm" data-act="copyDeck">Копировать</button></div></div>
  <div class="list">${cs.length ? cs.map(c => `<div class="it"><span class="cf k${c.conf || 0}" title="${RL[c.conf || 0]}">${c.conf || '·'}</span>${c.img ? `<img class="thumb ph" src="${esc(c.img)}" alt="">` : '<span class="ph"></span>'}<div><div class="t">${esc(c.term)}</div>${c.ex ? `<div class="sm mut">${esc(c.ex)}</div>` : ''}</div><div><div class="tr">${esc(c.tr)}</div><div class="d">${fmtDue(c)}</div></div><div class="row ed" style="gap:4px"><button class="star${c.star ? ' on' : ''}" data-act="star" data-id="${esc(c.id)}" aria-label="Избранное">${STAR}</button>${canSpeak ? `<button class="spk" data-act="say" data-id="${esc(c.id)}" aria-label="Произнести">${SPK}</button>` : ''}<button class="btn sm" data-act="edit" data-id="${esc(c.id)}">Изменить</button></div></div>`).join('') : `<p class="mut" style="padding:18px 0">${st.n ? 'Ничего не найдено.' : 'Набор пуст. Добавьте первое слово строкой выше или вставьте список.'}</p>`}</div>
  </div></section>`;
}
function addCard() { const t = $('#nt').value.trim(), r = $('#ntr').value.trim(); if (!t) { $('#nt').focus(); return; } put('card', newCard(view.id, { term: t, tr: r, img: pendImg })); pendImg = ''; touch(view.id); view.focus = true; render(); }
function editHTML(c, isNew) {
  return `<h3>${isNew ? 'Новая карточка' : 'Карточка'}</h3>
  <label class="f">Слово или фраза<input type="text" id="e-term" value="${esc(c.term)}" autocapitalize="off" autofocus></label>
  <label class="f">Перевод<input type="text" id="e-tr" value="${esc(c.tr)}"></label>
  <label class="f">Пример<input type="text" id="e-ex" value="${esc(c.ex)}"></label>
  <label class="f">Заметка: транскрипция, род, форма<input type="text" id="e-note" value="${esc(c.note)}"></label>
  <label class="f">Набор<select id="e-deck">${decks().map(d => `<option value="${esc(d.id)}" ${d.id === c.deck ? 'selected' : ''}>${esc(d.name)}</option>`).join('')}</select></label>
  <label class="chk"><input type="checkbox" id="e-star" ${c.star ? 'checked' : ''}>В избранном</label>
  <div class="row">${c.img ? `<img class="thumb" style="width:72px;height:72px" src="${esc(c.img)}" alt=""><button class="btn sm" data-act="rmImg">Убрать картинку</button>` : ''}<button class="btn sm" data-act="pickImg" data-for="edit">${c.img ? 'Заменить картинку' : 'Добавить картинку'}</button>${c.conf ? `<button class="btn sm" data-act="resetCard">Сделать новой</button>` : ''}</div>
  <div class="row sp"><button class="btn dang" data-act="delCard">Удалить</button><div class="row"><button class="btn" data-act="close">Отмена</button><button class="btn pri" data-act="saveCard">Сохранить</button></div></div>`;
}
function readEdit() { ['term', 'tr', 'ex', 'note', 'deck'].forEach(f => { const e = $('#e-' + f); if (e) edit[f] = e.value.trim(); }); const s = $('#e-star'); if (s) edit.star = s.checked; }

/* ---------- study: confidence-based repetition ---------- */
function pickRound(cs) {
  const t = now();
  const due = cs.filter(c => c.conf && c.due <= t).sort((a, b) => a.conf - b.conf || a.due - b.due);
  const fresh = cs.filter(c => !c.conf);
  const later = cs.filter(c => c.conf && c.due > t).sort((a, b) => a.conf - b.conf || a.due - b.due);
  return { ids: [...due, ...fresh, ...later].slice(0, 10).map(c => c.id), extra: !due.length && !fresh.length };
}
function startStudy(src) {
  const cs = srcCards(src); if (!cs.length) { toast('Здесь пока нет карточек'); return; }
  const r = pickRound(cs); if (src.t === 'deck') touch(src.id);
  go('study', { src, q: r.ids, total: r.ids.length, done: 0, flip: false, log: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }, m0: stats(cs).m, extra: r.extra && src.t !== 'ids', rev: null, spoke: null });
}
function vStudy() {
  const src = view.src, cs = srcCards(src);
  if (!view.q.length) {
    const st = stats(cs);
    return `<section class="band"><div class="study"><button class="link" ${backAct(src)}>← ${esc(srcName(src))}</button>
    <h2>Раунд пройден</h2><div><div class="big-res">${st.m}%</div><span class="mut">освоено${st.m !== view.m0 ? ` (было ${view.m0}%)` : ''}</span></div>
    ${barHTML(st, true)}<p class="mut">${[1, 2, 3, 4, 5].filter(k => view.log[k]).map(k => `«${RL[k]}»: ${view.log[k]}`).join(', ')}</p>
    <div class="row">${src.t !== 'ids' && cs.length ? `<button class="btn pri" data-act="nextRound">Следующий раунд</button>` : ''}<button class="btn" ${backAct(src)}>Готово</button></div></div></section>`;
  }
  const c = S.card[view.q[0]]; if (!c) { view.q.shift(); return vStudy(); }
  if (view.rev === null) { const d = dirOf(c); view.rev = d === 'rev' || (d === 'mix' && Math.random() < .5); }
  const front = view.rev ? c.tr : c.term, backT = view.rev ? c.term : c.tr, k = c.conf || 0, multi = src.t !== 'deck';
  post = () => { const f = $('#flash'); if (f) f.focus({ preventScroll: true }); if (setts().auto && view.spoke !== c.id + view.flip && (!view.rev || view.flip)) { view.spoke = c.id + view.flip; speak(c.term, langOf(c)); } };
  const say = canSpeak ? `<button class="spk" data-act="say" data-id="${esc(c.id)}" aria-label="Произнести">${SPK}</button>` : '';
  return `<section class="band"><div class="study"><div class="row sp"><button class="link" ${backAct(src)}>← ${esc(srcName(src))}</button><span class="sm mut">${view.extra ? 'Дополнительный раунд: срочных нет' : ''}</span></div>
  <div class="prog"><span>${view.done} / ${view.total}</span><div class="bar"><span style="width:${view.done / view.total * 100}%;background:var(--co)"></span></div><button class="star${c.star ? ' on' : ''}" data-act="star" data-id="${esc(c.id)}" aria-label="Избранное">${STAR}</button></div>
  <div class="flash" id="flash" tabindex="0" style="--k:var(--c${k})" data-act="flip"><span class="tab"></span>${multi ? `<span class="src">${esc((S.deck[c.deck] || {}).name || '')}</span>` : ''}
    ${c.img ? `<img src="${esc(c.img)}" alt="">` : ''}
    <div class="row" style="justify-content:center"><div class="w">${esc(front)}</div>${!view.rev ? say : ''}</div>
    ${view.flip ? `<hr><div class="back"><div class="row" style="justify-content:center"><div class="a">${esc(backT)}</div>${view.rev ? say : ''}</div>${c.note ? `<p class="note">${esc(c.note)}</p>` : ''}${c.ex ? `<p class="ex" style="margin-top:10px">${esc(c.ex)}</p>` : ''}</div>` : '<span class="hint">коснитесь или пробел, чтобы открыть ответ</span>'}
  </div>
  ${view.flip ? `<div><p class="sm mut" style="margin-bottom:8px">Насколько уверенно вы это знали? Клавиши 1–5</p><div class="rates">${[1, 2, 3, 4, 5].map(r => `<button style="--k:var(--c${r})" data-act="rate" data-r="${r}"><b>${r}</b><span>${RL[r]}</span></button>`).join('')}</div></div>` : `<button class="btn pri" style="min-height:58px" data-act="flip">Показать ответ</button>`}
  </div></section>`;
}
function rate(r) {
  const c = S.card[view.q[0]]; if (!c) return;
  put('card', rated(c, r)); logDay(r >= 3); view.log[r]++;
  const id = view.q.shift();
  if (r <= 2) view.q.splice(Math.min(r === 1 ? 2 : 4, view.q.length), 0, id); else view.done++;
  view.flip = false; view.rev = null; render();
}

/* ---------- learn: Quizlet-style adaptive rounds ---------- */
function startLearn(src) {
  const cs = srcCards(src); if (cs.length < 2) { toast('Нужно хотя бы 2 карточки'); return; }
  const order = cs.slice().sort((a, b) => (a.conf || 0) - (b.conf || 0) || a.created - b.created);
  const st = {}; order.forEach(c => st[c.id] = { s: 0, miss: 0 });
  if (src.t === 'deck') touch(src.id);
  const L = { src, ids: order.map(c => c.id), st, round: [], ri: 0, rn: 0, ans: null, q: null, stage: 'run' };
  view = { name: 'learn', ...L }; learnRound(); window.scrollTo(0, 0);
}
function learnRound() {
  const L = view, left = L.ids.filter(id => L.st[id].s < 2 && S.card[id]);
  if (!left.length) { L.stage = 'done'; learnFinish(); render(); return; }
  const prog = left.filter(id => L.st[id].s === 1), fresh = left.filter(id => L.st[id].s === 0);
  L.round = shuffle([...prog, ...fresh].slice(0, 7)); L.ri = 0; L.rn++; L.stage = 'run'; L.rdone = 0; L.rsize = L.round.length; learnQ(); render();
}
function learnQ() {
  const L = view, c = S.card[L.round[L.ri]]; const all = srcCards(L.src);
  const d = dirOf(c), rev = d === 'rev' || (d === 'mix' && Math.random() < .5);
  const side = x => rev ? x.term : x.tr, p = rev ? c.tr : c.term, a = rev ? c.term : c.tr;
  const others = [...new Set(shuffle(all.filter(o => o.id !== c.id).map(side)).filter(x => x && x !== a))];
  const type = L.st[c.id].s === 0 && others.length >= 3 ? 'mc' : 'write';
  L.q = { id: c.id, type, p, a, img: c.img || '', rev, opts: type === 'mc' ? shuffle([a, ...others.slice(0, 3)]) : null };
  L.ans = null; L.pick = null;
}
function learnAnswer(ok, given, typo) {
  const L = view, q = L.q, s = L.st[q.id];
  L.ans = { ok, typo, given };
  if (ok) { s.s++; } else { s.miss++; if (q.type === 'write') s.s = Math.min(s.s, 1); }
  logDay(ok); render();
}
function learnOverride() { const L = view, s = L.st[L.q.id]; s.miss = Math.max(0, s.miss - 1); s.s++; L.ans = { ok: true, over: true }; render(); }
function learnNext() {
  const L = view, s = L.st[L.q.id];
  if (!L.ans.ok) L.round.push(L.q.id); else L.rdone++;
  L.ri++;
  if (L.ri >= L.round.length) { L.stage = 'between'; render(); return; }
  learnQ(); render();
}
function learnFinish() {
  const L = view;
  L.ids.forEach(id => { const c = S.card[id], s = L.st[id]; if (!c) return; if (s.miss === 0 && (c.conf || 0) < 4) put('card', rated(c, 4)); else if (s.miss > 0 && (c.conf || 0) > 2) put('card', rated(c, 2)); else if (s.miss > 0 && !c.conf) put('card', rated(c, 2)); });
}
function vLearn() {
  const L = view, src = L.src, n = L.ids.length;
  const cnt = [0, 0, 0]; L.ids.forEach(id => cnt[L.st[id].s]++);
  const stages = `<div class="lstage"><div style="--k:var(--c0)"><b>${cnt[0]}</b>не изучено</div><div style="--k:var(--c3)"><b>${cnt[1]}</b>изучается</div><div style="--k:var(--c5)"><b>${cnt[2]}</b>освоено</div></div>`;
  const head = `<div class="row sp"><button class="link" ${backAct(src)}>← ${esc(srcName(src))}</button><span class="sm mut">Заучивание · раунд ${L.rn}</span></div>`;
  if (L.stage === 'done') {
    const hard = L.ids.filter(id => L.st[id].miss > 0);
    return `<section class="band"><div class="study">${head}<h2>Все ${cards(n)} освоены</h2>${stages}
    <p class="mut">Карточки без ошибок получили оценку «Почти» (4), с ошибками — «Смутно» (2): они вернутся в режиме «Карточки» раньше.</p>
    ${hard.length ? `<div><h3>Труднее всего</h3><div class="mist">${hard.sort((a, b) => L.st[b].miss - L.st[a].miss).slice(0, 10).map(id => { const c = S.card[id]; return c ? `<div><b>${esc(c.term)}</b><span>${esc(c.tr)} <span class="sm mut">· ошибок: ${L.st[id].miss}</span></span></div>` : ''; }).join('')}</div></div>` : ''}
    <div class="row"><button class="btn pri" data-act="learnAgain">Пройти ещё раз</button><button class="btn" ${backAct(src)}>Готово</button></div></div></section>`;
  }
  if (L.stage === 'between') {
    return `<section class="band"><div class="study">${head}<h2>Раунд ${L.rn} пройден</h2><div class="bar big"><span style="width:${cnt[2] / n * 100}%;background:var(--c5)"></span><span style="width:${cnt[1] / n * 100}%;background:var(--c3)"></span></div>${stages}
    <button class="btn pri" id="lnext" data-act="learnCont">Дальше</button></div></section>`;
  }
  const q = L.q, c = S.card[q.id];
  post = () => { const e = $('#ans'); if (e) e.focus(); else { const b = $('#tnext'); if (b) b.focus(); } };
  return `<section class="band"><div class="study">${head}
  <div class="prog"><span>${L.rdone} / ${L.rsize}</span><div class="bar"><span style="width:${L.rdone / L.rsize * 100}%;background:var(--co)"></span></div></div>
  ${qCard(q, c)}
  <div class="q">${qBody(q, L.ans, L.pick, 'lans')}${feedback(q, L.ans, 'lnext', 'Дальше', true)}</div>
  ${stages}</div></section>`;
}

/* ---------- shared question rendering ---------- */
function qCard(q, c) {
  const say = canSpeak && c ? `<button class="spk${q.type === 'listen' ? ' lg2' : ''}" data-act="say" data-id="${esc(c.id)}" aria-label="Произнести">${SPK}</button>` : '';
  if (q.type === 'listen') return `<div class="flash" style="min-height:200px;cursor:default;--k:var(--co)"><span class="tab"></span>${say}<p class="mut">Напишите, что услышали</p></div>`;
  return `<div class="flash" style="min-height:200px;cursor:default;--k:var(--co)"><span class="tab"></span>${q.img ? `<img src="${esc(q.img)}" alt="">` : ''}<div class="row" style="justify-content:center"><div class="w">${esc(q.p)}</div>${!q.rev ? say : ''}</div>${q.type === 'tf' ? `<div class="a mut">${esc(q.shown)}</div>` : ''}</div>`;
}
function qBody(q, ans, pick, act) {
  if (q.type === 'mc') return `<div class="opts">${q.opts.map((o, i) => { let cl = ''; if (ans) { if (o === q.a) cl = 'ok'; else if (i === pick) cl = 'no'; } return `<button class="opt ${cl}" data-act="${act}" data-i="${i}" ${ans ? 'disabled' : ''}><kbd>${i + 1}</kbd>${esc(o)}</button>`; }).join('')}</div>`;
  if (q.type === 'tf') return `<div class="opts">${[['1', 'Верно'], ['0', 'Неверно']].map(([v, l], i) => { let cl = ''; if (ans) { if ((v === '1') === q.truth) cl = 'ok'; else if (String(pick) === v) cl = 'no'; } return `<button class="opt ${cl}" data-act="${act}" data-i="${v}" ${ans ? 'disabled' : ''}><kbd>${i + 1}</kbd>${l}</button>`; }).join('')}</div>`;
  if (ans) return '';
  return `<form id="wf" class="row"><input type="text" id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${q.type === 'listen' ? 'Слово на изучаемом языке' : 'Ваш ответ'}" style="flex:1;min-width:200px"><button class="btn pri">Проверить</button><button type="button" class="btn" data-act="skip">Не знаю</button></form>`;
}
function feedback(q, ans, id, label, canOver) {
  if (!ans) return '';
  const right = (!ans.ok || ans.typo) ? `<b>${esc(q.a)}</b>` : '';
  const msg = ans.over ? 'Засчитано как верный ответ.' : ans.ok ? (ans.typo ? 'Верно, с опечаткой. Правильно: ' : 'Верно.') : 'Неверно. Правильно: ';
  const over = canOver && !ans.ok && ans.given && (q.type === 'write' || q.type === 'listen') ? `<button class="btn sm" data-act="override">Я ответил(а) верно</button>` : '';
  return `<div class="fb ${ans.ok ? 'ok' : 'no'}">${msg}${ans.over ? '' : right}${ans.given && !ans.ok ? `<br><span class="sm">ваш ответ: ${esc(ans.given)}</span>` : ''}</div><div class="row">${over}<button class="btn pri" id="tnext" data-act="${id}" style="flex:1">${label}</button></div>`;
}
const norm = s => String(s || '').toLowerCase().replace(/ё/g, 'е').replace(/[.,!?;:"«»…¿¡]/g, ' ').replace(/\s+/g, ' ').trim();
const strip = s => s.replace(/^(to|the|a|an|der|die|das|le|la|les|l'|el|los|las|il|lo|gli|un|une|una|ein|eine) /, '');
function variants(ans) { const s = String(ans || ''); const parts = s.split(/[;,/]|\s+или\s+|\s+or\s+/); const inner = (s.match(/\(([^)]*)\)/g) || []).map(x => x.slice(1, -1)); return [...parts, ...inner, s].map(x => norm(x.replace(/\([^)]*\)/g, ' '))).filter(Boolean).flatMap(v => [v, strip(v)]); }
function lev(a, b) { const m = a.length, n = b.length; if (Math.abs(m - n) > 1) return 2; let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
function grade(inp, ans) { const x = norm(inp), xs = strip(x); if (!x) return 0; const vs = variants(ans); if (vs.some(v => v === x || v === xs)) return 2; if (vs.some(v => v.length >= 5 && (lev(v, x) <= 1 || lev(v, xs) <= 1))) return 1; return 0; }

/* ---------- test ---------- */
function vTest() {
  const T = view, src = T.src, cs = srcCards(src);
  const head = `<div class="row sp"><button class="link" ${backAct(src)}>← ${esc(srcName(src))}</button>${T.stage === 'run' ? `<span class="sm mut">${{ mc: 'Выбор из четырёх', write: 'Напишите ответ', tf: 'Верно или неверно', listen: 'Диктант' }[T.qs[T.i].type]}</span>` : ''}</div>`;
  if (T.stage === 'setup') {
    const n = Math.min(T.n, cs.length);
    const types = [['mc', 'Выбор из четырёх'], ['write', 'Написать ответ'], ['tf', 'Верно или неверно']]; if (canSpeak) types.push(['listen', 'Диктант: услышать и написать']);
    return `<section class="band"><div class="study">${head}<h2>Тест</h2>
    <div class="panel"><div><p class="sm mut" style="margin-bottom:6px">Сколько вопросов</p><div class="seg">${[5, 10, 20, cs.length].filter((v, i, a) => v <= cs.length && a.indexOf(v) === i).map(v => `<button class="${n === v ? 'on' : ''}" data-act="tset" data-f="n" data-v="${v}">${v === cs.length ? 'Все (' + v + ')' : v}</button>`).join('')}</div></div>
    <div><p class="sm mut" style="margin-bottom:6px">Спрашивать</p><div class="seg">${[['fwd', 'перевод слова'], ['rev', 'слово по переводу'], ['mix', 'вперемешку']].map(([v, l]) => `<button class="${T.dir === v ? 'on' : ''}" data-act="tset" data-f="dir" data-v="${v}">${l}</button>`).join('')}</div></div>
    <div><p class="sm mut">Типы вопросов</p>${types.map(([v, l]) => `<label class="chk"><input type="checkbox" data-tt="${v}" ${T.types.includes(v) ? 'checked' : ''}>${l}</label>`).join('')}</div>
    <label class="chk"><input type="checkbox" id="tdown" ${T.down ? 'checked' : ''}>Ошибка возвращает карточку в «Не помню» (1)</label></div>
    <button class="btn pri" data-act="tgo">Начать</button></div></section>`;
  }
  if (T.stage === 'done') {
    const ok = T.res.filter(r => r.ok).length, bad = T.res.filter(r => !r.ok);
    return `<section class="band"><div class="study">${head}<h2>Результат</h2><div class="row" style="gap:24px;align-items:flex-end"><div class="big-res">${Math.round(ok / T.res.length * 100)}%</div><p class="mut">${ok} из ${T.res.length} верно</p></div>
    ${bad.length ? `<div><h3>Ошибки</h3><div class="mist">${bad.map(r => `<div><b>${esc(r.p)}</b><span>${esc(r.a)}${r.given ? `<br><span class="sm mut">ваш ответ: ${esc(r.given)}</span>` : ''}</span></div>`).join('')}</div></div>` : '<p>Без единой ошибки.</p>'}
    <div class="row">${bad.length ? `<button class="btn pri" data-act="studyBad">Учить ошибки</button>` : ''}<button class="btn" data-act="testAgain">Новый тест</button><button class="btn" ${backAct(src)}>Готово</button></div></div></section>`;
  }
  const q = T.qs[T.i], c = S.card[q.id];
  post = () => { const e = $('#ans'); if (e) e.focus(); else { const n = $('#tnext'); if (n) n.focus(); } if (q.type === 'listen' && !T.ans && T.spoke !== T.i && c) { T.spoke = T.i; speak(c.term, langOf(c)); } };
  return `<section class="band"><div class="study">${head}
  <div class="prog"><span>${T.i + 1} / ${T.qs.length}</span><div class="bar"><span style="width:${T.i / T.qs.length * 100}%;background:var(--co)"></span></div></div>
  ${qCard(q, c)}<div class="q">${qBody(q, T.ans, T.pick, 'tans')}${feedback(q, T.ans, 'tnext', T.i + 1 < T.qs.length ? 'Дальше' : 'Результат', true)}</div></div></section>`;
}
function buildTest() {
  const T = view, all = srcCards(T.src), cs = shuffle(all).slice(0, T.n);
  T.qs = cs.map(c => {
    const rev = T.dir === 'rev' || (T.dir === 'mix' && Math.random() < .5);
    const p = rev ? c.tr : c.term, a = rev ? c.term : c.tr, side = x => rev ? x.term : x.tr;
    const others = [...new Set(shuffle(all.filter(o => o.id !== c.id).map(side)).filter(x => x && x !== a))];
    let type = T.types[Math.floor(Math.random() * T.types.length)];
    if (type === 'mc' && others.length < 3) type = T.types.includes('write') ? 'write' : 'tf';
    if (type === 'tf' && !others.length) type = 'write';
    if (type === 'listen') return { id: c.id, type, p: c.term, a: c.term, rev: false };
    const q = { id: c.id, type, p, a, rev, img: c.img || '' };
    if (type === 'mc') q.opts = shuffle([a, ...others.slice(0, 3)]);
    if (type === 'tf') { q.truth = Math.random() < .5; q.shown = q.truth ? a : others[0]; }
    return q;
  });
  T.i = 0; T.res = []; T.ans = null; T.stage = 'run'; render();
}
function testAnswer(ok, given, typo) {
  const T = view, q = T.qs[T.i]; T.ans = { ok, typo, given }; T.res.push({ id: q.id, p: q.type === 'listen' ? 'Диктант: ' + q.a : q.p, a: q.a, ok, given, prev: S.card[q.id] ? { ...S.card[q.id] } : null });
  logDay(ok);
  if (!ok && T.down) { const c = S.card[q.id]; if (c) put('card', { ...c, conf: 1, streak: 0, due: now() }); }
  render();
}
function testOverride() { const T = view, r = T.res[T.res.length - 1]; r.ok = true; T.ans = { ok: true, over: true }; const c = S.card[r.id]; if (T.down && c && r.prev) put('card', r.prev); render(); }

/* ---------- match ---------- */
function startMatch(id) { const cs = shuffle(cardsOf(id).filter(c => c.term && c.tr)).slice(0, 6); const tiles = shuffle(cs.flatMap(c => [{ id: c.id, t: c.term, s: 'a' }, { id: c.id, t: c.tr, s: 'b' }])).map((x, i) => ({ ...x, i })); go('match', { id, tiles, sel: null, gone: [], start: now(), pen: 0, end: 0, err: -1 }); }
const sec = t => (t / 1000).toFixed(1).replace('.', ',');
function vMatch() {
  const d = S.deck[view.id]; if (!d) return vHome(); const M = view;
  if (M.end) { const t = M.end - M.start + M.pen; return `<section class="band"><div class="study"><button class="link" data-act="open" data-id="${esc(d.id)}">← ${esc(d.name)}</button><h2>Все пары собраны</h2><div class="big-res">${sec(t)} с</div><p class="mut">${M.rec ? 'Новый рекорд набора.' : d.best ? `Рекорд набора: ${sec(d.best)} с.` : ''}${M.pen ? ` Штраф за ошибки: ${sec(M.pen)} с.` : ''}</p><div class="row"><button class="btn pri" data-act="match" data-id="${esc(d.id)}">Ещё раз</button><button class="btn" data-act="open" data-id="${esc(d.id)}">К набору</button></div></div></section>`; }
  if (!timer) timer = setInterval(() => { const e = $('#mt'); if (e) e.textContent = sec(now() - M.start + M.pen) + ' с'; }, 100);
  return `<section class="band"><div class="wrap" style="max-width:880px;display:grid;gap:16px"><div class="row sp"><button class="link" data-act="open" data-id="${esc(d.id)}">← ${esc(d.name)}</button><span><b id="mt" style="font-size:22px">0,0 с</b>${d.best ? ` <span class="sm mut">рекорд ${sec(d.best)} с</span>` : ''}</span></div>
  <p class="mut">Соедините слово с переводом. Ошибка добавляет секунду.</p>
  <div class="mgrid">${M.tiles.map(x => `<button class="tile${M.sel === x.i ? ' sel' : ''}${M.gone.includes(x.i) ? ' gone' : ''}${M.err === x.i ? ' err' : ''}" data-act="mtile" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div></div></section>`;
}
function mtile(i) {
  const M = view, x = M.tiles[i]; M.err = -1;
  if (M.sel === null) { M.sel = i; render(); return; }
  if (M.sel === i) { M.sel = null; render(); return; }
  const y = M.tiles[M.sel];
  if (y.id === x.id && y.s !== x.s) {
    M.gone.push(i, M.sel); M.sel = null;
    if (M.gone.length === M.tiles.length) { M.end = now(); clearInterval(timer); timer = null; const t = M.end - M.start + M.pen, d = S.deck[M.id]; M.rec = !!d.best && t < d.best; if (!d.best || t < d.best) put('deck', { ...d, best: Math.round(t) }); }
  } else { M.pen += 1000; M.err = i; M.sel = null; }
  render();
}

/* ---------- stats ---------- */
function vStats() {
  const all = srcCards({ t: 'all' }), st = stats(all), days = [];
  for (let i = 29; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = ymd(d); days.push({ k, n: (S.day[k] || {}).n || 0, d }); }
  const max = Math.max(10, ...days.map(x => x.n)), total = days.reduce((s, x) => s + x.n, 0), active = days.filter(x => x.n).length;
  const okAll = Object.values(S.day).reduce((s, x) => s + (x.ok || 0), 0), nAll = Object.values(S.day).reduce((s, x) => s + (x.n || 0), 0);
  return `<section class="band"><div class="wrap" style="display:grid;gap:32px">
  <div><h2>За 30 дней: ${cards(total)}</h2><p class="mut" style="margin-top:6px">Занимались ${active} ${pl(active, 'день', 'дня', 'дней')} из 30, серия сейчас ${streakDays()} ${pl(streakDays(), 'день', 'дня', 'дней')}. Цель на день: ${setts().goal}.</p></div>
  <div><div class="days">${days.map(x => `<span class="${x.n ? (x.n >= setts().goal ? 't' : '') : 'z'}" style="height:${Math.max(2, x.n / max * 100)}%" title="${x.d.toLocaleDateString('ru-RU')}: ${x.n}"></span>`).join('')}</div>
    <div class="row sp sm mut" style="margin-top:6px"><span>${days[0].d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })}</span><span>зелёным — дни, когда цель выполнена</span><span>сегодня</span></div></div>
  <div class="kp"><div><b>${st.n}</b>карточек всего</div><div><b>${st.by[4] + st.by[5]}</b>знаете уверенно (4–5)</div><div><b>${st.m}%</b>освоено</div><div><b>${nAll ? Math.round(okAll / nAll * 100) : 0}%</b>верных ответов за всё время</div></div>
  <div><h3>По наборам</h3><div style="margin-top:10px">${decks().map(d => { const s = stats(cardsOf(d.id)); return `<div class="drow"><button class="link" style="text-align:left;padding:0" data-act="open" data-id="${esc(d.id)}">${esc(d.name)}</button>${barHTML(s)}<span class="n">${s.m}%</span></div>`; }).join('') || '<p class="mut">Наборов пока нет.</p>'}</div></div>
  </div></section>`;
}

/* ---------- settings, sync, backup ---------- */
function vSettings() {
  const s = setts();
  const acc = !SYNC_ON ? `<p class="mut">Синхронизация ещё не настроена: данные хранятся только на этом устройстве.</p>`
    : sess ? `<p>Вы вошли как <b>${esc(sess.user.email)}</b>. Карточки синхронизируются между устройствами, где вы вошли.</p><div class="row"><button class="btn" data-act="syncNow">Синхронизировать сейчас</button><button class="btn" data-act="signOut">Выйти</button></div>`
    : `<p class="mut">Войдите на iPad и на телефоне под одной почтой, и карточки будут одинаковыми. Без сети всё работает, изменения отправятся, когда сеть появится.</p>
      <form id="authf" class="panel" style="background:var(--card);border:1.5px solid var(--line)"><label class="f">Почта<input type="email" id="au-email" autocomplete="username" required></label><label class="f">Пароль, не короче 6 символов<input type="password" id="au-pass" autocomplete="current-password" minlength="6" required></label><div class="row"><button class="btn pri">Войти</button><button type="button" class="btn" data-act="signUp">Создать аккаунт</button></div><p class="sm" id="au-msg"></p></form>`;
  return `<section class="band"><div class="wrap two">
  <div style="display:grid;gap:28px">
    <div class="panel"><h3>Синхронизация</h3>${acc}</div>
    <div class="panel"><h3>Занятия</h3>
      <label class="f">Цель на день, карточек<input type="number" id="s-goal" min="5" max="500" step="5" value="${s.goal}" inputmode="numeric"></label>
      <label class="chk"><input type="checkbox" id="s-auto" ${s.auto ? 'checked' : ''} ${canSpeak ? '' : 'disabled'}>Произносить слово автоматически</label>
      <label class="f">Скорость озвучки<select id="s-rate">${[[0.7, 'медленно'], [0.9, 'спокойно'], [1, 'обычно']].map(([v, l]) => `<option value="${v}" ${s.rate == v ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
  </div>
  <div style="display:grid;gap:28px">
    <div class="panel"><h3>Перенести из Claude</h3><p class="sm mut">В «Лексиконе» в Claude откройте набор и нажмите «В приложение»: набор скопируется. Вставьте его сюда. Подходит и резервная копия из этого приложения.</p>
      <textarea id="imp" placeholder="Вставьте скопированный набор"></textarea><div class="row"><button class="btn pri" data-act="doImpJSON">Добавить</button><button class="btn" data-act="pickBackup">Из файла…</button></div></div>
    <div class="panel"><h3>Резервная копия</h3><p class="sm mut">Файл со всеми наборами, карточками и прогрессом. Сохраните его в «Файлы» или iCloud Drive.</p><div class="row"><button class="btn" data-act="backup">Сохранить копию</button></div></div>
    <p class="sm mut">Приложение работает без интернета. На iPad: Safari → «Поделиться» → «На экран „Домой“».</p>
  </div></div></section>`;
}
function exportData(onlyDeck) {
  const ds = onlyDeck ? [S.deck[onlyDeck]] : Object.values(S.deck);
  const ids = new Set(ds.map(d => d.id));
  const strip = o => { const { k, mod, ...r } = o; return r; };
  return { app: 'leksikon', v: 1, at: new Date().toISOString(), decks: ds.map(strip), cards: Object.values(S.card).filter(c => ids.has(c.deck)).map(strip), days: onlyDeck ? [] : Object.values(S.day).map(strip) };
}
function importData(txt) {
  let j; try { j = typeof txt === 'string' ? JSON.parse(txt.trim()) : txt; } catch (e) { throw new Error('Это не похоже на набор Лексикона'); }
  if (!j || j.app !== 'leksikon' || !Array.isArray(j.decks)) throw new Error('Это не похоже на набор Лексикона');
  let nd = 0, nc = 0;
  j.decks.forEach(d => { if (d && d.id) { const ex = S.deck[d.id]; put('deck', { ...(ex || {}), ...d, folder: d.folder ?? (ex && ex.folder) ?? '', dir: d.dir || 'fwd', created: d.created || now(), used: now() }); nd++; } });
  (j.cards || []).forEach(c => { if (c && c.id && c.deck && S.deck[c.deck]) { const ex = S.card[c.id]; const keepProgress = ex && (ex.reps || 0) > (c.reps || 0); put('card', keepProgress ? { ...c, conf: ex.conf, due: ex.due, reps: ex.reps, streak: ex.streak, star: ex.star } : { star: false, ...c }); nc++; } });
  (j.days || []).forEach(d => { if (d && d.id) { const ex = S.day[d.id]; if (!ex || (d.n || 0) > (ex.n || 0)) put('day', d); } });
  return [nd, nc];
}
async function backup() {
  const blob = new Blob([JSON.stringify(exportData())], { type: 'application/json' });
  const name = 'leksikon-' + today() + '.json';
  try { const f = new File([blob], name, { type: 'application/json' }); if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: name }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

/* ---------- demo ---------- */
function demo() {
  const d = newDeck('Путешествия (пример)', 'en', 'Английский');
  const W = [['itinerary', 'маршрут поездки', 'Our itinerary includes three days in Rome.', 4], ['layover', 'пересадка (стыковка)', 'We have a two-hour layover in Istanbul.', 2], ['to book', 'бронировать', 'I booked a room with a sea view.', 5], ['luggage', 'багаж', 'My luggage was lost at the airport.', 5], ['sightseeing', 'осмотр достопримечательностей', 'We spent the morning sightseeing.', 3], ['boarding pass', 'посадочный талон', 'Have your boarding pass ready.', 4], ['to check in', 'заселиться; зарегистрироваться на рейс', 'We can check in after 2 p.m.', 1], ['currency exchange', 'обмен валюты', 'Is there a currency exchange nearby?', 2], ['round trip', 'поездка туда и обратно', 'A round trip ticket is cheaper.', 0], ['souvenir', 'сувенир', 'I bought a souvenir for my mum.', 0], ['delayed', 'задержанный (о рейсе)', 'Our flight was delayed by an hour.', 3], ['to get lost', 'заблудиться', 'We got lost in the old town.', 0]];
  W.forEach(([t, r, e, k], i) => { const c = newCard(d.id, { term: t, tr: r, ex: e, created: now() + i, star: i === 1 || i === 6 }); if (k) { c.conf = k; c.reps = 1; c.due = k <= 2 ? now() - 1000 : now() + IV[k]; } put('card', c); });
  go('deck', { id: d.id });
}

/* ---------- actions ---------- */
const srcFrom = b => { const t = b.dataset.src; return t === 'deck' ? { t, id: b.dataset.id, star: !!b.dataset.star } : t === 'folder' ? { t, f: b.dataset.f } : t === 'star' ? { t: 'all', star: true } : { t: t || 'all' }; };
const deckSrc = b => ({ t: 'deck', id: b.dataset.id, star: !!b.dataset.star });
const A = {
  home: () => go('home'), stats: () => go('stats'), settings: () => go('settings'),
  open: b => go('deck', { id: b.dataset.id }),
  newDeck: () => modal(`<h3>Новый набор</h3><label class="f">Название<input type="text" id="nd-name" placeholder="Unit 5 · Travel" autofocus></label><label class="f">Язык слов<select id="nd-lang">${LANGS.map(([c, n]) => `<option value="${c}">${n}</option>`).join('')}</select></label><label class="f">Папка (необязательно)<input type="text" id="nd-folder" list="fl" placeholder="Например, Английский B2"></label><datalist id="fl">${folders().map(f => `<option value="${esc(f)}">`).join('')}</datalist><div class="row" style="justify-content:flex-end"><button class="btn" data-act="close">Отмена</button><button class="btn pri" data-act="mkDeck">Создать</button></div>`),
  mkDeck: () => { const d = newDeck($('#nd-name').value.trim(), $('#nd-lang').value, $('#nd-folder').value.trim()); modal(''); go('deck', { id: d.id, focus: true }); },
  demo, close: () => modal(''), ovClose: (b, e) => { if (e.target === b) modal(''); },
  undo: () => { if (undoFn) undoFn(); $('#toast').innerHTML = ''; },
  study: b => startStudy(srcFrom(b)),
  nextRound: () => startStudy(view.src),
  learn: b => startLearn(deckSrc(b)),
  learnCont: () => learnRound(),
  learnAgain: () => startLearn(view.src),
  lans: b => { const L = view, q = L.q; L.pick = +b.dataset.i; const ok = q.opts[L.pick] === q.a; learnAnswer(ok, ok ? '' : q.opts[L.pick]); },
  lnext: () => learnNext(),
  test: b => { const src = b.dataset.id ? { t: 'deck', id: b.dataset.id } : view.src; const d = S.deck[src.id] || {}; go('test', { src, stage: 'setup', n: 10, dir: d.dir || 'fwd', types: ['mc', 'write', 'tf'], down: true }); },
  testAgain: () => { const T = view; go('test', { src: T.src, stage: 'setup', n: T.n, dir: T.dir, types: T.types, down: T.down }); },
  tset: b => { view[b.dataset.f] = b.dataset.f === 'n' ? +b.dataset.v : b.dataset.v; render(); },
  tgo: () => { const t = $$('[data-tt]:checked').map(x => x.dataset.tt); view.types = t.length ? t : ['mc']; view.down = $('#tdown').checked; view.n = Math.min(view.n, srcCards(view.src).length); buildTest(); },
  tans: b => { const T = view, q = T.qs[T.i]; T.pick = q.type === 'mc' ? +b.dataset.i : b.dataset.i; if (q.type === 'mc') { const ok = q.opts[T.pick] === q.a; testAnswer(ok, ok ? '' : q.opts[T.pick]); } else testAnswer((b.dataset.i === '1') === q.truth, ''); },
  skip: () => view.name === 'learn' ? learnAnswer(false, '') : testAnswer(false, ''),
  override: () => view.name === 'learn' ? learnOverride() : testOverride(),
  tnext: () => { const T = view; T.i++; T.ans = null; T.pick = null; if (T.i >= T.qs.length) T.stage = 'done'; render(); },
  studyBad: () => startStudy({ t: 'ids', ids: view.res.filter(r => !r.ok).map(r => r.id) }),
  match: b => startMatch(b.dataset.id), mtile: b => mtile(+b.dataset.i),
  flip: () => { if (!view.flip) { view.flip = true; render(); } },
  rate: b => rate(+b.dataset.r),
  say: b => { const c = S.card[b.dataset.id]; if (c) speak(c.term, langOf(c)); },
  star: b => { const c = S.card[b.dataset.id]; if (c) { put('card', { ...c, star: !c.star }); render(); } },
  filt: b => { const k = +b.dataset.k; view.k = k < 0 || view.k === k ? null : k; render(); },
  addCard,
  pickImg: b => { fileTarget = b.dataset.for; if (fileTarget === 'edit') readEdit(); const f = $('#fileImg'); f.value = ''; f.click(); },
  rmImg: () => { readEdit(); edit.img = ''; modal(editHTML(edit, !S.card[edit.id])); },
  resetCard: () => { readEdit(); Object.assign(edit, { conf: 0, due: 0, reps: 0, streak: 0 }); modal(editHTML(edit, false)); toast('Карточка станет новой после сохранения'); },
  edit: b => { edit = { ...S.card[b.dataset.id] }; modal(editHTML(edit, false)); },
  saveCard: () => { readEdit(); if (!edit.term) { $('#e-term').focus(); return; } put('card', edit); modal(''); render(); },
  delCard: () => { const c = S.card[edit.id]; modal(''); if (!c) return; del('card', c.id); render(); toast('Карточка удалена', () => { put('card', c); render(); }); },
  deckSet: () => { const d = S.deck[view.id]; modal(`<h3>Настройки набора</h3><label class="f">Название<input type="text" id="ds-name" value="${esc(d.name)}"></label><label class="f">Папка<input type="text" id="ds-folder" list="fl" value="${esc(d.folder || '')}" placeholder="Без папки"></label><datalist id="fl">${folders().map(f => `<option value="${esc(f)}">`).join('')}</datalist><label class="f">Язык слов, для озвучки<select id="ds-lang">${LANGS.map(([c, n]) => `<option value="${c}" ${d.lang === c ? 'selected' : ''}>${n}</option>`).join('')}</select></label><label class="f">Лицевая сторона карточки<select id="ds-dir"><option value="fwd" ${d.dir === 'fwd' ? 'selected' : ''}>Слово, вспоминать перевод</option><option value="rev" ${d.dir === 'rev' ? 'selected' : ''}>Перевод, вспоминать слово</option><option value="mix" ${d.dir === 'mix' ? 'selected' : ''}>Вперемешку</option></select></label>
    <div class="row sp"><button class="btn dang" data-act="delDeck">Удалить набор</button><div class="row"><button class="btn" data-act="close">Отмена</button><button class="btn pri" data-act="saveDeck">Сохранить</button></div></div><button class="link" data-act="resetDeck" style="justify-self:start">Сбросить прогресс набора</button>`); },
  saveDeck: () => { const d = S.deck[view.id]; put('deck', { ...d, name: $('#ds-name').value.trim() || d.name, folder: $('#ds-folder').value.trim(), lang: $('#ds-lang').value, dir: $('#ds-dir').value }); modal(''); render(); },
  delDeck: b => { const n = cardsOf(view.id).length; if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = `Точно удалить вместе с ${n} ${pl(n, 'карточкой', 'карточками', 'карточками')}?`; return; }
    const d = S.deck[view.id], cs = cardsOf(view.id); cs.forEach(c => del('card', c.id)); del('deck', d.id); modal(''); go('home'); toast('Набор удалён', () => { put('deck', d); cs.forEach(c => put('card', c)); render(); }); },
  resetDeck: b => { if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Нажмите ещё раз: все карточки станут новыми'; return; } cardsOf(view.id).forEach(c => put('card', { ...c, conf: 0, due: 0, reps: 0, streak: 0 })); modal(''); render(); },
  import: () => modal(`<h3>Вставить списком</h3><p class="sm mut">Одна карточка в строке: слово и перевод через табуляцию, « - », « — » или точку с запятой. Так же экспортирует Quizlet.</p><textarea id="im" autofocus placeholder="layover - пересадка&#10;luggage — багаж"></textarea><div class="row" style="justify-content:flex-end"><button class="btn" data-act="close">Отмена</button><button class="btn pri" data-act="doImport">Добавить</button></div>`),
  doImport: () => { const txt = $('#im').value; if (txt.trim().startsWith('{')) { try { const [, nc] = importData(txt); modal(''); render(); toast('Добавлено: ' + cards(nc)); } catch (e) { toast(e.message); } return; }
    let n = 0; txt.split(/\n/).map(s => s.trim()).filter(Boolean).forEach((l, i) => { const m = l.split(/\t| - | – | — |;/); const t = (m.shift() || '').trim(), r = m.join(', ').trim(); if (t) { put('card', newCard(view.id, { term: t, tr: r, created: now() + i })); n++; } }); modal(''); render(); toast('Добавлено: ' + cards(n)); },
  copyDeck: async () => { const txt = cardsOf(view.id).map(c => c.term + '\t' + c.tr).join('\n'); try { await navigator.clipboard.writeText(txt); toast('Скопировано: слово и перевод через табуляцию'); } catch (e) { modal(`<h3>Скопируйте вручную</h3><textarea readonly>${esc(txt)}</textarea><div class="row" style="justify-content:flex-end"><button class="btn" data-act="close">Готово</button></div>`); } },
  doImpJSON: () => { try { const [nd, nc] = importData($('#imp').value); $('#imp').value = ''; toast(`Добавлено наборов: ${nd}, карточек: ${nc}`); go('home'); } catch (e) { toast(e.message); } },
  pickBackup: () => { const f = $('#fileJSON'); f.value = ''; f.click(); },
  backup: () => backup(),
  syncNow: () => sync(),
  signOut: async () => { await signOut(); render(); toast('Вы вышли. Карточки остались на этом устройстве'); },
  signUp: () => auth(true),
};
async function auth(up) {
  const em = $('#au-email').value.trim(), pw = $('#au-pass').value, msg = $('#au-msg');
  if (!em || pw.length < 6) { msg.textContent = 'Укажите почту и пароль не короче 6 символов'; return; }
  msg.textContent = up ? 'Создаю аккаунт…' : 'Вхожу…';
  try { const r = await signIn(em, pw, up); if (r === 'confirm') { msg.textContent = 'Аккаунт создан. Подтвердите почту по ссылке из письма, затем войдите здесь.'; return; } toast('Готово, синхронизирую карточки'); render(); }
  catch (e) { msg.textContent = /invalid login/i.test(e.message) ? 'Неверная почта или пароль' : /already registered/i.test(e.message) ? 'Такой аккаунт уже есть, нажмите «Войти»' : /not confirmed/i.test(e.message) ? 'Сначала подтвердите почту по ссылке из письма' : !navigator.onLine ? 'Нет сети' : e.message; }
}

/* ---------- events ---------- */
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; const f = A[b.dataset.act]; if (f) { if (b.dataset.act !== 'ovClose') e.stopPropagation(); f(b, e); } });
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'authf') { auth(false); return; }
  if (e.target.id === 'wf') {
    const v = $('#ans').value; if (!v.trim()) return;
    if (view.name === 'learn') { const g = grade(v, view.q.a); learnAnswer(g > 0, g ? '' : v, g === 1); }
    else { const q = view.qs[view.i], g = grade(v, q.a); testAnswer(g > 0, g ? '' : v, g === 1); }
  }
});
document.addEventListener('input', e => { const t = e.target; if (t.id === 'q') { view.q = t.value; const p = t.selectionStart; render(); const n = $('#q'); n.focus(); n.setSelectionRange(p, p); } });
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.id === 'starOnly') { view.starOnly = t.checked; render(); }
  if (t.id === 's-goal') { const v = Math.max(5, Math.min(500, +t.value || 20)); saveSet({ goal: v }); }
  if (t.id === 's-auto') saveSet({ auto: t.checked });
  if (t.id === 's-rate') saveSet({ rate: +t.value });
  if (t.id === 'fileImg' && t.files[0]) {
    try { const u = await toDataURL(t.files[0]); if (fileTarget === 'edit') { edit.img = u; modal(editHTML(edit, !S.card[edit.id])); } else { const a = $('#nt') ? $('#nt').value : '', b = $('#ntr') ? $('#ntr').value : ''; pendImg = u; render(); $('#nt').value = a; $('#ntr').value = b; } }
    catch (x) { toast('Эта картинка не открылась, попробуйте JPG или PNG'); }
  }
  if (t.id === 'fileJSON' && t.files[0]) { try { const [nd, nc] = importData(await t.files[0].text()); toast(`Восстановлено наборов: ${nd}, карточек: ${nc}`); go('home'); } catch (x) { toast(x.message); } }
});
document.addEventListener('keydown', e => {
  const tg = e.target, typing = /INPUT|TEXTAREA|SELECT/.test(tg.tagName);
  if (e.key === 'Escape' && $('#modal').innerHTML) { modal(''); return; }
  if (typing) {
    if (e.key === 'Enter' && (tg.id === 'nt' || tg.id === 'ntr')) { e.preventDefault(); if (tg.id === 'nt' && !$('#ntr').value) $('#ntr').focus(); else addCard(); }
    if (e.key === 'Enter' && tg.id === 'nd-name') A.mkDeck();
    if (e.key === 'Enter' && tg.id && tg.id.startsWith('e-') && tg.tagName === 'INPUT') { e.preventDefault(); A.saveCard(); }
    return;
  }
  if ($('#modal').innerHTML) return;
  if (e.key === 'Enter' && tg.classList.contains('deck')) { go('deck', { id: tg.dataset.id }); return; }
  if (view.name === 'study' && view.q && view.q.length) { if (!view.flip && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); view.flip = true; render(); } else if (view.flip && /^[1-5]$/.test(e.key)) rate(+e.key); }
  const ans = view.name === 'learn' ? view.ans : view.name === 'test' && view.stage === 'run' ? view.ans : 1;
  if (!ans && /^[1-4]$/.test(e.key)) { const b = $$('.opt')[+e.key - 1]; if (b) b.click(); }
});
window.addEventListener('online', () => sync());
window.addEventListener('offline', () => { if (sess) setSync('off'); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') sync(); });
setInterval(() => { if (document.visibilityState === 'visible' && sess) sync(); }, 60e3);

/* ---------- boot ---------- */
(async () => {
  try {
    idb = await openIDB();
    for (const [key, v] of await itemsAll()) {
      if (!v || !v.k || !S[v.k]) continue;
      if (v.dirty) dirty.add(key);
      if (v.del) tombs[key] = v; else S[v.k][v.id] = v;
    }
    sess = await kvGet('sess');
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  } catch (e) { console.warn(e); toast('Память устройства недоступна: изменения не сохранятся'); }
  setSync(sess ? 'busy' : 'local');
  render();
  if (sess) sync();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
})();
