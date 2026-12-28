# Armala en Grande

Blog en español con artículos enfocados en preguntas concretas sobre juegos y productos para reuniones. La portada enumera cada guía y cada artículo tiene una URL propia para compartir o usar como destino de un anuncio.

## Desarrollo y publicación

Abre `index.html` en un navegador o sirve la carpeta con cualquier servidor estático. No se necesitan dependencias ni un paso de compilación. Vercel puede desplegar el sitio directamente desde la raíz del repositorio; cada página dentro de `blog/` se publica en su propia ruta.

## Crear un artículo

1. Crea una carpeta en `blog/` con un slug descriptivo, por ejemplo `blog/como-jugar-hitster/`.
2. Copia una página existente, como `blog/que-es-hitster/index.html`, y edita el título, descripción, encabezados, texto, navegación y enlaces relacionados.
3. Agrega una tarjeta para esa ruta en `index.html`, dentro de `#articulos`.
4. Verifica los enlaces locales y publica los cambios en la rama conectada a Vercel.

Escribe un artículo para una pregunta específica y usa un título, una descripción y una llamada a la acción relevantes para ese tema. Los artículos actuales incluyen “¿Qué es Hitster?”, “¿Dónde comprar Hitster?” y “¿Qué versión de Hitster elegir?”.

## Configurar el enlace de afiliado

Los botones de compra apuntan a una búsqueda de muestra de Hitster en Mercado Libre México, sin seguimiento de afiliado. Antes de publicar tus anuncios, sustituye la URL en los enlaces `data-product-link` dentro de los artículos por tu enlace de afiliado y usa el sitio regional correspondiente a tu mercado. Conserva `rel="sponsored noopener noreferrer"` y muestra la divulgación de afiliado al lector.
