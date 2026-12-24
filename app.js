// === CONFIGURACIÓN ===
const SUPABASE_URL = 'https://jvfalgxvstmagmcevbje.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_Tjbzv-BSeTNIBBcrptINgQ_il3AAkQ9';
const WHATSAPP_NUMBER = '34654335586';

const sb = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY) : null;

const state = {
  products: [],
  cart: JSON.parse(localStorage.getItem('essens-cart') || '{}'),
  favorites: JSON.parse(localStorage.getItem('essens-favs') || '[]'),
  isAdmin: false
};

const $ = s => document.querySelector(s);
const euro = n => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(Number(n) || 0);
const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function init() {
  await checkSession();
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
          reference: p.reference || p.description || '',
          category: p.category || 'General',
          section: p.section || 'perfumeria',
          size: p.size || '',
          price: Number(p.price) || 0,
          image: p.image_url || p.image || '',
          featured: Boolean(p.featured)
        }));
        fillCategories();
        render();
        return;
      }
    }
    // Respaldo: si Supabase aún no tiene productos, carga tu JSON local
    const r = await fetch('data/products.json');
    const localData = await r.json();
    state.products = localData.map(p => ({ ...p, id: String(p.id) }));
  } catch (e) {
    $('#products').innerHTML = '<p class="empty">No se pudo cargar el catálogo. Comprueba Supabase o data/products.json.</p>';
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
    (`${p.name} ${p.reference || ''} ${p.category || ''}`.toLowerCase().includes(q))
  );

  if (sort === 'priceAsc') list.sort((a, b) => a.price - b.price);
  if (sort === 'priceDesc') list.sort((a, b) => b.price - a.price);
  if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'es'));
  if (sort === 'featured') list.sort((a, b) => Number(b.featured) - Number(a.featured));

  $('#resultCount').textContent = `${list.length} productos`;

  $('#products').innerHTML = list.length ? list.map(p => `
    <article class="product-card">
      <div class="product-image">
        ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">` : ''}
        <span class="product-tag">${p.featured ? 'DESTACADO' : p.section === 'perfumeria' ? 'PERFUMERÍA' : 'COSMÉTICA'}</span>
        <button class="favorite" data-fav="${esc(p.id)}" aria-label="Añadir a favoritos">${state.favorites.includes(p.id) ? '♥' : '♡'}</button>
      </div>
      <div class="product-info">
        <div class="product-category">${esc(p.category)}</div>
        <h3>${esc(p.name)}</h3>
        <div class="product-ref">${p.reference ? 'Ref. ' + esc(p.reference) : 'ESSENS'} ${p.size ? '· ' + esc(p.size) : ''}</div>
        <div class="product-bottom">
          <span class="price">${euro(p.price)}</span>
          <button class="add" data-add="${esc(p.id)}">Añadir +</button>
        </div>
        ${state.isAdmin ? `<button class="text-button" data-del="${esc(p.id)}" style="color:#c0392b;margin-top:.4rem;font-size:.8rem">Eliminar producto</button>` : ''}
      </div>
    </article>
  `).join('') : '<p class="empty">No hay productos que coincidan con tu búsqueda.</p>';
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

// === EVENTOS GLOBALES ===
document.addEventListener('click', async e => {
  const add = e.target.closest('[data-add]');
  if (add) {
    const id = add.dataset.add;
    state.cart[id] = (state.cart[id] || 0) + 1;
    saveCart();
    toast('Añadido a tu bolsa');
  }

  const fav = e.target.closest('[data-fav]');
  if (fav) {
    const id = fav.dataset.fav;
    state.favorites = state.favorites.includes(id)
      ? state.favorites.filter(x => x !== id)
      : [...state.favorites, id];
    localStorage.setItem('essens-favs', JSON.stringify(state.favorites));
    render();
  }

  const qty = e.target.closest('[data-qty]');
  if (qty) {
    const id = qty.dataset.qty;
    state.cart[id] = (state.cart[id] || 0) + Number(qty.dataset.delta);
    if (state.cart[id] <= 0) delete state.cart[id];
    saveCart();
  }

  const del = e.target.closest('[data-del]');
  if (del && state.isAdmin && sb) {
    if (!confirm('¿Eliminar este producto?')) return;
    const { error } = await sb.from('products').delete().eq('id', del.dataset.del);
    if (error) return toast('Error al eliminar');
    toast('Producto eliminado');
    await loadProducts();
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

// === ENVÍO DE WHATSAPP SOLO A TU NÚMERO ===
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

  const msg = `Hola, quiero hacer este pedido de ESSENS:\n\n${lines.join('\n')}\n\nTotal orientativo: ${euro(total)}\n\n¿Me confirmáis disponibilidad?`;
  const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, '');
  window.open(`https://wa.me/${cleanNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
};

// === SESIÓN ADMIN (almudena) ===
async function checkSession() {
  if (!sb) return;
  const { data: { user } } = await sb.auth.getUser();
  if (!user) {
    state.isAdmin = false;
    $('#adminBar')?.classList.remove('open');
    return;
  }
  const { data: profile } = await sb.from('profiles').select('role').eq('id', user.id).single();
  state.isAdmin = profile && profile.role === 'admin';
  $('#adminBar')?.classList.toggle('open', state.isAdmin);
}

if ($('#openAdminLogin')) $('#openAdminLogin').onclick = () => $('#loginModal')?.classList.add('open');
if ($('#closeLogin')) $('#closeLogin').onclick = () => $('#loginModal')?.classList.remove('open');
if ($('#loginForm')) {
  $('#loginForm').onsubmit = async e => {
    e.preventDefault();
    const { error } = await sb.auth.signInWithPassword({
      email: $('#loginEmail').value,
      password: $('#loginPassword').value
    });
    if (error) return toast('Credenciales incorrectas');
    $('#loginModal').classList.remove('open');
    await checkSession();
    render();
    toast('Sesión iniciada como almudena');
  };
}
if ($('#adminLogout')) {
  $('#adminLogout').onclick = async () => {
    await sb.auth.signOut();
    await checkSession();
    render();
    toast('Sesión cerrada');
  };
}
if ($('#openAddProduct')) $('#openAddProduct').onclick = () => $('#productModal')?.classList.add('open');
if ($('#closeProduct')) $('#closeProduct').onclick = () => $('#productModal')?.classList.remove('open');
if ($('#productForm')) {
  $('#productForm').onsubmit = async e => {
    e.preventDefault();
    const { error } = await sb.from('products').insert([{
      name: $('#prodName').value,
      description: $('#prodDesc').value,
      price: parseFloat($('#prodPrice').value),
      category: $('#prodCategory').value || 'General',
      image_url: $('#prodImage').value || null,
      active: true
    }]);
    if (error) return toast('Error al guardar: ' + error.message);
    $('#productForm').reset();
    $('#productModal').classList.remove('open');
    await loadProducts();
    toast('Producto añadido');
  };
}

init();
