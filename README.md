# Armala en Grande

Sitio en español con productos propios y guías organizadas por producto o categoría. Cada guía responde una pregunta concreta y puede compartirse o usarse como destino de un anuncio.

## Desarrollo y publicación

Abre `index.html` en un navegador o sirve la carpeta con cualquier servidor estático. No se necesitan dependencias ni un paso de compilación. Cloudflare Pages despliega el repositorio desde la raíz: deja vacío el comando de compilación y usa `.` como directorio de salida. Las rutas antiguas se mantienen en el archivo `_redirects` de la raíz.

## Estructura del contenido

- `index.html`: portada con las secciones de productos.
- `productos/hitster/index.html`: índice de las guías sobre Hitster y un enlace separado al producto propio.
- `productos/hitstermyplaylist/index.html`: página del producto HitsterMyPlaylist, con detalles y acceso al pedido.
- `productos/hitstermyplaylist/comprar/`: pago y formulario para personalizar el producto.
- `blog/por-que-creamos-hitstermyplaylist/index.html`: artículo editorial sobre la idea detrás del producto; no sustituye a su página comercial.
- La portada incluye un espacio genérico para anunciar una próxima sección, sin atribuirle un producto.
- `blog/<slug>/index.html`: una página independiente por artículo.
- El pago de HitsterMyPlaylist usa un enlace alojado; configura su URL de regreso como `https://armalaengrande.com/productos/hitstermyplaylist/comprar/?payment=success` para abrir el formulario de personalización. El formulario prepara un correo manual: el cliente adjunta las fotos y lo envía; después puede ir a `/productos/hitstermyplaylist/comprar/gracias/`. Sustituye el enlace de prueba en `productos/hitstermyplaylist/comprar/index.html` y configura la URL de regreso en el proveedor de pago antes de aceptar pagos reales.
- Las antiguas rutas de producto y compra bajo `/blog/hitstermyplaylist/` redirigen a las nuevas rutas `/productos/hitstermyplaylist/` y `/productos/hitstermyplaylist/comprar/`. El artículo editorial tiene su propia URL para no confundirlo con la ficha comercial.
- Los artículos de compra, precio, versiones, contenido y requisitos están consolidados en `/blog/donde-comprar-hitster/`; la guía de juego está en `/blog/que-es-hitster/`. Sus slugs anteriores redirigen permanentemente a esas páginas.

## Crear una sección o artículo

Para sumar artículos a una sección existente:

1. Crea `blog/<slug-descriptivo>/index.html`.
2. Copia un artículo de esa sección y adapta título, descripción, texto, llamada a la acción y enlaces relacionados.
3. Agrega el artículo al índice de la sección correspondiente, por ejemplo `productos/hitster/index.html`.

Para agregar otra categoría, crea `productos/<slug>/index.html`, agrega una tarjeta a la portada en `index.html` y enlaza allí sus artículos. Mantén una pregunta principal por artículo para que el título, contenido y destino de cualquier anuncio coincidan.

## Enlaces de afiliado

Las búsquedas de muestra de Hitster apuntan a Mercado Libre México y no incluyen seguimiento de afiliado. Antes de promocionar, sustituye sus URL por tus enlaces de afiliado y usa el sitio regional correspondiente. Conserva `rel="sponsored noopener noreferrer"` para enlaces afiliados y muestra claramente la divulgación de afiliado.

Los borradores evitan fijar precios, cantidades de componentes o requisitos tecnológicos que pueden cambiar por edición o región. Verifica esos detalles con la información vigente del fabricante y de la publicación antes de publicar o pautar un anuncio.
