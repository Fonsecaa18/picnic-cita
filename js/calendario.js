(function () {
  "use strict";

  const ev = (window.CONFIG && window.CONFIG.evento) || {};
  const TITULO = "Nuestra cita: picnic ♡";
  const pad = (n) => String(n).padStart(2, "0");
  const fmtFecha = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  const fmtFechaHora = (d) => `${fmtFecha(d)}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  const esc = (t) => String(t)
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");

  function datos() {
    const [y, m, d] = ev.fechaISO.split("-").map(Number);
    const todoElDia = !ev.horaInicio;
    let inicio;
    let fin;
    if (todoElDia) {
      inicio = new Date(y, m - 1, d);
      fin = new Date(y, m - 1, d + 1);
    } else {
      const [hh, mm] = ev.horaInicio.split(":").map(Number);
      inicio = new Date(y, m - 1, d, hh, mm);
      fin = new Date(inicio.getTime() + (ev.duracionHoras || 3) * 3600 * 1000);
    }
    let descripcion = "Un picnic por la tarde, solo para dos.";
    const colores = window.Picnic ? window.Picnic.elegidos() : [];
    if (colores.length) {
      descripcion += "\nColores de la comida: " + colores.map((c) => c.nombre).join(", ") + ".";
    }
    return { inicio, fin, todoElDia, descripcion };
  }

  function construirICS() {
    const { inicio, fin, todoElDia, descripcion } = datos();
    const ahora = new Date();
    const sello = `${ahora.getUTCFullYear()}${pad(ahora.getUTCMonth() + 1)}${pad(ahora.getUTCDate())}` +
                  `T${pad(ahora.getUTCHours())}${pad(ahora.getUTCMinutes())}${pad(ahora.getUTCSeconds())}Z`;

    const lineas = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Nuestra Cita//ES",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      `UID:nuestra-cita-${ev.fechaISO}@invitacion`,
      `DTSTAMP:${sello}`
    ];
    if (todoElDia) {
      lineas.push(`DTSTART;VALUE=DATE:${fmtFecha(inicio)}`, `DTEND;VALUE=DATE:${fmtFecha(fin)}`);
    } else {
      lineas.push(`DTSTART:${fmtFechaHora(inicio)}`, `DTEND:${fmtFechaHora(fin)}`);
    }
    lineas.push(`SUMMARY:${esc(TITULO)}`);
    lineas.push(`DESCRIPTION:${esc(descripcion)}`);
    if (ev.lugar) lineas.push(`LOCATION:${esc(ev.lugar)}`);
    lineas.push(
      "BEGIN:VALARM",
      "TRIGGER:-P1D",
      "ACTION:DISPLAY",
      `DESCRIPTION:${esc("Mañana es nuestra cita ♡")}`,
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR"
    );
    return lineas.join("\r\n");
  }

  function enlaceGoogle() {
    const { inicio, fin, todoElDia, descripcion } = datos();
    const fechas = todoElDia
      ? `${fmtFecha(inicio)}/${fmtFecha(fin)}`
      : `${fmtFechaHora(inicio)}/${fmtFechaHora(fin)}`;
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: TITULO,
      dates: fechas,
      details: descripcion
    });
    if (ev.lugar) params.set("location", ev.lugar);
    if (ev.zonaHoraria && !todoElDia) params.set("ctz", ev.zonaHoraria);
    return "https://calendar.google.com/calendar/render?" + params.toString();
  }

  function abrirGoogle() {
    const url = enlaceGoogle();
    const w = window.open(url, "_blank");
    if (w) w.opener = null;
    else window.location.href = url;
  }

  function guardarICS() {
    const ics = construirICS();
    if (esIOS()) {
      window.location.href = "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);
      return;
    }
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nuestra-cita.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function iniciar() {
    const btn = document.getElementById("btn-calendario");
    const opciones = document.getElementById("opciones-calendario");
    const btnGoogle = document.getElementById("cal-google");
    const btnIcs = document.getElementById("cal-ics");
    if (!btn || !opciones) return;

    btn.addEventListener("click", () => {
      const abierto = !opciones.hidden;
      opciones.hidden = abierto;
      btn.setAttribute("aria-expanded", String(!abierto));
    });
    btnGoogle.addEventListener("click", abrirGoogle);
    btnIcs.addEventListener("click", guardarICS);
  }

  window.Calendario = { iniciar, enlaceGoogle, construirICS };
})();