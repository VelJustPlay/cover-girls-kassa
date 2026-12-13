import { articles, categories } from './preise.js?v=4';
import { art, emptyArt, icons } from './bilder.js';

const STORE_KEY = 'cover-girls-kassa';
const euro = new Intl.NumberFormat('de-AT', { style: 'currency', currency: 'EUR' });
const fmt = (cents) => euro.format(cents / 100);
const pad4 = (number) => String(number).padStart(4, '0');
const esc = (text) => String(text).replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));
const articleById = new Map(articles.map((article) => [article.id, article]));

const $ = (selector) => document.querySelector(selector);
const el = {
  tabs: $('#tabs'),
  grid: $('#grid'),
  bonNo: $('#bonNo'),
  clearBtn: $('#clearBtn'),
  cartItems: $('#cartItems'),
  itemCount: $('#itemCount'),
  grandTotal: $('#grandTotal'),
  checkoutBtn: $('#checkoutBtn'),
  checkoutAmt: $('#checkoutAmt'),
  mobileTotal: $('#mobileTotal'),
  mobileCheckout: $('#mobileCheckout'),
  payDialog: $('#payDialog'),
  payTotal: $('#payTotal'),
  payMeta: $('#payMeta'),
  quickCash: $('#quickCash'),
  changeBox: $('#changeBox'),
  changeLabel: $('#changeLabel'),
  changeValue: $('#changeValue'),
  givenValue: $('#givenValue'),
  keypad: $('#keypad'),
  finishBtn: $('#finishBtn'),
  payHint: $('#payHint'),
  doneDialog: $('#doneDialog'),
  doneNo: $('#doneNo'),
  doneSub: $('#doneSub'),
  doneItems: $('#doneItems'),
  doneChangeLabel: $('#doneChangeLabel'),
  doneChange: $('#doneChange'),
  doneTotal: $('#doneTotal'),
  doneGiven: $('#doneGiven'),
  newSaleBtn: $('#newSaleBtn'),
  listDialog: $('#listDialog'),
  listBtn: $('#listBtn'),
  priceList: $('#priceList'),
  toast: $('#toast'),
  live: $('#live')
};

let cart = {};
let bonNo = 1;
let activeCategory = 'alle';
let paymentTotal = 0;
let cashInput = '';
let freshCash = true;
let clearedCart = null;
let toastTimer = null;

/* ---------- Daten ---------- */

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (data && data.cart && typeof data.cart === 'object') {
      for (const [id, quantity] of Object.entries(data.cart)) {
        const count = Number(quantity);
        if (articleById.has(id) && Number.isInteger(count) && count > 0) {
          cart[id] = Math.min(count, 99);
        }
      }
    }
    if (data && Number.isInteger(data.bonNo) && data.bonNo > 0) bonNo = data.bonNo;
  } catch {
    // Ohne Speicher funktioniert die Kassa weiter, nur ohne Wiederaufnahme.
  }
}

function persist() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ cart, bonNo }));
  } catch {
    // Speicher voll oder gesperrt: kein Grund, den Verkauf zu stoppen.
  }
}

function entries() {
  return articles
    .filter((article) => (cart[article.id] || 0) > 0)
    .map((article) => {
      const quantity = cart[article.id];
      return { ...article, quantity, sum: article.price * quantity };
    });
}

function summarize(list = entries()) {
  return list.reduce(
    (totals, item) => {
      totals.subtotal += item.sum;
      totals.count += item.quantity;
      return totals;
    },
    { subtotal: 0, count: 0 }
  );
}

/* ---------- Katalog ---------- */

function renderTabs() {
  el.tabs.innerHTML = categories
    .map(
      (category) =>
        `<button class="tab" type="button" data-cat="${category.id}" aria-pressed="${category.id === activeCategory}">${esc(category.name)}</button>`
    )
    .join('');
}

function setCategory(id) {
  activeCategory = id;
  el.tabs.querySelectorAll('.tab').forEach((tab) => {
    tab.setAttribute('aria-pressed', String(tab.dataset.cat === id));
  });
  el.tabs.querySelector('.tab[aria-pressed="true"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  renderGrid();
}

function renderGrid() {
  const list = activeCategory === 'alle' ? articles : articles.filter((article) => article.category === activeCategory);
  el.grid.innerHTML = list
    .map((article) => {
      const label = `${article.name}, ${article.note}, ${fmt(article.price)}. Hinzufügen.`;
      return `<button class="item-card" type="button" data-id="${article.id}" aria-label="${esc(label)}">
        <span class="item-art">${art[article.id] || ''}</span>
        <span class="item-info">
          <span class="item-name">${esc(article.name)}</span>
          <span class="item-note">${esc(article.note)}</span>
          <span class="item-prices">
            <span class="item-price">${fmt(article.price)}</span>
          </span>
        </span>
      </button>`;
    })
    .join('');
}

function renderPriceList() {
  el.priceList.innerHTML = articles
    .map(
      (article) =>
        `<li><span>${esc(article.name)} <span class="price-meta">${esc(article.note)}</span></span><span class="price">${fmt(article.price)}</span></li>`
    )
    .join('');
}

/* ---------- Bon ---------- */

function renderCart() {
  const list = entries();
  const totals = summarize(list);

  el.bonNo.textContent = `Nr. ${pad4(bonNo)}`;
  el.clearBtn.disabled = list.length === 0;
  el.checkoutBtn.disabled = list.length === 0;
  el.mobileCheckout.disabled = list.length === 0;
  el.itemCount.textContent = String(totals.count);
  el.grandTotal.textContent = fmt(totals.subtotal);
  el.checkoutAmt.textContent = fmt(totals.subtotal);
  el.mobileTotal.textContent = fmt(totals.subtotal);

  if (list.length === 0) {
    el.cartItems.innerHTML = `<div class="empty">
      <div class="empty-art">${emptyArt}</div>
      <p class="empty-title">Noch nichts auf dem Bon</p>
      <p class="empty-text">Tippe links auf einen Artikel.<br>Mit + und − passt du die Menge an.</p>
    </div>`;
    return;
  }

  el.cartItems.innerHTML = `<ul class="lines">${list
    .map((item) => {
      const name = esc(item.name);
      return `<li class="line" data-line="${item.id}">
        <span class="line-art" aria-hidden="true">${art[item.id] || ''}</span>
        <span class="line-body">
          <span class="line-top">
            <span class="line-name">${name}</span>
            <span class="line-sum">${fmt(item.sum)}</span>
          </span>
          <span class="line-meta">${item.quantity} × ${fmt(item.price)}</span>
          <span class="line-actions">
            <span class="stepper">
              <button type="button" data-act="dec" data-id="${item.id}" aria-label="Menge von ${name} verringern">−</button>
              <span class="qty" aria-label="Menge">${item.quantity}</span>
              <button type="button" data-act="inc" data-id="${item.id}" aria-label="Menge von ${name} erhöhen">+</button>
            </span>
            <button class="remove-line" type="button" data-act="remove" data-id="${item.id}" aria-label="${name} vom Bon nehmen">${icons.trash}</button>
          </span>
        </span>
      </li>`;
    })
    .join('')}</ul>`;
}

function addItem(id) {
  if (!articleById.has(id)) return;
  if (clearedCart) {
    clearedCart = null;
    hideToast();
  }
  cart[id] = Math.min(99, (cart[id] || 0) + 1);
  persist();
  renderCart();
  announce(`${articleById.get(id).name} hinzugefügt. Gesamt ${fmt(summarize().subtotal)}.`);
}

function changeQuantity(id, delta) {
  if (!cart[id]) return;
  const next = cart[id] + delta;
  if (next <= 0) delete cart[id];
  else cart[id] = Math.min(next, 99);
  persist();
  renderCart();
}

function removeItem(id) {
  if (!cart[id]) return;
  delete cart[id];
  persist();
  renderCart();
  announce(`${articleById.get(id).name} vom Bon genommen.`);
}

function clearCart() {
  if (entries().length === 0) return;
  clearedCart = { ...cart };
  cart = {};
  persist();
  renderCart();
  announce('Bon geleert. Rückgängig möglich.');
  showToast('Bon geleert.', 'Rückgängig', () => {
    if (!clearedCart) return;
    cart = { ...clearedCart };
    clearedCart = null;
    persist();
    renderCart();
    hideToast();
    announce('Bon wiederhergestellt.');
  });
}

/* ---------- Zahlung ---------- */

function openPayment() {
  const totals = summarize();
  if (totals.count === 0) return;

  paymentTotal = totals.subtotal;
  el.payTotal.textContent = fmt(paymentTotal);
  el.payMeta.textContent = `${totals.count} Artikel`;

  const options = [{ label: 'Passend', value: paymentTotal, exact: true }];
  for (const value of [500, 1000, 2000, 5000, 10000]) {
    if (value > paymentTotal) options.push({ label: fmt(value), value });
    if (options.length === 4) break;
  }
  el.quickCash.innerHTML = options
    .map((option) => `<button class="quick-btn${option.exact ? ' is-exact' : ''}" type="button" data-cash="${option.value}">${esc(option.label)}</button>`)
    .join('');

  cashInput = '';
  freshCash = true;
  updateCash();
  openDialog(el.payDialog);
  requestAnimationFrame(() => el.quickCash.querySelector('button')?.focus());
}

function openDialog(dialog) {
  document.body.classList.add('dialog-open');
  dialog.showModal();
}

function cashStringFromCents(cents) {
  const whole = Math.floor(cents / 100);
  const rest = cents % 100;
  return rest === 0 ? String(whole) : `${whole},${String(rest).padStart(2, '0')}`;
}

function parseCash(value) {
  if (!value) return 0;
  const number = Number.parseFloat(String(value).replace(',', '.'));
  return Number.isFinite(number) ? Math.round(number * 100) : 0;
}

function updateCash() {
  const given = parseCash(cashInput);
  const difference = given - paymentTotal;
  el.givenValue.textContent = fmt(given);

  if (given === 0) {
    el.changeBox.classList.remove('is-short');
    el.changeLabel.textContent = 'Rückgeld';
    el.changeValue.textContent = fmt(0);
    el.payHint.textContent = 'Betrag eingeben oder Schnellwahl tippen.';
    el.finishBtn.disabled = true;
    return;
  }

  el.changeBox.classList.toggle('is-short', difference < 0);
  el.finishBtn.disabled = difference < 0;

  if (difference < 0) {
    el.changeLabel.textContent = 'Es fehlen';
    el.changeValue.textContent = fmt(-difference);
    el.payHint.textContent = `Es fehlen noch ${fmt(-difference)}.`;
  } else {
    el.changeLabel.textContent = 'Rückgeld';
    el.changeValue.textContent = fmt(difference);
    el.payHint.textContent = difference === 0 ? 'Passend bezahlt.' : 'Betrag passt – auf „Fertig“ tippen.';
  }
}

function pressKey(key) {
  if (key === 'back') {
    cashInput = freshCash ? '' : cashInput.slice(0, -1);
    freshCash = false;
    updateCash();
    return;
  }

  if (key === ',') {
    if (freshCash) {
      cashInput = '0,';
      freshCash = false;
    } else if (!cashInput.includes(',')) {
      cashInput = `${cashInput || '0'},`;
    }
    updateCash();
    return;
  }

  if (!/^[0-9]$/.test(key)) return;

  const next = freshCash ? key : `${cashInput}${key}`;
  freshCash = false;
  const [whole, decimals] = next.split(',');
  if (whole.replace(/^0+(?=\d)/, '').length > 4) return;
  if (decimals !== undefined && decimals.length > 2) return;
  cashInput = next;
  updateCash();
}

function finishSale() {
  const totals = summarize();
  const sold = entries();
  const given = parseCash(cashInput);
  if (totals.count === 0 || given < totals.subtotal) return;

  const sale = {
    number: bonNo,
    total: totals.subtotal,
    given,
    change: given - totals.subtotal,
    count: totals.count
  };

  bonNo += 1;
  cart = {};
  clearedCart = null;
  persist();
  el.payDialog.close();
  renderCart();
  hideToast();

  el.doneNo.textContent = `Nr. ${pad4(sale.number)}`;
  el.doneSub.textContent = `${sale.count} Artikel`;
  el.doneItems.innerHTML = sold
    .map((item) => `<li><span>${item.quantity} × ${esc(item.name)}</span><span>${fmt(item.sum)}</span></li>`)
    .join('');
  el.doneChangeLabel.textContent = sale.change > 0 ? 'Rückgeld' : 'Passend bezahlt';
  el.doneChange.textContent = fmt(sale.change);
  el.doneTotal.textContent = fmt(sale.total);
  el.doneGiven.textContent = fmt(sale.given);

  openDialog(el.doneDialog);
  requestAnimationFrame(() => el.newSaleBtn.focus());
}

/* ---------- Toast & Ansagen ---------- */

function announce(message) {
  el.live.textContent = message;
}

function showToast(message, actionLabel, action) {
  window.clearTimeout(toastTimer);
  el.toast.replaceChildren();
  const text = document.createElement('span');
  text.textContent = message;
  el.toast.append(text);
  if (actionLabel && action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'toast-action';
    button.textContent = actionLabel;
    button.addEventListener('click', action);
    el.toast.append(button);
  }
  el.toast.classList.add('is-visible');
  toastTimer = window.setTimeout(hideToast, actionLabel ? 6000 : 2600);
}

function hideToast() {
  window.clearTimeout(toastTimer);
  el.toast.classList.remove('is-visible');
}

/* ---------- Event-Handler ---------- */

el.grid.addEventListener('click', (event) => {
  const card = event.target.closest('.item-card');
  if (!card) return;
  addItem(card.dataset.id);
  card.classList.remove('is-added');
  void card.offsetWidth;
  card.classList.add('is-added');
  window.setTimeout(() => card.classList.remove('is-added'), 500);
});

el.tabs.addEventListener('click', (event) => {
  const tab = event.target.closest('.tab');
  if (tab) setCategory(tab.dataset.cat);
});

el.cartItems.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-act]');
  if (!button) return;
  const { id, act } = button.dataset;
  if (!articleById.has(id)) return;

  if (act === 'remove') {
    removeItem(id);
    requestAnimationFrame(() => {
      if (entries().length > 0) el.checkoutBtn.focus();
      else el.grid.querySelector('.item-card')?.focus();
    });
    return;
  }

  const delta = act === 'inc' ? 1 : -1;
  changeQuantity(id, delta);
  announce(`${articleById.get(id).name}: Menge ${cart[id] || 0}.`);
  requestAnimationFrame(() => {
    const next = el.cartItems.querySelector(`[data-act="${act}"][data-id="${id}"]`);
    if (next) next.focus();
    else if (entries().length > 0) el.checkoutBtn.focus();
  });
});

el.clearBtn.addEventListener('click', clearCart);
el.checkoutBtn.addEventListener('click', openPayment);
el.mobileCheckout.addEventListener('click', openPayment);
el.listBtn.addEventListener('click', () => openDialog(el.listDialog));
el.newSaleBtn.addEventListener('click', () => {
  el.doneDialog.close();
  renderCart();
  el.grid.querySelector('.item-card')?.focus();
});

el.quickCash.addEventListener('click', (event) => {
  const button = event.target.closest('[data-cash]');
  if (!button) return;
  cashInput = cashStringFromCents(Number(button.dataset.cash));
  freshCash = true;
  updateCash();
});

el.keypad.addEventListener('click', (event) => {
  const key = event.target.closest('[data-key]');
  if (key) pressKey(key.dataset.key);
});

el.payDialog.addEventListener('keydown', (event) => {
  if (/^[0-9]$/.test(event.key)) {
    event.preventDefault();
    pressKey(event.key);
    return;
  }
  if (event.key === ',' || event.key === '.') {
    event.preventDefault();
    pressKey(',');
    return;
  }
  if (event.key === 'Backspace') {
    event.preventDefault();
    pressKey('back');
    return;
  }
  if (event.key === 'Enter' && !event.target.closest('button') && !el.finishBtn.disabled) {
    event.preventDefault();
    finishSale();
  }
});

el.finishBtn.addEventListener('click', finishSale);

el.payDialog.addEventListener('close', () => {
  cashInput = '';
  freshCash = true;
});

document.querySelectorAll('[data-close]').forEach((button) => {
  button.addEventListener('click', () => {
    document.getElementById(button.dataset.close)?.close();
  });
});

document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (!document.querySelector('dialog[open]')) document.body.classList.remove('dialog-open');
  });
});

/* ---------- Start ---------- */

loadState();
renderTabs();
renderGrid();
renderPriceList();
renderCart();
