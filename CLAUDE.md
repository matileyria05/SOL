# Web pública de REMAX SOL: guía para trabajar en este repositorio

Sitio público de REMAX SOL. Lo administra el equipo de la oficina desde el chat con Claude. La estructura y la publicación están en `README.md`. La intranet de agentes es el repositorio `intranet-sol`; las reglas de marca están en su `MARCA.md`.

## Para hacer un cambio
1. Datos de la oficina y equipo: `datos.js`. Textos: `index.html`. Diseño: `estilos.css`.
2. Revisar la página en un navegador, en escritorio y en celular, sin errores en la consola.
3. Commit y push a `main`. Cloudflare Pages publica solo.

## Marca
Cumplir el manual de marca de REMAX (resumen en `intranet-sol/MARCA.md`): REMAX sin barra; REMAX solo lleva ® una vez por pieza, "REMAX SOL" nunca; no imitar el logo con una tipografía (archivo oficial o nombre en texto plano); solo colores de la paleta; Montserrat en la web; el sol va en rojo primario, separado del nombre y con poca presencia (RAU pidió que no compita con el logo: hoy es solo el ícono de la pestaña). En la portada va solo el globo (isologo), como sugirió RAU. La portada muestra nombre, dirección, teléfono, mail, el corredor responsable con su matrícula (y el de CABA), el disclaimer legal de RAU, un enlace a www.remax.com.ar y "Cada oficina es de propiedad y gestión independiente." Antes de abrirla al público, RAU la tiene que aprobar (ver README). Todo mail a RAU va con copia a gestion@remax.com.ar.

## Contenido
- Español rioplatense con voseo, tono cercano y claro.
- Broker y martillero responsable: Lucas Leyría, matrícula CSM 3040. Oficina: Av. América 256, Sáenz Peña. Teléfono y WhatsApp: 11 3597-6731. Mail oficial: sol@remax.com.ar (casilla de Gmail que dio RAU). info@remax-sol.com.ar se reenvía a esa casilla con Email Routing de Cloudflare. Página en el portal: www.remax.com.ar/sol, inactiva hasta que terminen los trámites del colegio.
- Los datos que no se conocen quedan en `null` en `datos.js`: se ven como "A confirmar", salvo los opcionales (como Instagram), que se ocultan.
- No publicar datos personales de clientes ni de terceros. Fotos del equipo solo con permiso de cada persona.
