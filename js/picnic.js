(function () {
  "use strict";

  const colores = (window.CONFIG && window.CONFIG.colores) || [];
  const MAX = 5;
  const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const paleta = document.getElementById("paleta");
  const platosEl = document.getElementById("platos");
  const btnConfirmar = document.getElementById("btn-confirmar");
  const btnCambiar = document.getElementById("btn-cambiar");
  const btnEnviar = document.getElementById("btn-enviar-colores");
  const vistaEleccion = document.getElementById("picnic-eleccion");
  const vistaListo = document.getElementById("picnic-listo");
  const contElegidos = document.getElementById("elegidos");

  let elegidos = [];
  let confirmado = false;
  const muestras = [];
  const platos = [];

  function crearPaleta() {
    colores.forEach((c, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "muestra";
      b.style.setProperty("--c", c.hex);
      b.style.setProperty("--d", (i * 0.35).toFixed(2) + "s");
      b.setAttribute("aria-label", c.nombre);
      b.setAttribute("aria-pressed", "false");
      b.title = c.nombre;
      b.addEventListener("click", () => alternar(i));
      paleta.appendChild(b);
      muestras.push(b);
    });
  }

  function crearPlatos() {
    for (let k = 0; k < MAX; k++) {
      const p = document.createElement("button");
      p.type = "button";
      p.className = "plato";
      p.addEventListener("click", () => quitarPlato(k));
      platosEl.appendChild(p);
      platos.push(p);
    }
  }

  function pintar(llegando) {
    muestras.forEach((m, i) => {
      const on = elegidos.includes(i);
      m.classList.toggle("elegido", on);
      m.setAttribute("aria-pressed", String(on));
    });
    platos.forEach((p, k) => {
      const i = elegidos[k];
      const lleno = i !== undefined;
      p.classList.toggle("lleno", lleno);
      p.classList.toggle("llegando", k === llegando);
      if (lleno) {
        p.style.setProperty("--c", colores[i].hex);
        p.setAttribute("aria-label", `Plato ${k + 1}: ${colores[i].nombre}. Tocar para quitar`);
      } else {
        p.style.removeProperty("--c");
        p.setAttribute("aria-label", `Plato ${k + 1} vacío`);
      }
    });
    const completo = elegidos.length === MAX;
    btnConfirmar.disabled = !completo;
    btnConfirmar.classList.toggle("lista", completo);
  }

  function sacudir(el) {
    el.classList.remove("sacude");
    void el.offsetWidth;
    el.classList.add("sacude");
    setTimeout(() => el.classList.remove("sacude"), 500);
  }

  function volar(desde, hasta, color, fin) {
    const a = desde.getBoundingClientRect();
    const b = hasta.getBoundingClientRect();
    const d = document.createElement("div");
    d.className = "volador";
    d.style.width = a.width + "px";
    d.style.height = a.height + "px";
    d.style.setProperty("--c", color);
    document.body.appendChild(d);
    if (!d.animate) { d.remove(); fin(); return; }
    const escala = b.width / a.width;
    const anim = d.animate([
      { transform: `translate(${a.left}px, ${a.top}px) scale(1)` },
      { transform: `translate(${b.left}px, ${b.top - 36}px) scale(${escala * 1.15})`, offset: 0.6 },
      { transform: `translate(${b.left}px, ${b.top}px) scale(${escala})` }
    ], { duration: 560, easing: "cubic-bezier(.3,.7,.3,1)", fill: "forwards" });
    anim.onfinish = () => { d.remove(); fin(); };
  }

  function alternar(i) {
    if (confirmado) return;
    const pos = elegidos.indexOf(i);
    if (pos !== -1) {
      elegidos.splice(pos, 1);
      pintar();
      return;
    }
    if (elegidos.length >= MAX) {
      sacudir(muestras[i]);
      return;
    }
    elegidos.push(i);
    const k = elegidos.length - 1;
    if (reducir) { pintar(); return; }
    pintar(k);
    volar(muestras[i], platos[k], colores[i].hex, () => {
      platos[k].classList.remove("llegando");
      platos[k].classList.add("pop");
      setTimeout(() => platos[k].classList.remove("pop"), 500);
    });
  }

  function quitarPlato(k) {
    if (confirmado || elegidos[k] === undefined) return;
    elegidos.splice(k, 1);
    pintar();
  }

  function confirmar() {
    if (elegidos.length !== MAX) return;
    confirmado = true;
    contElegidos.innerHTML = "";
    elegidos.forEach((i, k) => {
      const c = colores[i];
      const item = document.createElement("div");
      item.className = "elegido-item";
      item.style.setProperty("--c", c.hex);
      item.style.setProperty("--k", k);
      const circulo = document.createElement("div");
      circulo.className = "elegido-color";
      const nombre = document.createElement("span");
      nombre.className = "elegido-nombre";
      nombre.textContent = c.nombre;
      item.append(circulo, nombre);
      contElegidos.appendChild(item);
    });
    vistaEleccion.hidden = true;
    vistaListo.hidden = false;
    window.Navegacion.desbloquear("picnic");

    btnEnviar.hidden = true;
    window.Envio.enviarColores(elegidos.map((i) => colores[i])).then((ok) => {
      btnEnviar.hidden = ok;
    });
  }

  function cambiar() {
    confirmado = false;
    vistaListo.hidden = true;
    vistaEleccion.hidden = false;
    btnEnviar.hidden = true;
    window.Navegacion.bloquear("picnic");
  }

  function iniciar() {
    if (!paleta) return;
    crearPaleta();
    crearPlatos();
    pintar();
    btnConfirmar.addEventListener("click", confirmar);
    btnCambiar.addEventListener("click", cambiar);
    btnEnviar.addEventListener("click", () => window.Envio.abrirWhatsApp(elegidos.map((i) => colores[i])));
  }

  window.Picnic = {
    iniciar,
    elegidos: () => (confirmado ? elegidos.map((i) => colores[i]) : []),
    confirmado: () => confirmado
  };
})();