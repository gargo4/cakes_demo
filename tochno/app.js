/* Точно Вкусно — демо витрины десертов. Заказ уходит в WhatsApp готовым текстом. */
const WA = '79389096222';
const CATS = [
  { id: 'all', name: 'Все', icon: '✦' },
  { id: 'des', name: 'В шоколаде', icon: '🍫' },
  { id: 'cup', name: 'В стаканчиках', icon: '🥛' },
  { id: 'bento', name: 'Бенто', icon: '🎁' },
  { id: 'cake', name: 'Торты', icon: '🎂' },
  { id: 'mini', name: 'Капкейки и макаронс', icon: '🧁' }
];
const ITEMS = [
  { id: 'banan', cat: 'des', name: 'Банан в шоколаде', price: 150, img: 'banan.jpg', badge: 'Хит', desc: 'Банан на палочке в молочном шоколаде с шоколадной паутинкой.' },
  { id: 'klub', cat: 'des', name: 'Клубника в молочном шоколаде', price: 150, img: 'klubnika.jpg', badge: 'Хит', desc: 'Свежая клубника в бельгийском молочном шоколаде, поштучно.' },
  { id: 'tri', cat: 'cup', name: 'Три шоколада', price: 300, img: 'tri.jpg', badge: 'Новинка', olive: 1, desc: 'Нежный мусс из тёмного, молочного и белого шоколада в стаканчике.' },
  { id: 'b1', cat: 'bento', name: 'Бенто «С днём рождения»', price: 1700, img: 'bento-dr.jpg', desc: 'Мини-торт на 2–4 порции с надписью по желанию.' },
  { id: 'b2', cat: 'bento', name: 'Бенто «Маме»', price: 1800, img: 'bento-mame.jpg', desc: 'Бенто с клубникой и нежным кремом, в коробочке.' },
  { id: 't1', cat: 'cake', name: 'Торт «Клубничный фрезье»', price: 3400, img: 'klubnichnyj.jpg', unit: 'от', desc: 'Ванильный бисквит, крем-муслин и свежая клубника. 1,5 кг.' },
  { id: 't2', cat: 'cake', name: 'Торт «Фисташковый»', price: 3600, img: 'fistashkovyj.jpg', unit: 'от', desc: 'Фисташковый бисквит и малиновый конфи. 1,5 кг.' },
  { id: 't3', cat: 'cake', name: 'Торт «Шоколад и ягоды»', price: 3200, img: 'shokolad-yagody.jpg', unit: 'от', desc: 'Шоколадный бисквит, ганаш и лесные ягоды. 1,5 кг.' },
  { id: 't4', cat: 'cake', name: 'Торт «Ванильный с ягодами»', price: 4500, img: 'dvuhyarusnyj.jpg', unit: 'от', desc: 'Двухъярусный торт на праздник, украшение ягодами.' },
  { id: 't5', cat: 'cake', name: 'Торт «Клубника в шоколаде»', price: 3000, img: 'shokolad-klubnika.jpg', unit: 'от', desc: 'Шоколадный торт с клубникой в шоколаде сверху.' },
  { id: 'c1', cat: 'mini', name: 'Капкейки ягодные, 6 шт', price: 1650, img: 'kapkejki.jpg', desc: 'Шапочка из сливочного крема и свежие ягоды.' },
  { id: 'm1', cat: 'mini', name: 'Макаронс, 6 шт', price: 1200, img: 'makaronc.jpg', desc: 'Ассорти вкусов в подарочной коробке.' }
];
const SLIDES = [
  { id: 'klub', label: 'Хит недели', title: 'Клубника в шоколаде', text: 'Свежая клубника и молочный шоколад, поштучно.', burst: '150 ₽' },
  { id: 'tri', label: 'Новинка', title: 'Три шоколада', text: 'Мусс в три слоя в фирменном стаканчике.', burst: 'NEW' },
  { id: 'banan', label: 'Любимое детьми', title: 'Банан в шоколаде', text: 'На палочке, удобно взять с собой.', burst: '150 ₽' }
];
const OCC = [['🎂', 'День рождения'], ['💍', 'Свадьба'], ['🧸', 'Детский'], ['🤍', 'Просто так']];
const FILLS = [['Шоколадная', '#5a3322'], ['Клубника-сливки', '#e7889a'], ['Фисташка-малина', '#9bb06a'], ['Красный бархат', '#a3273a'], ['Медовая', '#d9a54a']];
const KG = 2200;

const $ = (id) => document.getElementById(id);
const rub = (n) => n.toLocaleString('ru-RU') + ' ₽';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const byId = Object.fromEntries(ITEMS.map((i) => [i.id, i]));
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('tv_' + k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('tv_' + k, JSON.stringify(v)); } catch (e) {} } };

let cat = 'all', q = '', favOnly = false;
const cart = store.get('cart', {});
const fav = new Set(store.get('fav', []));
const waLink = (t) => 'https://wa.me/' + WA + (t ? '?text=' + encodeURIComponent(t) : '');
$('topWa').href = waLink('Здравствуйте! Хочу узнать про десерты.');
$('cWa').href = waLink('Здравствуйте!');

/* hero */
$('slides').innerHTML = SLIDES.map((s) => {
  const it = byId[s.id];
  return `<div class="slide"><div class="ph"><img src="img/${it.img}" alt=""></div><div class="burst">${s.burst}</div>
  <div class="tx"><span class="label">✦ ${s.label}</span><h1>${s.title}</h1><p>${s.text}</p>
  <button class="cta" data-add="${it.id}">Заказать за ${rub(it.price)} →</button></div></div>`;
}).join('');
$('dots').innerHTML = SLIDES.map((_, i) => `<button aria-label="Слайд ${i + 1}" data-i="${i}"></button>`).join('');
let si = 0, timer;
function go(i) {
  si = (i + SLIDES.length) % SLIDES.length;
  $('slides').style.transform = `translateX(-${si * 100}%)`;
  [...$('dots').children].forEach((d, k) => d.classList.toggle('on', k === si));
  clearInterval(timer); timer = setInterval(() => go(si + 1), 5000);
}
$('dots').onclick = (e) => { if (e.target.dataset.i) go(+e.target.dataset.i); };
let tx0 = null;
$('hero').addEventListener('touchstart', (e) => { tx0 = e.touches[0].clientX; }, { passive: true });
$('hero').addEventListener('touchend', (e) => { if (tx0 === null) return; const d = e.changedTouches[0].clientX - tx0; if (Math.abs(d) > 40) go(si + (d < 0 ? 1 : -1)); tx0 = null; });
go(0);

/* chips + grid */
const count = (c) => c === 'all' ? ITEMS.length : ITEMS.filter((i) => i.cat === c).length;
function chips() {
  $('chips').innerHTML = CATS.map((c) => `<button class="chip${c.id === cat && !favOnly ? ' on' : ''}" data-c="${c.id}"><span>${c.icon}</span>${c.name} <small>${count(c.id)}</small></button>`).join('');
}
function ctl(it) {
  const n = cart[it.id] || 0;
  return n ? `<div class="qty"><button data-dec="${it.id}" aria-label="Меньше">−</button><b>${n}</b><button data-add="${it.id}" aria-label="Больше">+</button></div>`
    : `<button class="add" data-add="${it.id}" aria-label="В корзину">+</button>`;
}
function card(it) {
  return `<article class="card"><div class="pic" data-open="${it.id}"><img src="img/${it.img}" alt="${esc(it.name)}" loading="lazy" onload="this.classList.add('ok')">
  ${it.badge ? `<span class="badge${it.olive ? ' olive' : ''}">${it.badge}</span>` : ''}
  <button class="heart${fav.has(it.id) ? ' on' : ''}" data-fav="${it.id}" aria-label="В избранное"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button></div>
  <div class="body"><h3>${esc(it.name)}</h3><p>${esc(it.desc)}</p>
  <div class="row"><span class="price">${it.unit ? '<small>от </small>' : ''}${rub(it.price)}</span><span data-ctl="${it.id}">${ctl(it)}</span></div></div></article>`;
}
function render(anim) {
  const t = q.trim().toLowerCase();
  let list = ITEMS.filter((i) => (favOnly ? fav.has(i.id) : cat === 'all' || i.cat === cat) && (!t || i.name.toLowerCase().includes(t)));
  const g = $('grid');
  g.innerHTML = list.length ? list.map(card).join('') : `<p class="none">${favOnly ? 'Нажмите ♡ на десерте, и он появится здесь.' : 'Ничего не нашлось.'}</p>`;
  $('secTitle').lastChild.textContent = favOnly ? 'Избранное' : t ? 'Поиск' : (cat === 'all' ? 'Все десерты' : CATS.find((c) => c.id === cat).name);
  if (anim) { g.classList.remove('swap'); void g.offsetWidth; g.classList.add('swap'); }
  g.querySelectorAll('img').forEach((im) => { if (im.complete) im.classList.add('ok'); });
}
$('chips').onclick = (e) => { const b = e.target.closest('[data-c]'); if (!b) return; cat = b.dataset.c; favOnly = false; chips(); render(1); };
$('q').oninput = (e) => { q = e.target.value; render(0); };

/* cart */
function save() { store.set('cart', cart); }
function setQty(id, n) {
  if (n > 0) cart[id] = n; else delete cart[id];
  save(); update();
  document.querySelectorAll(`[data-ctl="${id}"]`).forEach((el) => { el.innerHTML = ctl(byId[id]); });
}
function totals() { let n = 0, s = 0; for (const id in cart) { n += cart[id]; s += cart[id] * byId[id].price; } return { n, s }; }
function update() {
  const { n, s } = totals();
  $('bar').hidden = !n; $('barN').textContent = n + ' шт.'; $('barSum').textContent = rub(s);
  const b = $('tabN'); b.hidden = !n; if (b.textContent != n) { b.textContent = n; b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
  $('total').textContent = rub(s);
  if (!$('cart').hidden) cartList();
}
function cartList() {
  const ids = Object.keys(cart);
  $('cartEmpty').hidden = !!ids.length; $('cartForm').hidden = !ids.length;
  $('cartList').innerHTML = ids.map((id) => { const it = byId[id]; return `<li><img src="img/${it.img}" alt=""><div class="ci"><b>${esc(it.name)}</b><span>${rub(it.price)} × ${cart[id]}</span></div><span data-ctl="${id}">${ctl(it)}</span></li>`; }).join('');
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-add]'); if (a) { setQty(a.dataset.add, (cart[a.dataset.add] || 0) + 1); return; }
  const d = e.target.closest('[data-dec]'); if (d) { setQty(d.dataset.dec, (cart[d.dataset.dec] || 0) - 1); return; }
  const f = e.target.closest('[data-fav]'); if (f) { const id = f.dataset.fav; fav.has(id) ? fav.delete(id) : fav.add(id); store.set('fav', [...fav]); f.classList.toggle('on'); if (favOnly) render(0); return; }
  const o = e.target.closest('[data-open]'); if (o) { openPv(o.dataset.open); return; }
  if (e.target.closest('[data-close]')) { closeSheet(e.target.closest('.sheet')); }
});

/* sheets */
function openSheet(el) { el.hidden = false; requestAnimationFrame(() => el.classList.add('open')); }
function closeSheet(el) { el.classList.remove('open'); setTimeout(() => { el.hidden = true; }, 380); }
function openPv(id) {
  const it = byId[id];
  $('pvIn').innerHTML = `<button class="x" data-close aria-label="Закрыть">×</button><img class="big" src="img/${it.img}" alt="${esc(it.name)}">
  <div class="pv-b"><h2>${esc(it.name)}</h2><p>${esc(it.desc)}</p><div class="row"><span class="price" style="font-size:22px">${it.unit ? '<small>от </small>' : ''}${rub(it.price)}</span><span data-ctl="${id}">${ctl(it)}</span></div></div>`;
  openSheet($('pv'));
}
$('barGo').onclick = () => { cartList(); openSheet($('cart')); };
let get = 'pickup';
$('get').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; get = b.dataset.v; [...$('get').children].forEach((x) => x.classList.toggle('on', x === b)); $('addrF').hidden = get !== 'delivery'; };
$('send').onclick = () => {
  const lines = Object.keys(cart).map((id, i) => `${i + 1}. ${byId[id].name} × ${cart[id]} = ${rub(byId[id].price * cart[id])}`);
  const name = $('name').value.trim(), note = $('note').value.trim();
  const t = ['Здравствуйте! Хочу сделать заказ.', name ? 'Меня зовут: ' + name : null, get === 'pickup' ? 'Заберу сам(а)' : 'Нужна доставка: ' + ($('addr').value.trim() || 'адрес уточню'), '', 'Заказ:', ...lines, '', 'Итого: ' + rub(totals().s), note ? 'Пожелания: ' + note : null, '', 'Спасибо!'].filter((x) => x !== null).join('\n');
  window.open(waLink(t), '_blank');
};

/* builder */
let occ = OCC[0][1], fill = FILLS[0][0], w = 2;
$('occ').innerHTML = OCC.map(([i, n], k) => `<button type="button" class="opt${k ? '' : ' on'}" data-o="${n}"><span>${i}</span>${n}</button>`).join('');
$('fills').innerHTML = FILLS.map(([n, c], k) => `<button type="button" class="fill${k ? '' : ' on'}" data-f="${n}"><i style="background:${c}"></i>${n}</button>`).join('');
const pick = (box, sel, el) => [...box.children].forEach((x) => x.classList.toggle('on', x === el));
$('occ').onclick = (e) => { const b = e.target.closest('[data-o]'); if (!b) return; occ = b.dataset.o; pick($('occ'), 0, b); steps(); };
$('fills').onclick = (e) => { const b = e.target.closest('[data-f]'); if (!b) return; fill = b.dataset.f; pick($('fills'), 0, b); steps(); };
function setW(v) { w = Math.min(6, Math.max(1, v)); $('wr').value = w; $('wv').textContent = String(w).replace('.', ','); const g = Math.round(w * 4); $('wp').textContent = `≈ ${g}–${g + 2} гостей`; $('est').textContent = 'от ' + rub(Math.round(w * KG / 100) * 100); steps(); }
document.querySelectorAll('[data-w]').forEach((b) => { b.onclick = () => setW(w + 0.5 * +b.dataset.w); });
$('wr').oninput = (e) => setW(+e.target.value);
$('txt').oninput = steps; $('date').onchange = steps;
const d0 = new Date(Date.now() + 2 * 864e5); $('date').min = d0.toISOString().slice(0, 10);
function steps() { const done = [1, 1, 1, $('txt').value.trim() || $('date').value ? 1 : 0]; [...$('steps').children].forEach((s, i) => s.classList.toggle('on', !!done[i])); }
$('bSend').onclick = () => {
  const dt = $('date').value ? new Date($('date').value).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }) : 'уточню';
  const t = ['Здравствуйте! Хочу заказать торт.', 'Повод: ' + occ, 'Вес: ' + String(w).replace('.', ',') + ' кг', 'Начинка: ' + fill, 'Надпись: ' + ($('txt').value.trim() || 'без надписи'), 'Дата: ' + dt, 'Ориентир по цене: ' + $('est').textContent, '', 'Подскажите, пожалуйста, точную стоимость. Спасибо!'].join('\n');
  window.open(waLink(t), '_blank');
};
setW(2);

/* tabbar */
$('tabbar').onclick = (e) => {
  const a = e.target.closest('a'); if (!a) return;
  const t = a.dataset.t;
  if (t === 'cart') { e.preventDefault(); cartList(); openSheet($('cart')); return; }
  if (t === 'fav') { e.preventDefault(); favOnly = true; chips(); render(1); $('secTitle').scrollIntoView({ behavior: 'smooth' }); }
  if (t === 'top') { favOnly = false; chips(); render(1); }
  [...$('tabbar').children].forEach((x) => x.classList.toggle('on', x === a));
};

chips(); render(0); update();
