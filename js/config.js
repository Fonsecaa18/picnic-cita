window.CONFIG = {
  frases: [
    "Te amo",
    "My love",
    "Eres preciosa",
    "Me encantas",
    "Amor de mi vida",
    "Tú & yo",
    "Mi persona favorita",
    "Contigo, siempre",
    "Eres mi luna",
    "Mi corazón es tuyo"
  ],

  fotos: {
    carpeta: "assets/photos/",
    prefijo: "foto-",
    total: 21,
    extension: "jpeg"
  },

  evento: {
    fechaISO: "2026-12-27",
    fechaTexto: "Domingo 27 de diciembre de 2026",
    horaInicio: "14:00",
    duracionHoras: 3,
    lugar: "Parque Simón Bolívar",
    zonaHoraria: "America/Bogota"
  },

  envio: {
    endpoint: "https://api.web3forms.com/submit",
    accessKey: "PEGA_AQUI_TU_LLAVE",
    whatsapp: ""
  },

  colores: [
    { nombre: "Rojo fresa",        hex: "#e0314b" },
    { nombre: "Naranja mandarina", hex: "#ff8c1a" },
    { nombre: "Amarillo limón",    hex: "#ffd93b" },
    { nombre: "Verde kiwi",        hex: "#7ac943" },
    { nombre: "Verde oliva",       hex: "#3f7a3a" },
    { nombre: "Azul arándano",     hex: "#3b5bdb" },
    { nombre: "Morado uva",        hex: "#7b2cbf" },
    { nombre: "Rosa sandía",       hex: "#ff6f91" },
    { nombre: "Blanco coco",       hex: "#f5f0e6" },
    { nombre: "Café chocolate",    hex: "#6b3e26" },
    { nombre: "Beige pan",         hex: "#d9b27c" },
    { nombre: "Durazno",           hex: "#ffb38a" }
  ],

  personajes: [
    { nombre: "Snoopy", archivo: "snoopy.png", escena: "bienvenida", animacion: "flotar", retraso: 0.9,
      pos: { left: "5%", bottom: "14%" }, posMovil: { left: "1%", bottom: "17%" } },
    { nombre: "Bubble", archivo: "bubble.png", escena: "bienvenida", animacion: "rebotar", retraso: 1.3,
      pos: { right: "6%", top: "12%" }, posMovil: { right: "3%", top: "4%" } },

    { nombre: "Bubble", archivo: "bubble.png", escena: "invitacion", animacion: "flotar", retraso: 1,
      pos: { right: "4%", bottom: "12%" }, posMovil: { right: "1%", bottom: "15%" } },

    { nombre: "Snoopy", archivo: "snoopy.png", escena: "picnic", animacion: "balanceo", retraso: 0.8,
      pos: { left: "4%", bottom: "12%" }, posMovil: { left: "1%", bottom: "15%" } },
    { nombre: "Bubble", archivo: "bubble.png", escena: "picnic", animacion: "rebotar", retraso: 1.2,
      pos: { right: "5%", top: "12%" }, posMovil: { right: "2%", top: "4%" } },

    { nombre: "Snoopy", archivo: "snoopy.png", escena: "despedida", animacion: "balanceo", retraso: 0.8,
      tam: "clamp(100px, 22vw, 210px)",
      pos: { left: "10%", bottom: "16%" }, posMovil: { left: "4%", bottom: "14%" } },
    { nombre: "Bubble", archivo: "bubble.png", escena: "despedida", animacion: "rebotar", retraso: 1.2,
      tam: "clamp(90px, 20vw, 190px)",
      pos: { right: "10%", top: "16%" }, posMovil: { right: "4%", top: "8%" } }
  ]
};