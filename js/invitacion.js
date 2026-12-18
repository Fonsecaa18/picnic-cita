(function () {
  "use strict";

  const ev = (window.CONFIG && window.CONFIG.evento) || {};
  const carta = document.getElementById("carta");
  const btnAceptar = document.getElementById("btn-aceptar");
  const btnRechazar = document.getElementById("btn-rechazar");
  const rechazo = document.getElementById("rechazo");

  const objetivo = { x: -999, y: -999 };
  const actual = { x: -999, y: -999 };
  let activa = false;
  let rafId = null;
  let primera = true;

  function formatoHora(hhmm) {
    const [h, m] = hhmm.split(":").map(Number);
    const sufijo = h >= 12 ? "p. m." : "a. m.";
    const h12 = h % 12 || 12;
    return `${h12}:${String(m).padStart(2, "0")} ${sufijo}`;
  }

  function rellenarDatos() {
    const pendiente = "Se revelará pronto...";
    const valores = {
      fecha: ev.fechaTexto,
      lugar: ev.lugar,
      hora: ev.horaInicio ? formatoHora(ev.horaInicio) : null
    };
    document.querySelectorAll("[data-evento]").forEach((el) => {
      const v = valores[el.dataset.evento];
      el.textContent = v || pendiente;
      el.classList.toggle("pendiente", !v);
    });
  }

  function aplicar() {
    const radio = Math.max(110, Math.min(170, window.innerWidth * 0.28));
    carta.style.setProperty("--lr", radio + "px");
    carta.style.setProperty("--lx", actual.x.toFixed(1) + "px");
    carta.style.setProperty("--ly", actual.y.toFixed(1) + "px");
  }

  function bucle() {
    if (!activa) { rafId = null; return; }
    actual.x += (objetivo.x - actual.x) * 0.2;
    actual.y += (objetivo.y - actual.y) * 0.2;
    aplicar();
    rafId = requestAnimationFrame(bucle);
  }

  function alPuntero(e) {
    if (!activa) return;
    const r = carta.getBoundingClientRect();
    const tactil = e.pointerType !== "mouse";
    objetivo.x = e.clientX - r.left;
    objetivo.y = e.clientY - r.top - (tactil ? 56 : 0);
    if (primera) {
      actual.x = objetivo.x;
      actual.y = objetivo.y;
      primera = false;
    }
  }

  function activar() {
    activa = true;
    primera = true;
    objetivo.x = objetivo.y = actual.x = actual.y = -999;
    aplicar();
    if (!rafId) rafId = requestAnimationFrame(bucle);
  }

  function desactivar() {
    activa = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
  }

  let puedeCerrar = false;

  function mostrarRechazo() {
    rechazo.hidden = false;
    rechazo.setAttribute("aria-hidden", "false");
    void rechazo.offsetWidth;
    rechazo.classList.add("visible");
    puedeCerrar = false;
    setTimeout(() => { puedeCerrar = true; }, 1200);
  }

  function cerrarRechazo() {
    if (!puedeCerrar) return;
    rechazo.classList.remove("visible");
    setTimeout(() => {
      rechazo.hidden = true;
      rechazo.setAttribute("aria-hidden", "true");
    }, 500);
  }

  function iniciar() {
    if (!carta) return;
    rellenarDatos();

    window.addEventListener("pointermove", alPuntero, { passive: true });
    window.addEventListener("pointerdown", alPuntero, { passive: true });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Tab") carta.classList.add("iluminada");
      if (e.key === "Escape") cerrarRechazo();
    });

    btnAceptar.addEventListener("click", () => {
      window.Navegacion.desbloquear("invitacion");
      window.Navegacion.siguiente();
    });
    btnRechazar.addEventListener("click", mostrarRechazo);
    rechazo.addEventListener("click", cerrarRechazo);

    window.Navegacion.alCambiar((i, id) => {
      if (id === "invitacion") activar();
      else desactivar();
    });
  }

  window.Invitacion = { iniciar };
})();