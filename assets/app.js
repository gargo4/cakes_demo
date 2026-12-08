/* Пудра: демо приложения для заявок на торты.
   Заявка уходит в WhatsApp готовым текстом. */

// Номер, на который уходят заявки (демо, формат 79XXXXXXXXX)
const WHATSAPP = '79380012625';

const FILLINGS = ['Ванильно-ягодная', 'Шоколадная', 'Красный бархат', 'Фисташка-малина', 'Медовая'];

const CATS = ['Все', 'Бенто-торты', 'Торты', 'Капкейки', 'Пирожные'];

const BENTO = [{ label: 'Бенто, 2-4 порции', k: 1 }];
const BIG = [{ label: '1,5 кг', k: 1 }, { label: '2 кг', k: 1.33 }, { label: '3 кг', k: 2 }];

const photo = (f, alt) => `<img src="assets/img/${f}" alt="${alt}" loading="lazy">`;

const ITEMS = [
  { id: 'b1', cat: 'Бенто-торты', name: 'Бенто «С днём рождения»', price: 1700, tint: '#fdebe4', sizes: BENTO,
    art: photo('bento-dr.jpg', 'Бенто-торт «С днём рождения»') },
  { id: 'b2', cat: 'Бенто-торты', name: 'Бенто «Маме»', price: 1800, tint: '#fdebe4', sizes: BENTO,
    art: photo('bento-mame.jpg', 'Бенто-торт «Маме» с клубникой') },
  { id: 't1', cat: 'Торты', name: 'Торт «Клубничный фрезье»', price: 3400, tint: '#fbe6df', sizes: BIG,
    art: photo('klubnichnyj.jpg', 'Торт с клубникой и кремом') },
  { id: 't2', cat: 'Торты', name: 'Торт «Фисташковый»', price: 3600, tint: '#e6efdc', sizes: BIG,
    art: photo('fistashkovyj.jpg', 'Фисташковый торт с клубникой') },
  { id: 't3', cat: 'Торты', name: 'Торт «Шоколад и ягоды»', price: 3200, tint: '#f1e3d8', sizes: BIG,
    art: photo('shokolad-yagody.jpg', 'Шоколадный торт с ягодами') },
  { id: 't4', cat: 'Торты', name: 'Торт «Ванильный с ягодами»', price: 4500, tint: '#e8eefb', sizes: BIG,
    art: photo('dvuhyarusnyj.jpg', 'Двухъярусный торт с ягодами') },
  { id: 't5', cat: 'Торты', name: 'Торт «Клубника в шоколаде»', price: 3000, tint: '#f6e8dc', sizes: BIG,
    art: photo('shokolad-klubnika.jpg', 'Торт с клубникой и шоколадной стружкой') },
  { id: 'c1', cat: 'Капкейки', name: 'Капкейки ягодные, 6 шт', price: 1650, tint: '#f4e9f3',
    sizes: [{ label: '6 шт', k: 1 }, { label: '9 шт', k: 1.45 }], art: photo('kapkejki.jpg', 'Капкейки с клубникой и черникой') },
  { id: 'p1', cat: 'Пирожные', name: 'Макаронс, 6 шт', price: 1200, tint: '#f3ecfa',
    sizes: [{ label: '6 шт', k: 1 }, { label: '12 шт', k: 1.9 }], art: photo('makaronc.jpg', 'Макаронс в коробках') },
];

/* ---------- Экран ---------- */

const $ = (s) => document.querySelector(s);
const money = (n) => Math.round(n).toLocaleString('ru-RU').replace(/ /g, ' ') + ' ₽';

$('#heroArt').innerHTML = photo('bento-mame.jpg', 'Бенто-торт с клубникой');

let cat = 'Все';

function renderChips() {
  $('#chips').innerHTML = CATS.map((c) => `<button class="chip${c === cat ? ' on' : ''}" data-c="${c}">${c}</button>`).join('');
}

function renderGrid() {
  const list = ITEMS.filter((i) => cat === 'Все' || i.cat === cat);
  $('#grid').innerHTML = list.map((i, n) => `
    <article class="card" style="animation-delay:${n * 50}ms">
      <div class="card-art" style="--tint:${i.tint}">${i.art}</div>
      <div class="card-body">
        <h3>${i.name}</h3>
        <p class="price">${i.cat === 'Торты' ? 'от ' : ''}${money(i.price)}</p>
        <button class="btn btn-main" data-id="${i.id}">Заказать</button>
      </div>
    </article>`).join('');
}

$('#chips').addEventListener('click', (e) => {
  const b = e.target.closest('.chip');
  if (!b) return;
  cat = b.dataset.c;
  renderChips();
  renderGrid();
});

/* ---------- Окно заказа ---------- */

const state = { item: null, fill: FILLINGS[0], size: null, mode: 'Самовывоз' };

const seg = (el, opts, cur, onPick) => {
  el.innerHTML = opts.map((o) => `<button type="button" class="${o === cur ? 'on' : ''}">${o}</button>`).join('');
  el.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    onPick(b.textContent);
    [...el.children].forEach((x) => x.classList.toggle('on', x === b));
  };
};

function recalc() {
  const s = state.item.sizes.find((z) => z.label === state.size);
  $('#sum').textContent = (state.item.cat === 'Торты' ? 'от ' : '') + money(state.item.price * s.k);
}

function openSheet(id) {
  const item = ITEMS.find((i) => i.id === id);
  state.item = item;
  state.size = item.sizes[0].label;
  state.fill = FILLINGS[0];
  state.mode = 'Самовывоз';

  $('#sheetArt').innerHTML = item.art;
  $('#sheetTitle').textContent = item.name;
  $('#sheetPrice').textContent = (item.cat === 'Торты' ? 'от ' : '') + money(item.price);
  seg($('#fill'), FILLINGS, state.fill, (v) => (state.fill = v));
  seg($('#size'), item.sizes.map((z) => z.label), state.size, (v) => { state.size = v; recalc(); });
  seg($('#mode'), ['Самовывоз', 'Доставка'], state.mode, (v) => {
    state.mode = v;
    $('#addrWrap').hidden = v !== 'Доставка';
    $('#addr').required = v === 'Доставка';
  });
  $('#addrWrap').hidden = true;
  $('#addr').required = false;

  const d = new Date();
  d.setDate(d.getDate() + 1);
  const iso = d.toISOString().slice(0, 10);
  $('#date').min = iso;
  if (!$('#date').value || $('#date').value < iso) $('#date').value = iso;

  recalc();
  $('#back').hidden = false;
  $('#sheet').hidden = false;
  document.body.style.overflow = 'hidden';
  $('#sheet').scrollTop = 0;
}

function closeSheet() {
  $('#back').hidden = true;
  $('#sheet').hidden = true;
  document.body.style.overflow = '';
}

$('#grid').addEventListener('click', (e) => {
  const b = e.target.closest('[data-id]');
  if (b) openSheet(b.dataset.id);
});
$('#close').addEventListener('click', closeSheet);
$('#back').addEventListener('click', closeSheet);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });

const fmtDate = (v) => {
  const [y, m, d] = v.split('-');
  return `${d}.${m}.${y}`;
};

function buildMessage() {
  const i = state.item;
  const lines = [
    'Здравствуйте! Хочу сделать заказ.',
    '',
    `Десерт: ${i.name}`,
    `Начинка: ${state.fill}`,
    `Размер: ${state.size}`,
    `Дата: ${fmtDate($('#date').value)}, ${$('#time').value}`,
    `Получение: ${state.mode}` + (state.mode === 'Доставка' ? `, ${$('#addr').value.trim()}` : ''),
  ];
  const note = $('#note').value.trim();
  if (note) lines.push(`Пожелания: ${note}`);
  lines.push(`Примерно: ${$('#sum').textContent}`, '', `Имя: ${$('#name').value.trim()}`, `Телефон: ${$('#phone').value.trim()}`);
  return lines.join('\n');
}

$('#form').addEventListener('submit', (e) => {
  e.preventDefault();
  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(buildMessage())}`;
  window.open(url, '_blank', 'noopener');
});

renderChips();
renderGrid();
