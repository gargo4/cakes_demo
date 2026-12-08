/* Пудра: демо приложения для заявок на торты.
   Заявка уходит в WhatsApp готовым текстом. */

// Номер, на который уходят заявки (демо, формат 79XXXXXXXXX)
const WHATSAPP = '79380012625';

/* ---------- Рисованные десерты (без чужих фото) ---------- */

const heart = (x, y, s, c) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -3C-4 -9-11 -3 0 7C11 -3 4 -9 0 -3Z" fill="${c}"/>`;

const berry = (x, y, r, c) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .28}" fill="#fff" opacity=".55"/>`;

const dollop = (x, y, c) =>
  `<ellipse cx="${x}" cy="${y + 2}" rx="8" ry="5.5" fill="${c}"/>` +
  `<ellipse cx="${x}" cy="${y - 2}" rx="5.5" ry="4.2" fill="${c}"/>` +
  `<ellipse cx="${x}" cy="${y - 5}" rx="3" ry="2.6" fill="${c}"/>`;

function cake(o) {
  const h = o.tall ? 64 : 48, base = 150, top = base - h;
  const plate = o.plate || '#e9c872';
  let s = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Торт">`;
  s += `<ellipse cx="100" cy="158" rx="90" ry="19" fill="#c9a24a" opacity=".55"/>`;
  s += `<ellipse cx="100" cy="154" rx="90" ry="19" fill="${plate}"/>`;
  s += `<path d="M40 ${top} v${h} a60 17 0 0 0 120 0 v-${h}z" fill="${o.side}"/>`;
  s += `<path d="M40 ${top} v${h} a60 17 0 0 0 28 14 v-${h - 4}z" fill="#000" opacity=".06"/>`;
  if (o.layer) s += `<path d="M40 ${top + h * .5} a60 17 0 0 0 120 0" fill="none" stroke="${o.layer}" stroke-width="6" opacity=".9"/>`;
  s += `<ellipse cx="100" cy="${top}" rx="60" ry="17" fill="${o.top}"/>`;
  s += `<ellipse cx="100" cy="${top - 2}" rx="52" ry="13" fill="#fff" opacity=".18"/>`;
  if (o.drip) {
    let d = '';
    [[52, 14], [72, 22], [94, 12], [116, 24], [138, 15]].forEach(([x, l]) => {
      d += `<path d="M${x - 7} ${top + 12} h14 v${l} a7 7 0 0 1 -14 0z" fill="${o.drip}"/>`;
    });
    s += d;
  }
  const t = o.topping;
  if (t === 'berries') {
    s += berry(86, top - 6, 7, '#c8324a') + berry(104, top - 10, 7.5, '#4a5fa8') + berry(120, top - 4, 7, '#c8324a') + berry(100, top + 2, 6, '#d94a62');
    s += `<path d="M104 ${top - 17} q4 -9 12 -8" stroke="#4f8a4a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }
  if (t === 'rosettes') {
    [[72, top - 2], [90, top + 6], [110, top + 6], [128, top - 2], [100, top - 8]].forEach(([x, y]) => s += dollop(x, y, '#fffaf0'));
  }
  if (t === 'hearts') {
    [[78, top - 3, 1.2], [100, top + 3, 1.5], [122, top - 3, 1.2], [90, top - 9, .9], [112, top - 9, .9]].forEach(([x, y, k]) => s += heart(x, y, k, '#e0455f'));
  }
  if (t === 'sprinkles') {
    const c = ['#f1a272', '#e0455f', '#7aa26d', '#f2c94c', '#5b86d6'];
    for (let i = 0; i < 26; i++) {
      const a = (i * 137.5) % 360, r = (i * 7) % 46;
      const x = 100 + Math.cos(a) * r * 1.05, y = top + Math.sin(a) * r * .24;
      s += `<rect x="${x}" y="${y}" width="7" height="2.6" rx="1.3" fill="${c[i % 5]}" transform="rotate(${(i * 47) % 180} ${x} ${y})"/>`;
    }
  }
  if (t === 'pistachio') {
    for (let i = 0; i < 30; i++) {
      const a = (i * 137.5) % 360, r = (i * 5) % 50;
      s += `<circle cx="${100 + Math.cos(a) * r}" cy="${top + Math.sin(a) * r * .25}" r="${2 + (i % 3)}" fill="${i % 2 ? '#8bb36b' : '#5f8a4c'}"/>`;
    }
    s += berry(100, top - 6, 7, '#c8324a');
  }
  if (t === 'candle') {
    s += `<rect x="97" y="${top - 26}" width="6" height="26" rx="3" fill="#8fb9e8"/><path d="M100 ${top - 40} q6 8 0 13 q-6 -5 0 -13z" fill="#f4a63a"/>`;
  }
  if (o.label) {
    s += `<text x="100" y="${top + 6}" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="700" font-size="${o.size || 19}" fill="${o.ink || '#6b4a2e'}">${o.label}</text>`;
  }
  return s + `</svg>`;
}

function cupcakes() {
  const cup = (x, c) =>
    `<path d="M${x - 20} 120 h40 l-6 36 h-28z" fill="${c}"/><path d="M${x - 20} 120 h40" stroke="#000" opacity=".08" stroke-width="3"/>` +
    `<ellipse cx="${x}" cy="118" rx="23" ry="10" fill="#fff6e6"/><ellipse cx="${x}" cy="106" rx="18" ry="9" fill="#fffaf0"/><ellipse cx="${x}" cy="95" rx="12" ry="7" fill="#fff6e6"/>` +
    berry(x, 85, 6.5, '#c8324a');
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Капкейки">
    <ellipse cx="100" cy="164" rx="92" ry="16" fill="#c9a24a" opacity=".5"/><ellipse cx="100" cy="160" rx="92" ry="16" fill="#e9c872"/>
    ${cup(52, '#7aa26d')}${cup(100, '#f1a272')}${cup(148, '#7aa26d')}</svg>`;
}

function macarons() {
  const mac = (x, y, c, f) =>
    `<rect x="${x - 24}" y="${y - 17}" width="48" height="13" rx="8" fill="${c}"/><rect x="${x - 21}" y="${y - 6}" width="42" height="7" rx="3" fill="${f}"/><rect x="${x - 24}" y="${y}" width="48" height="13" rx="8" fill="${c}"/>`;
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Макаронс">
    <ellipse cx="100" cy="164" rx="92" ry="16" fill="#c9a24a" opacity=".5"/><ellipse cx="100" cy="160" rx="92" ry="16" fill="#e9c872"/>
    ${mac(62, 138, '#f6b8c4', '#fff6ee')}${mac(138, 138, '#a9c99c', '#fff6ee')}${mac(100, 112, '#f7cf86', '#fff6ee')}${mac(100, 150, '#c3b5e3', '#fff6ee')}</svg>`;
}

/* ---------- Каталог ---------- */

const FILLINGS = ['Ванильно-ягодная', 'Шоколадная', 'Красный бархат', 'Фисташка-малина', 'Медовая'];

const CATS = ['Все', 'Бенто-торты', 'Торты', 'Капкейки', 'Пирожные'];

const BENTO = [{ label: 'Бенто, 2-4 порции', k: 1 }];
const BIG = [{ label: '1,5 кг', k: 1 }, { label: '2 кг', k: 1.33 }, { label: '3 кг', k: 2 }];

const photo = (f, alt) => `<img src="assets/img/${f}" alt="${alt}" loading="lazy">`;

const ITEMS = [
  { id: 'b1', cat: 'Бенто-торты', name: 'Бенто «С днём рождения»', price: 1700, tint: '#fdebe4', sizes: BENTO,
    art: cake({ side: '#fbe0e6', top: '#fff0f3', topping: 'candle', label: 'С ДР!', size: 17, ink: '#c0415b' }) },
  { id: 'b2', cat: 'Бенто-торты', name: 'Бенто «Маме»', price: 1500, tint: '#eaf1e4', sizes: BENTO,
    art: cake({ side: '#fff7e9', top: '#fffdf6', topping: 'rosettes', label: 'Маме', size: 20 }) },
  { id: 'b3', cat: 'Бенто-торты', name: 'Бенто «Ягодный»', price: 1600, tint: '#e8eefb', sizes: BENTO,
    art: cake({ side: '#fff3ea', top: '#fffaf4', topping: 'berries' }) },
  { id: 'b4', cat: 'Бенто-торты', name: 'Бенто «Сердечки»', price: 1700, tint: '#fbe4e4', sizes: BENTO,
    art: cake({ side: '#fde6e9', top: '#fff2f4', topping: 'hearts' }) },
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
    sizes: [{ label: '6 шт', k: 1 }, { label: '9 шт', k: 1.45 }], art: cupcakes() },
  { id: 'p1', cat: 'Пирожные', name: 'Макаронс, 6 шт', price: 1200, tint: '#f3ecfa',
    sizes: [{ label: '6 шт', k: 1 }, { label: '12 шт', k: 1.9 }], art: macarons() },
];

/* ---------- Экран ---------- */

const $ = (s) => document.querySelector(s);
const money = (n) => Math.round(n).toLocaleString('ru-RU').replace(/ /g, ' ') + ' ₽';

$('#heroArt').innerHTML = cake({ side: '#fde6e9', top: '#fff3f5', topping: 'berries', tall: true, layer: '#fff', drip: '#fff3f5' });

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
