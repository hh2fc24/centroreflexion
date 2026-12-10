# Contenido editable desde Atlas

Desde el 10-12-2026 el equipo del CRC edita en **atlascrm.geimser.cl/cliente/sitio** (sitio «Centro de Reflexiones Críticas» en Atlas). El sitio lo lee en `lib/server/publicSite.ts`, encima del contenido del repo; si Atlas no está configurado (`ATLAS_SITIO_LLAVE`) o no responde, se usa el contenido del repo y el sitio no cambia.

## Portada (`/`)

| Sección del sitio | En Atlas | Campos | Estado |
|---|---|---|---|
| Hero (`legacy.hero`) | Portada (fija) | antetítulo = insignia («prefijo · destacado», se corta en el primer « · »), título + parte destacada, bajada, 2 botones | conectado |
| Servicios (`legacy.servicesPreview`) | Servicios | tarjetas: nombre, descripción, botón (texto y destino). El tono sale del orden | conectado (oculta hoy) |
| Lo más reciente (`legacy.latestArticles`) | Sección especial `ultimas-columnas` | título y enlace «Ver todas»; las columnas salen de la colección | conectado |
| Directores (`legacy.founders`) | Equipo | título; por persona: nombre, cargo, descripción, foto, enlace | conectado (oculta hoy) |
| Entrevistas (`legacy.interviews`) | Sección especial `entrevistas` | antetítulo, título, bajada | conectado (oculta hoy) |
| Testimonios (`legacy.testimonials`) | Testimonios | título, bajada; por testimonio: cita, nombre, categoría | conectado (oculta: ninguno autorizado aún; al mostrarla en Atlas se publican) |

El orden y qué secciones se muestran también vienen de Atlas. SEO de la portada: título y descripción.

## Datos del negocio (pie y WhatsApp)

Instagram, YouTube, LinkedIn, WhatsApp (el mensaje inicial queda en el código), correo y ubicación.

## Colecciones

| Colección | Ruta | Origen anterior |
|---|---|---|
| Columnas (`columnas`) | `/pensamiento-critico/<dirección>` | `lib/articles.json` → `columns` (37) |
| Reseñas (`resenas`) | `/critica/<dirección>` | `lib/articles.json` → `reviews` (2) |

La dirección de cada artículo es su `id` de siempre. Fechas como «05 Ago 2026»; «La libertad» se muestra «Noviembre 2021» (solo se conoce el mes).

## Fuera del editor (siguen en el repo)

- Trabajos académicos (`academic`): notas al pie, autores con ORCID y datos de revista; no caben en el formato de artículo.
- Bandas fijas de la portada: puertas de entrada, manifiesto, columna destacada, entrevista de PAUTA, libros, seminario, declaración pública, cierre del equipo.
- Menú, nombre y columnas de enlaces del pie, integraciones (Analytics, Pixel), el resto de las páginas.
- `/admin` sigue para lo anterior; en la portada, el contacto y las columnas muestra un aviso de que ahora se editan en Atlas.
