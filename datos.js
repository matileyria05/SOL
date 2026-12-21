// Datos de la oficina que usa toda la web.
// Lo que todavía no se sabe queda en null: la página lo muestra resaltado
// como "a confirmar". Antes de publicar con dominio propio, completar todo.
window.SOL = {
  nombre: "REMAX SOL",
  // Logo oficial de la oficina (REMAX con el globo + SOL), tal como lo manda RAU, para fondo claro.
  // Ej.: "img/logo-oficina.svg". Mientras esté en null, el encabezado muestra el nombre en texto plano.
  logo: "img/logo-oficina.svg",
  direccion: "Av. América 256, Sáenz Peña",
  telefono: "11 2476-2182",
  telefonoLink: "+5491124762182", // para llamar tocando el número: +54 9 y el número sin 0 ni 15
  whatsapp: "5491124762182", // solo números, con 549 y característica
  mail: "sol@remax.com.ar",   // casilla oficial que dio RAU; info@remax-sol.com.ar se reenvía ahí
  instagram: "remaxsol.argentina", // usuario sin @
  horario: "Lunes a viernes de 9:30 a 19 h. Sábados de 10 a 13 h.",
  portalRemax: null,      // "https://www.remax.com.ar/sol" cuando RAU la active (hasta entonces el botón no se muestra)
  mapa: "https://www.google.com/maps/search/?api=1&query=Av.+Am%C3%A9rica+256,+S%C3%A1enz+Pe%C3%B1a,+Buenos+Aires",
  martillero: "Lucas Leyría",
  matricula: "CSM 3040",
  corredorCaba: "Ricardo Alejandro Portal", // corredor para operaciones en la Ciudad de Buenos Aires
  matriculaCaba: "CUCICBA 8479",

  // Staff: se muestra en "Equipo", arriba de los agentes. Foto opcional (ruta dentro de img/equipo/).
  // { nombre: "Nombre Apellido", rol: "Agente inmobiliario", foto: "img/equipo/nombre.jpg" }
  equipo: [
    { nombre: "Lucas Leyría", rol: "Broker, martillero y corredor público" },
    { nombre: "Fernando Neri", rol: "Manager: responsabilidad organizacional y reclutamiento" },
    { nombre: "Amneris Diaz", rol: "Legales: abogada, escribana y coach legal inmobiliaria" },
    { nombre: "Matías Leyría", rol: "Contables, asesoramiento, contenidos e internet" },
    { nombre: "Ana María Rizzi", rol: "Recepción y organización" }
  ],

  // Agentes: se muestran debajo del staff, en orden alfabético por apellido. Fotos solo con permiso de cada persona.
  agentes: [
    { nombre: "Federico Alfonso", rol: "Agente inmobiliario", foto: "img/equipo/federico-alfonso.jpg" },
    { nombre: "Martín Assad", rol: "Agente inmobiliario", foto: "img/equipo/martin-assad.jpg" },
    { nombre: "Juan José Casaglia", rol: "Agente inmobiliario", foto: "img/equipo/juan-jose-casaglia.jpg" },
    { nombre: "Matías Ferraro", rol: "Agente inmobiliario", foto: "img/equipo/matias-ferraro.jpg" },
    { nombre: "Florencia Fontana", rol: "Agente inmobiliario", foto: "img/equipo/florencia-fontana.jpg" },
    { nombre: "Mateo Gómez", rol: "Agente inmobiliario", foto: "img/equipo/mateo-gomez.jpg" },
    { nombre: "Juan Iozzolino", rol: "Agente inmobiliario", foto: "img/equipo/juan-iozzolino.jpg" },
    { nombre: "Gastón Petrola", rol: "Agente inmobiliario", foto: "img/equipo/gaston-petrola.jpg" },
    { nombre: "Pablo Petrola", rol: "Agente inmobiliario", foto: "img/equipo/pablo-petrola.jpg" },
    { nombre: "Mariano Prieto", rol: "Agente inmobiliario", foto: "img/equipo/mariano-prieto.jpg" },
    { nombre: "Matías Rizzi", rol: "Agente inmobiliario", foto: "img/equipo/matias-rizzi.jpg" },
    { nombre: "Silvina Sanabria", rol: "Agente inmobiliario", foto: "img/equipo/silvina-sanabria.jpg" }
  ]
};
