# Web pública de REMAX SOL

Sitio de la oficina para clientes y futuros agentes: propiedades (enlace al portal REMAX), pedido de tasación, sumate como agente, equipo y contacto. Es HTML estático, sin paso de compilación, y se publica en Cloudflare Pages. La intranet de agentes está en el repositorio `intranet-sol`.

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

Los formularios de tasación y de agentes no guardan datos en ningún servidor: arman el mensaje y lo abren en el WhatsApp de la oficina (o en el mail, si no hay WhatsApp cargado). La persona lo envía desde su teléfono.

## Antes de publicar con dominio propio

El manual de marca pide que la portada de todo sitio REMAX muestre el nombre de la oficina, su dirección, teléfono y mail, y la leyenda de independencia. Completar en `datos.js` por lo menos `direccion`, `telefono`, `mail`, `whatsapp` y `portalRemax`, y agregar el logo oficial cuando RAU lo entregue.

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
