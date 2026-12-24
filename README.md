# ESSENS — tienda online inicial

## Qué incluye
- Catálogo dividido en Perfumería y Cosmética.
- Búsqueda por nombre o referencia, filtros y ordenación.
- Favoritos y carrito guardados en el navegador.
- Pedido preparado para compartir en WhatsApp. El cliente elige el contacto y pulsa enviar.
- Diseño responsive con rosa empolvado, marfil, dorado champán y negro suave.

## Publicación en GitHub Pages
1. Crea un repositorio llamado `essens` en tu cuenta de GitHub.
2. Sube el contenido de esta carpeta a la raíz del repositorio.
3. En Settings → Pages, selecciona Deploy from a branch, rama `main` y carpeta `/ (root)`.
4. Guarda. GitHub mostrará la dirección pública de la web.

## Editar productos
Edita `data/products.json`. Cada producto tiene:
- `id`: identificador único.
- `name`: nombre visible.
- `reference`: referencia del catálogo.
- `section`: `perfumeria` o `cosmetica`.
- `category`: categoría visible.
- `price`: precio numérico en euros.
- `size`: tamaño o formato.
- `description`: descripción.
- `image`: ruta de la foto, por ejemplo `assets/foto.jpg`.
- `available` y `featured`: disponibilidad y destacado.

Para añadir fotos, coloca los archivos en `assets/` y escribe su ruta en el campo `image`.

## Importante sobre la administración
Esta primera versión es estática. GitHub Pages no proporciona autenticación ni una base de datos privada. Los cambios se hacen editando el JSON y las imágenes desde GitHub con tu cuenta. No introduzcas contraseñas en `app.js` ni en otros archivos públicos. Un panel privado visual requiere añadir un CMS o backend con autenticación segura.

## Catálogo
Los productos incluidos son una pequeña muestra inicial basada en los datos localizados de los PDF. Antes de publicar, completa y verifica el catálogo íntegro, especialmente referencias, fotos, precios y disponibilidad. Los artículos con precio marcado como “consultar” en el PDF deben gestionarse como consulta y no como precio fijo.
