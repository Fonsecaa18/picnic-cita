(function () {
  "use strict";

  const cfg = (window.CONFIG && window.CONFIG.envio) || {};

  function texto(colores) {
    return "Mis 5 colores para el picnic: " + colores.map((c) => c.nombre).join(", ") + " ♡";
  }

  async function enviarColores(colores) {
    if (!cfg.endpoint) return false;
    const cuerpo = {
      subject: "Colores del picnic ♡",
      from_name: "Nuestra Cita",
      message: texto(colores),
      colores: colores.map((c) => `${c.nombre} (${c.hex})`).join(", ")
    };
    if (cfg.accessKey) cuerpo.access_key = cfg.accessKey;
    try {
      const resp = await fetch(cfg.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(cuerpo)
      });
      const datos = await resp.json().catch(() => ({}));
      return resp.ok && datos.success !== false;
    } catch (e) {
      return false;
    }
  }

  function abrirWhatsApp(colores) {
    const numero = (cfg.whatsapp || "").replace(/\D/g, "");
    const base = numero ? `https://wa.me/${numero}` : "https://wa.me/";
    const url = `${base}?text=${encodeURIComponent(texto(colores))}`;
    const w = window.open(url, "_blank");
    if (w) w.opener = null;
    else window.location.href = url;
  }

  window.Envio = { enviarColores, abrirWhatsApp };
})();