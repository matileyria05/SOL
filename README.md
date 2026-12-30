# Web pública de REMAX SOL

Sitio de la oficina para clientes y futuros agentes: propiedades (enlace al portal REMAX), pedido de ACM (análisis comparativo de mercado; en REMAX no se habla de tasaciones ni se ofrecen sin cargo), sumate como agente, equipo y contacto. Es HTML estático, sin paso de compilación, y se publica en Cloudflare Pages. La intranet de agentes está en el repositorio `intranet-sol`.

## Archivos

| Archivo | Qué tiene |
|---|---|
| `datos.js` | **Los datos de la oficina**: dirección, teléfono, WhatsApp, mail, Instagram, horario, enlace a remax.com.ar y el equipo. Lo que está en `null` se ve como "A confirmar". |
| `index.html` | Los textos y las secciones. |
| `estilos.css` | Diseño, con la paleta y la tipografía del manual de marca REMAX. |
| `app.js` | Completa los datos en la página y arma los mensajes de los formularios. |
| `img/` | El sol de la oficina y, más adelante, el logo oficial y las fotos del equipo (`img/equipo/`). |
| `_headers` | Encabezados de seguridad para Cloudflare. |

## Formularios

Los formularios de ACM, de búsqueda ("Decinos qué buscás", en Propiedades) y de agentes no guardan datos en ningún servidor: arman el mensaje y lo abren en el WhatsApp de la oficina (o en el mail, si no hay WhatsApp cargado). La persona lo envía desde su teléfono.

## Antes de publicar con dominio propio

El manual de marca pide que la portada de todo sitio REMAX muestre el nombre de la oficina, su dirección, teléfono y mail, y la leyenda de independencia. Completar en `datos.js` por lo menos `direccion`, `telefono`, `mail`, `whatsapp` y `portalRemax`, y agregar el logo oficial cuando RAU lo entregue.

## Aprobación de RAU (diciembre de 2026)

RAU pide revisar y aprobar la web de cada oficina **antes** de que se publique abiertamente. Mientras tanto:

- **No se indexa:** `_headers` manda `X-Robots-Tag: noindex` en todas las páginas. Cuando RAU apruebe, borrar esa línea y pedir en Google Search Console que se vuelva a indexar.
- **Queda privada (desde el 3/12/2026):** en Cloudflare Zero Trust → Controles de acceso → Aplicaciones está la aplicación autoalojada **"Web SOL (revisión RAU)"**, con los destinos `remax-sol.com.ar`, `www.remax-sol.com.ar`, `remax-sol.pages.dev` y `*.remax-sol.pages.dev`. Usa dos políticas reutilizables: **"Agentes SOL"** (la misma de la intranet) y **"Revisores RAU"** (`marco@remax.com.ar`, `silvina@remax.com.ar` y `matias@remax.com.ar`). Se entra con un código que llega por mail. Cuando RAU apruebe, borrar la aplicación (y, si ya no se usa, la política "Revisores RAU").
- **Se pide la aprobación** mandando el enlace a esos tres mails, **siempre con copia a Gestión de RAU (gestion@remax.com.ar)**, que es quien da el OK principal. Lo que revisan: logo de la oficina actualizado a la imagen 2026, REMAX sin barra, y en la portada dirección, teléfono, mail, datos completos del corredor responsable y el disclaimer legal vigente.

Google: el 16/12/2026 se verificó el dominio en Google Search Console (cuenta matileyria05@gmail.com, registro TXT `google-site-verification=EQ1…` en el DNS de Cloudflare: no borrarlo), se reenvió `sitemap.xml` y se pidió indexar la portada.

Aprobación: el 15/12/2026 RAU dio el OK y se abrió al público (se sacó el `noindex` de `_headers` y se borró la aplicación de Cloudflare Access). Por sugerencia de RAU, en la portada quedó solo el globo (`img/globo.svg`, recortado del logo oficial); el logo completo sigue en el encabezado.

Observaciones de RAU del 14/12/2026 y qué se cambió: "no aparece el globo" (el logo oficial ahora se ve más grande en el encabezado y, en escritorio, también en la portada, con el globo a la vista); "el sol tiene mucha presencia" (se sacó de la portada y de la imagen para compartir: queda solo como ícono de la pestaña); "la colorimetría no coincide con el manual" (se reemplazaron los grises que no son de la paleta por colores del manual).

Requisitos del manual de RAU que ya cumple: no tiene buscador propio (el botón de propiedades lleva al listado de la oficina en www.remax.com.ar), tiene enlace a www.remax.com.ar, muestra el corredor y su matrícula, el disclaimer legal y la leyenda de independencia. Falta el logo oficial 2026 con el nombre de la oficina.

## Cómo quedó publicada (noviembre de 2026)

- **Dirección:** [remax-sol.pages.dev](https://remax-sol.pages.dev), proyecto de Cloudflare Pages `remax-sol`, conectado a la rama `main` de este repositorio. Cada cambio que se sube se publica solo.
- **Dominio:** `remax-sol.com.ar`, agregado a la misma cuenta de Cloudflare y delegado desde NIC Argentina a `gloria.ns.cloudflare.com` y `kaiser.ns.cloudflare.com`. Se conecta en el proyecto, en *Dominios personalizados* (`remax-sol.com.ar` y `www.remax-sol.com.ar`).

- **Mail:** el oficial es `sol@remax.com.ar` (casilla de Gmail que dio RAU). `info@remax-sol.com.ar` existe como reenvío: en Cloudflare, Email Routing de `remax-sol.com.ar`, una regla manda todo lo que llega a `info@` a `sol@remax.com.ar`. Para cambiar el destino: agregar y verificar la dirección nueva en *Dirección de destino*, borrar la regla de `info` y crearla de nuevo (las reglas no se editan, se eliminan y se crean). Con el mismo sistema funcionan los mails de áreas que usa la intranet: `recepcion`, `administracion`, `altas`, `acm`, `legales`, `legales-externo`, `contable`, `proveedores` y `requerimientosuif` (todos `@remax-sol.com.ar`). Por ahora todos van a `sol@remax.com.ar`; cuando un área tenga responsable con mail propio, se redirige su regla. Son solo para recibir: las respuestas salen de la casilla de quien contesta. El staff también puede tener su dirección propia (`nombre@remax-sol.com.ar`), creada igual y reenviada a su casilla personal: la persona tiene que confirmar el mail de verificación de Cloudflare.
- **Google Search Console:** propiedad de dominio `remax-sol.com.ar`, a nombre de `sol@remax.com.ar`, verificada con un registro TXT `google-site-verification=…` en el DNS de Cloudflare. **No borrar ese registro** (ni el TXT `v=spf1…` del reenvío de mails). Se envió el mapa del sitio con la dirección completa `https://remax-sol.com.ar/sitemap.xml`. Si se agregan páginas, sumarlas a `sitemap.xml`.

## Publicar en Cloudflare Pages (una sola vez)

1. En [dash.cloudflare.com](https://dash.cloudflare.com): Workers & Pages → Create → *Continúa en Pages* (el flujo de Pages, no el de Workers) → *Import an existing Git repository* → elegir el repositorio `SOL`.
2. Framework preset: *None*. Build command: vacío. Build output directory: `/`.
3. *Save and Deploy*. Queda en `sol-xxx.pages.dev`; cada cambio que se sube a `main` se publica solo.
4. Dominio propio: `remax-sol.com.ar` (registrado en NIC Argentina). Delegarlo a Cloudflare y sumarlo en Custom domains.
