(function () {
  "use strict";

  const lista = (window.CONFIG && window.CONFIG.personajes) || [];
  const creados = [];

  function aplicarPosicion(cont, c) {
    const movil = window.innerWidth < 640;
    const pos = (movil && c.posMovil) ? c.posMovil : (c.pos || {});
    ["left", "right", "top", "bottom"].forEach((lado) => {
      cont.style[lado] = pos[lado] || "";
    });
  }

  function crear(c) {
    const escena = document.getElementById(c.escena);
    if (!escena) return;

    const cont = document.createElement("div");
    cont.className = "personaje";
    if (c.tam) cont.style.setProperty("--tam", c.tam);
    cont.style.setProperty("--retraso", (c.retraso != null ? c.retraso : 0.6) + "s");

    const salto = document.createElement("span");
    salto.className = "personaje__salto";

    const img = document.createElement("img");
    img.className = "personaje__img anim-" + (c.animacion || "flotar") + (c.voltear ? " volteado" : "");
    img.src = "assets/characters/" + c.archivo;
    img.alt = "";
    img.draggable = false;
    img.addEventListener("error", () => cont.remove());

    salto.appendChild(img);
    cont.appendChild(salto);

    cont.addEventListener("pointerdown", () => {
      cont.classList.remove("salta");
      void cont.offsetWidth;
      cont.classList.add("salta");
    });
    cont.addEventListener("animationend", (e) => {
      if (e.animationName === "salto") cont.classList.remove("salta");
    });

    aplicarPosicion(cont, c);
    escena.appendChild(cont);
    creados.push({ cont, c });
  }

  function iniciar() {
    lista.forEach(crear);
  }

  function reposicionar() {
    creados.forEach(({ cont, c }) => aplicarPosicion(cont, c));
  }

  window.Personajes = { iniciar, reposicionar };
})();