// === CONFIGURACIÓN PÚBLICA ===
const SUPABASE_URL = 'https://jvfalgxvstmagmcevbje.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_Tjbzv-BSeTNIBBcrptINgQ_il3AAkQ9';
const WHATSAPP_NUMBER = '34654335586';

// Ruta base de tus imágenes locales en GitHub (carpeta img/)
const BASE_URL_IMAGENES = './img/';

const sb = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY) : null;

const state = {
  products: [],
  cart: JSON.parse(localStorage.getItem('essens-cart') || '{}'),
  favorites: JSON.parse(localStorage.getItem('essens-favs') || '[]'),
  activeProductId: null
};

const $ = s => document.querySelector(s);
const euro = n => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(Number(n) || 0);
const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Detecta automáticamente la imagen por su referencia (ej: "w102" -> "./img/W102.png")
function obtenerImagenProducto(p) {
  if (p.image_url) return p.image_url;
  if (p.image) return p.image;
  if (!p.reference) return '';
  const refLimpia = String(p.reference).trim().toUpperCase();
  return `${BASE_URL_IMAGENES}${refLimpia}.png`;
}

async function init() {
  await loadProducts();
  updateCart();
}

async function loadProducts() {
  try {
    if (sb) {
      const { data, error } = await sb
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data && data.length) {
        state.products = data.map(p => ({
          id: String(p.id),
          name: p.name,
          reference: p.reference || '',
          description: p.description || '',
          category: p.category || 'General',
          section: p.section || 'perfumeria',
          size: p.size || '',
          price: Number(p.price) || 0,
          image: obtenerImagenProducto(p),
          featured: Boolean(p.featured)
        }));
        fillCategories();
        render();
        return;
      }
    }
    const r = await fetch('data/products.json');
    const localData = await r.json();
    state.products = localData.map(p => ({
      ...p,
      id: String(p.id),
      description: p.description || '',
      image: obtenerImagenProducto(p)
    }));
  } catch (e) {
    $('#products').innerHTML = '<p class="empty">No se pudo cargar el catálogo.</p>';
    return;
  }
  fillCategories();
  render();
}

function fillCategories() {
  const cats = [...new Set(state.products.map(p => p.category).filter(Boolean))].sort();
  $('#categoryFilter').innerHTML = '<option value="">Todas las categorías</option>' +
    cats.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
}

function render() {
  const q = ($('#search')?.value || '').toLowerCase();
  const sec = $('#sectionFilter')?.value || '';
  const cat = $('#categoryFilter')?.value || '';
  const sort = $('#sort')?.value || 'featured';

  let list = state.products.filter(p =>
    (!sec || p.section === sec) &&
    (!cat || p.category === cat) &&
    (`${p.name} ${p.reference || ''} ${p.category || ''} ${p.description || ''}`.toLowerCase().includes(q))
  );

  if (sort === 'priceAsc') list.sort((a, b) => a.price - b.price);
  if (sort === 'priceDesc') list.sort((a, b) => b.price - a.price);
  if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'es'));
  if (sort === 'featured') list.sort((a, b) => Number(b.featured) - Number(a.featured));

  $('#resultCount').textContent = `${list.length} productos`;

  $('#products').innerHTML = list.length ? list.map(p => `
    <article class="product-card">
      <div class="product-image" data-open-detail="${esc(p.id)}" title="Ver detalles">
        ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" onerror="this.style.display='none'">` : ''}
        <span class="product-tag">${p.featured ? 'DESTACADO' : p.section === 'perfumeria' ? 'PERFUMERÍA' : 'COSMÉTICA'}</span>
        <button class="favorite" data-fav="${esc(p.id)}" aria-label="Añadir a favoritos">${state.favorites.includes(p.id) ? '♥' : '♡'}</button>
      </div>
      <div class="product-info">
        <div class="product-category">${esc(p.category)}</div>
        <h3 data-open-detail="${esc(p.id)}" style="cursor:pointer">${esc(p.name)}</h3>
        <div class="product-ref">${p.reference ? 'Ref. ' + esc(p.reference) : 'Fragancias'} ${p.size ? '· ' + esc(p.size) : ''}</div>
        <div class="product-bottom">
          <span class="price">${euro(p.price)}</span>
          <button class="add" data-add="${esc(p.id)}">Añadir +</button>
        </div>
      </div>
    </article>
  `).join('') : '<p class="empty">No hay productos que coincidan con tu búsqueda.</p>';
}

function openDetail(id) {
  const p = state.products.find(x => x.id === id);
  if (!p) return;
  state.activeProductId = id;

  $('#detailMedia').innerHTML = p.image
    ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" onerror="this.parentElement.innerHTML='<div class=\\'detail-no-img\\'>Sin imagen disponible</div>'">`
    : `<div class="detail-no-img">Sin imagen disponible</div>`;

  $('#detailMeta').textContent = `${p.section === 'perfumeria' ? 'Perfumería' : 'Cosmética'} · ${p.category}`;
  $('#detailTitle').textContent = p.name;
  $('#detailRef').textContent = [p.reference ? `Ref. ${p.reference}` : '', p.size || ''].filter(Boolean).join(' · ') || 'Fragancias';
  $('#detailPrice').textContent = euro(p.price);
  $('#detailDesc').textContent = p.description || 'Sin descripción disponible.';

  $('#detailModal').classList.add('open');
  $('#detailModal').setAttribute('aria-hidden', 'false');
}

function closeDetail() {
  $('#detailModal').classList.remove('open');
  $('#detailModal').setAttribute('aria-hidden', 'true');
}

function saveCart() {
  localStorage.setItem('essens-cart', JSON.stringify(state.cart));
  updateCart();
}

function updateCart() {
  const entries = Object.entries(state.cart).filter(([, q]) => q > 0);
  const count = entries.reduce((s, [, q]) => s + q, 0);
  const total = entries.reduce((s, [id, q]) => {
    const p = state.products.find(x => x.id === id);
    return s + (p ? p.price : 0) * q;
  }, 0);

  $('#cartCount').textContent = count;
  $('#cartTotal').textContent = euro(total);
  $('#cartItems').innerHTML = entries.length ? entries.map(([id, q]) => {
    const p = state.products.find(x => x.id === id);
    if (!p) return '';
    return `
      <div class="cart-line">
        <div>
          <strong>${esc(p.name)}</strong>
          <small>${p.reference ? 'Ref. ' + esc(p.reference) + ' · ' : ''}${euro(p.price)} unidad</small>
          <small>${euro(p.price * q)}</small>
        </div>
        <div class="qty">
          <button data-qty="${esc(id)}" data-delta="-1">−</button>
          <span>${q}</span>
          <button data-qty="${esc(id)}" data-delta="1">+</button>
        </div>
      </div>`;
  }).join('') : '<p class="empty">Tu bolsa está vacía.</p>';
}

function openCart() {
  $('#cartDrawer').classList.add('open');
  $('#backdrop').classList.add('open');
  $('#cartDrawer').setAttribute('aria-hidden', 'false');
}

function closeCart() {
  $('#cartDrawer').classList.remove('open');
  $('#backdrop').classList.remove('open');
  $('#cartDrawer').setAttribute('aria-hidden', 'true');
}

function toast(t) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = t;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2200);
}

document.addEventListener('click', e => {
  const fav = e.target.closest('[data-fav]');
  if (fav) {
    const id = fav.dataset.fav;
    state.favorites = state.favorites.includes(id)
      ? state.favorites.filter(x => x !== id)
      : [...state.favorites, id];
    localStorage.setItem('essens-favs', JSON.stringify(state.favorites));
    render();
    return;
  }

  const add = e.target.closest('[data-add]');
  if (add) {
    const id = add.dataset.add;
    state.cart[id] = (state.cart[id] || 0) + 1;
    saveCart();
    toast('Añadido a tu bolsa');
    return;
  }

  const detail = e.target.closest('[data-open-detail]');
  if (detail) {
    openDetail(detail.dataset.openDetail);
    return;
  }

  const qty = e.target.closest('[data-qty]');
  if (qty) {
    const id = qty.dataset.qty;
    state.cart[id] = (state.cart[id] || 0) + Number(qty.dataset.delta);
    if (state.cart[id] <= 0) delete state.cart[id];
    saveCart();
    return;
  }

  const jump = e.target.closest('[data-jump]');
  if (jump) {
    $('#sectionFilter').value = jump.dataset.jump;
    render();
  }
});

['search', 'sectionFilter', 'categoryFilter', 'sort'].forEach(id => {
  const el = $('#' + id);
  if (el) el.addEventListener(id === 'search' ? 'input' : 'change', render);
});

$('#openCart').onclick = openCart;
$('#closeCart').onclick = closeCart;
$('#backdrop').onclick = closeCart;
$('#clearCart').onclick = () => { state.cart = {}; saveCart(); };

$('#closeDetail').onclick = closeDetail;
$('#detailModal').addEventListener('click', e => {
  if (e.target.id === 'detailModal') closeDetail();
});
$('#detailAddBtn').onclick = () => {
  if (!state.activeProductId) return;
  state.cart[state.activeProductId] = (state.cart[state.activeProductId] || 0) + 1;
  saveCart();
  toast('Añadido a tu bolsa');
};
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeDetail();
});

$('#shareOrder').onclick = () => {
  const entries = Object.entries(state.cart).filter(([, q]) => q > 0);
  if (!entries.length) { toast('Tu bolsa está vacía'); return; }

  const lines = entries.map(([id, q]) => {
    const p = state.products.find(x => x.id === id);
    if (!p) return '';
    return `• ${p.name}${p.reference ? ' (' + p.reference + ')' : ''} x${q} — ${euro(p.price * q)}`;
  }).filter(Boolean);

  const total = entries.reduce((s, [id, q]) => {
    const p = state.products.find(x => x.id === id);
    return s + (p ? p.price : 0) * q;
  }, 0);

  const msg = `Hola, quiero hacer este pedido de Fragancias:\n\n${lines.join('\n')}\n\nTotal orientativo: ${euro(total)}\n\n¿Me confirmáis disponibilidad?`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
};

init();
