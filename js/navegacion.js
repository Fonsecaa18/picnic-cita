(function () {
  "use strict";

  const escenas = Array.from(document.querySelectorAll(".escena"));
  const contPuntos = document.getElementById("puntos");
  const estado = document.getElementById("estado");

  let indice = 0;
  const bloqueadas = new Set();
  const oyentes = [];

  function crearPuntos() {
    contPuntos.innerHTML = "";
    escenas.forEach(() => {
      const p = document.createElement("span");
      p.className = "punto";
      contPuntos.appendChild(p);
    });
  }

  function pintar() {
    escenas.forEach((el, i) => {
      const activa = i === indice;
      el.classList.toggle("activa", activa);
      el.inert = !activa;
      el.setAttribute("aria-hidden", String(!activa));
    });
    Array.from(contPuntos.children).forEach((p, i) => p.classList.toggle("activo", i === indice));
    estado.textContent = `Pantalla ${indice + 1} de ${escenas.length}`;
  }

  function ir(nuevo) {
    if (nuevo < 0 || nuevo >= escenas.length || nuevo === indice) return;
    const dir = nuevo > indice ? 1 : -1;
    if (dir === 1 && bloqueadas.has(escenas[indice].id)) return;
    indice = nuevo;
    pintar();
    if (window.Collage) window.Collage.impulsar(dir);
    oyentes.forEach((fn) => fn(indice, escenas[indice].id));
  }

  function iniciar() {
    if (!escenas.length) return;
    crearPuntos();

    document.addEventListener("click", (e) => {
      const boton = e.target.closest("[data-nav]");
      if (!boton) return;
      if (boton.dataset.nav === "siguiente") ir(indice + 1);
      if (boton.dataset.nav === "anterior") ir(indice - 1);
    });

    window.addEventListener("keydown", (e) => {
      if (document.querySelector(".rechazo.visible")) return;
      if (e.key === "ArrowRight") ir(indice + 1);
      if (e.key === "ArrowLeft") ir(indice - 1);
    });
    pintar();
  }

  window.Navegacion = {
    iniciar,
    ir,
    siguiente: () => ir(indice + 1),
    anterior: () => ir(indice - 1),
    bloquear(id) { bloqueadas.add(id); },
    desbloquear(id) { bloqueadas.delete(id); },
    alCambiar(fn) { oyentes.push(fn); }
  };
})();