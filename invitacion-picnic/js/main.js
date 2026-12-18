(function () {
  "use strict";

  function arrancar() {
    window.Collage.iniciar();
    window.Navegacion.iniciar();

    window.Navegacion.bloquear("invitacion");
    window.Navegacion.bloquear("picnic");

    window.Personajes.iniciar();
    window.Invitacion.iniciar();
    window.Picnic.iniciar();
    window.Calendario.iniciar();
  }

  let anchoAnterior = window.innerWidth;
  let temporizador;
  window.addEventListener("resize", () => {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => {
      if (Math.abs(window.innerWidth - anchoAnterior) > 40) {
        anchoAnterior = window.innerWidth;
        window.Collage.iniciar();
        window.Personajes.reposicionar();
      }
    }, 300);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", arrancar);
  } else {
    arrancar();
  }
})();