// ==========================================
// CONFIGURACIÓN DE IMÁGENES
// ==========================================
// Opción A: Carpeta "img" en tu mismo repositorio de GitHub (recomendado)
const BASE_URL_IMAGENES = './img/';

// Opción B: Si en el futuro usas Supabase Storage, comenta la línea de arriba
// y descomenta esta cambiando TU_PROYECTO y TU_BUCKET:
// const BASE_URL_IMAGENES = 'https://TU_PROYECTO.supabase.co/storage/v1/object/public/TU_BUCKET/';

// ==========================================
// LISTA COMPLETA DE PRODUCTOS (113 referencias)
// ==========================================
// Cambia "nombre" y "precio" según tu catálogo real.
// La imagen se cargará automáticamente buscando ./img/{ref}.png
const productos = [
  // --- Línea LUX ---
  { ref: 'LUX03', nombre: 'Perfume Niche LUX03', precio: '35€' },
  { ref: 'LUX04', nombre: 'Perfume Niche LUX04', precio: '35€' },
  { ref: 'LUX05', nombre: 'Perfume Niche LUX05', precio: '35€' },
  { ref: 'LUX06', nombre: 'Perfume Niche LUX06', precio: '35€' },
  { ref: 'LUX07', nombre: 'Perfume Niche LUX07', precio: '35€' },
  { ref: 'LUX08', nombre: 'Perfume Niche LUX08', precio: '35€' },
  { ref: 'LUX09', nombre: 'Perfume Niche LUX09', precio: '35€' },
  { ref: 'LUX10', nombre: 'Perfume Niche LUX10', precio: '35€' },

  // --- Línea Hombre (M) ---
  { ref: 'M001', nombre: 'Perfume Hombre M001', precio: '20€' },
  { ref: 'M008', nombre: 'Perfume Hombre M008', precio: '20€' },
  { ref: 'M013', nombre: 'Perfume Hombre M013', precio: '20€' },
  { ref: 'M015', nombre: 'Perfume Hombre M015', precio: '20€' },
  { ref: 'M016', nombre: 'Perfume Hombre M016', precio: '20€' },
  { ref: 'M022', nombre: 'Perfume Hombre M022', precio: '20€' },
  { ref: 'M024', nombre: 'Perfume Hombre M024', precio: '20€' },
  { ref: 'M025', nombre: 'Perfume Hombre M025', precio: '20€' },
  { ref: 'M028', nombre: 'Perfume Hombre M028', precio: '20€' },
  { ref: 'M029', nombre: 'Perfume Hombre M029', precio: '20€' },
  { ref: 'M034', nombre: 'Perfume Hombre M034', precio: '20€' },
  { ref: 'M036', nombre: 'Perfume Hombre M036', precio: '20€' },
  { ref: 'M038', nombre: 'Perfume Hombre M038', precio: '20€' },
  { ref: 'M040', nombre: 'Perfume Hombre M040', precio: '20€' },
  { ref: 'M041', nombre: 'Perfume Hombre M041', precio: '20€' },
  { ref: 'M042', nombre: 'Perfume Hombre M042', precio: '20€' },
  { ref: 'M043', nombre: 'Perfume Hombre M043', precio: '20€' },
  { ref: 'M044', nombre: 'Perfume Hombre M044', precio: '20€' },
  { ref: 'M045', nombre: 'Perfume Hombre M045', precio: '20€' },
  { ref: 'M046', nombre: 'Perfume Hombre M046', precio: '20€' },
  { ref: 'M047', nombre: 'Perfume Hombre M047', precio: '20€' },
  { ref: 'M048', nombre: 'Perfume Hombre M048', precio: '20€' },
  { ref: 'M049', nombre: 'Perfume Hombre M049', precio: '20€' },
  { ref: 'M050', nombre: 'Perfume Hombre M050', precio: '20€' },
  { ref: 'M051', nombre: 'Perfume Hombre M051', precio: '20€' },
  { ref: 'M809', nombre: 'Perfume Hombre M809', precio: '25€' },
  { ref: 'M901', nombre: 'Perfume Hombre M901', precio: '25€' },
  { ref: 'M902', nombre: 'Perfume Hombre M902', precio: '25€' },
  { ref: 'M903', nombre: 'Perfume Hombre M903', precio: '25€' },
  { ref: 'M904', nombre: 'Perfume Hombre M904', precio: '25€' },
  { ref: 'M905', nombre: 'Perfume Hombre M905', precio: '25€' },
  { ref: 'M906', nombre: 'Perfume Hombre M906', precio: '25€' },

  // --- Línea Mujer (W) ---
  { ref: 'W102', nombre: 'Perfume Mujer W102', precio: '20€' },
  { ref: 'W104', nombre: 'Perfume Mujer W104', precio: '20€' },
  { ref: 'W105', nombre: 'Perfume Mujer W105', precio: '20€' },
  { ref: 'W106', nombre: 'Perfume Mujer W106', precio: '20€' },
  { ref: 'W107', nombre: 'Perfume Mujer W107', precio: '20€' },
  { ref: 'W110', nombre: 'Perfume Mujer W110', precio: '20€' },
  { ref: 'W111', nombre: 'Perfume Mujer W111', precio: '20€' },
  { ref: 'W113', nombre: 'Perfume Mujer W113', precio: '20€' },
  { ref: 'W114', nombre: 'Perfume Mujer W114', precio: '20€' },
  { ref: 'W115', nombre: 'Perfume Mujer W115', precio: '20€' },
  { ref: 'W116', nombre: 'Perfume Mujer W116', precio: '20€' },
  { ref: 'W117', nombre: 'Perfume Mujer W117', precio: '20€' },
  { ref: 'W118', nombre: 'Perfume Mujer W118', precio: '20€' },
  { ref: 'W124', nombre: 'Perfume Mujer W124', precio: '20€' },
  { ref: 'W127', nombre: 'Perfume Mujer W127', precio: '20€' },
  { ref: 'W130', nombre: 'Perfume Mujer W130', precio: '20€' },
  { ref: 'W137', nombre: 'Perfume Mujer W137', precio: '20€' },
  { ref: 'W138', nombre: 'Perfume Mujer W138', precio: '20€' },
  { ref: 'W141', nombre: 'Perfume Mujer W141', precio: '20€' },
  { ref: 'W142', nombre: 'Perfume Mujer W142', precio: '20€' },
  { ref: 'W143', nombre: 'Perfume Mujer W143', precio: '20€' },
  { ref: 'W144', nombre: 'Perfume Mujer W144', precio: '20€' },
  { ref: 'W145', nombre: 'Perfume Mujer W145', precio: '20€' },
  { ref: 'W148', nombre: 'Perfume Mujer W148', precio: '20€' },
  { ref: 'W149', nombre: 'Perfume Mujer W149', precio: '20€' },
  { ref: 'W150', nombre: 'Perfume Mujer W150', precio: '20€' },
  { ref: 'W151', nombre: 'Perfume Mujer W151', precio: '20€' },
  { ref: 'W153', nombre: 'Perfume Mujer W153', precio: '20€' },
  { ref: 'W156', nombre: 'Perfume Mujer W156', precio: '20€' },
  { ref: 'W157', nombre: 'Perfume Mujer W157', precio: '20€' },
  { ref: 'W158', nombre: 'Perfume Mujer W158', precio: '20€' },
  { ref: 'W168', nombre: 'Perfume Mujer W168', precio: '20€' },
  { ref: 'W171', nombre: 'Perfume Mujer W171', precio: '20€' },
  { ref: 'W172', nombre: 'Perfume Mujer W172', precio: '20€' },
  { ref: 'W174', nombre: 'Perfume Mujer W174', precio: '20€' },
  { ref: 'W175', nombre: 'Perfume Mujer W175', precio: '20€' },
  { ref: 'W176', nombre: 'Perfume Mujer W176', precio: '20€' },
  { ref: 'W177', nombre: 'Perfume Mujer W177', precio: '20€' },
  { ref: 'W178', nombre: 'Perfume Mujer W178', precio: '20€' },
  { ref: 'W179', nombre: 'Perfume Mujer W179', precio: '20€' },
  { ref: 'W181', nombre: 'Perfume Mujer W181', precio: '20€' },
  { ref: 'W182', nombre: 'Perfume Mujer W182', precio: '20€' },
  { ref: 'W183', nombre: 'Perfume Mujer W183', precio: '20€' },
  { ref: 'W184', nombre: 'Perfume Mujer W184', precio: '20€' },
  { ref: 'W185', nombre: 'Perfume Mujer W185', precio: '20€' },
  { ref: 'W186', nombre: 'Perfume Mujer W186', precio: '20€' },
  { ref: 'W187', nombre: 'Perfume Mujer W187', precio: '20€' },
  { ref: 'W188', nombre: 'Perfume Mujer W188', precio: '20€' },
  { ref: 'W189', nombre: 'Perfume Mujer W189', precio: '20€' },
  { ref: 'W190', nombre: 'Perfume Mujer W190', precio: '20€' },
  { ref: 'W191', nombre: 'Perfume Mujer W191', precio: '20€' },
  { ref: 'W192', nombre: 'Perfume Mujer W192', precio: '20€' },
  { ref: 'W193', nombre: 'Perfume Mujer W193', precio: '20€' },
  { ref: 'W194', nombre: 'Perfume Mujer W194', precio: '20€' },
  { ref: 'W195', nombre: 'Perfume Mujer W195', precio: '20€' },
  { ref: 'W196', nombre: 'Perfume Mujer W196', precio: '20€' },
  { ref: 'W197', nombre: 'Perfume Mujer W197', precio: '20€' },
  { ref: 'W198', nombre: 'Perfume Mujer W198', precio: '20€' },
  { ref: 'W199', nombre: 'Perfume Mujer W199', precio: '20€' },
  { ref: 'W200', nombre: 'Perfume Mujer W200', precio: '20€' },
  { ref: 'W201', nombre: 'Perfume Mujer W201', precio: '20€' },
  { ref: 'W202', nombre: 'Perfume Mujer W202', precio: '20€' },
  { ref: 'W203', nombre: 'Perfume Mujer W203', precio: '20€' },
  { ref: 'W204', nombre: 'Perfume Mujer W204', precio: '20€' },
  { ref: 'W209', nombre: 'Perfume Mujer W209', precio: '20€' },
  { ref: 'W210', nombre: 'Perfume Mujer W210', precio: '20€' },
  { ref: 'W211', nombre: 'Perfume Mujer W211', precio: '20€' },
  { ref: 'W901', nombre: 'Perfume Mujer W901', precio: '25€' },
  { ref: 'W903', nombre: 'Perfume Mujer W903', precio: '25€' },
  { ref: 'W904', nombre: 'Perfume Mujer W904', precio: '25€' },
  { ref: 'W909', nombre: 'Perfume Mujer W909', precio: '25€' },
  { ref: 'W910', nombre: 'Perfume Mujer W910', precio: '25€' },
  { ref: 'W911', nombre: 'Perfume Mujer W911', precio: '25€' }
];

// ==========================================
// FUNCIÓN AUTOMÁTICA DE IMÁGENES
// ==========================================
const IMAGEN_POR_DEFECTO =
  'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 120 120%22>' +
  '<rect width=%22120%22 height=%22120%22 fill=%22%23f0f0f0%22/>' +
  '<text x=%2250%%22 y=%2252%%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 ' +
  'fill=%22%23999%22 font-family=%22sans-serif%22 font-size=%2214%22>Sin foto</text></svg>';

function obtenerImagenProducto(referencia) {
  if (!referencia) return IMAGEN_POR_DEFECTO;
  const refLimpia = String(referencia).trim().toUpperCase();
  return `${BASE_URL_IMAGENES}${refLimpia}.png`;
}

// ==========================================
// MOSTRAR PRODUCTOS EN PANTALLA
// ==========================================
const contenedorCatalogo = document.getElementById('catalogo');
const buscador = document.getElementById('buscador');

function renderizarProductos(lista) {
  contenedorCatalogo.innerHTML = '';

  if (lista.length === 0) {
    contenedorCatalogo.innerHTML =
      '<p style="grid-column: 1 / -1; text-align: center; color: #666;">No se encontraron perfumes.</p>';
    return;
  }

  lista.forEach((producto) => {
    const tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta';

    const rutaImg = obtenerImagenProducto(producto.ref);

    tarjeta.innerHTML = `
      <img
        src="${rutaImg}"
        alt="${producto.nombre || producto.ref}"
        loading="lazy"
        onerror="this.onerror=null; this.src='${IMAGEN_POR_DEFECTO}';"
      >
      <div class="ref">${producto.ref}</div>
      <div class="nombre">${producto.nombre || ''}</div>
      <div class="precio">${producto.precio || ''}</div>
    `;

    contenedorCatalogo.appendChild(tarjeta);
  });
}

// Filtro del buscador
if (buscador) {
  buscador.addEventListener('input', (e) => {
    const texto = e.target.value.trim().toLowerCase();
    const filtrados = productos.filter(
      (p) =>
        p.ref.toLowerCase().includes(texto) ||
        (p.nombre && p.nombre.toLowerCase().includes(texto))
    );
    renderizarProductos(filtrados);
  });
}

// Carga inicial
renderizarProductos(productos);
