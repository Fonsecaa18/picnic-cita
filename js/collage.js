(function () {
  "use strict";

  const cfg = window.CONFIG;
  const FUENTES = ["f1", "f2", "f3", "f4"];

  const rand = (a, b) => Math.random() * (b - a) + a;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const limitar = (v, min, max) => Math.min(Math.max(v, min), max);
  const shuffle = (arr) => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };
  const pickPesado = (pesos) => {
    let r = Math.random();
    for (const [clave, peso] of Object.entries(pesos)) {
      if ((r -= peso) <= 0) return clave;
    }
    return Object.keys(pesos)[0];
  };

  // ax = recorrido horizontal (vw), ay = recorrido vertical (vh)
  const PROFUNDIDAD = {
    lejos: { escala: 0.7,  opacidad: [0.25, 0.4],  ax: 2, ay: 3 },
    medio: { escala: 1,    opacidad: [0.45, 0.7],  ax: 5, ay: 7 },
    cerca: { escala: 1.35, opacidad: [0.75, 0.95], ax: 9, ay: 13 }
  };

  function perfil() {
    const w = window.innerWidth;
    if (w >= 1024) return { frases: 56, fotos: 21, corazones: 26, estrellas: 18, escala: 1 };
    if (w >= 640)  return { frases: 36, fotos: 14, corazones: 18, estrellas: 12, escala: 0.88 };
    return { frases: 20, fotos: 9, corazones: 12, estrellas: 8, escala: 0.75 };
  }

  let capas = {};
  let movimiento = true;

  function crearCapas(contenedor) {
    contenedor.innerHTML = "";
    capas = {};
    for (const nombre of Object.keys(PROFUNDIDAD)) {
      const el = document.createElement("div");
      el.className = "capa capa--" + nombre;
      contenedor.appendChild(el);
      capas[nombre] = el;
    }
  }

  const opacidad = (prof) => rand(...PROFUNDIDAD[prof].opacidad).toFixed(2);

  function crearFrase(perf, prof) {
    const el = document.createElement("span");
    el.className = "item frase " + pick(FUENTES);
    el.textContent = pick(cfg.frases);
    const grande = Math.random() < 0.08;
    const base = grande ? rand(40, 56) : rand(15, 32);
    el.style.setProperty("--tam", (base * perf.escala * PROFUNDIDAD[prof].escala).toFixed(1) + "px");
    el.style.setProperty("--op", opacidad(prof));
    el.style.setProperty("--rot", rand(-16, 16).toFixed(1) + "deg");
    if (Math.random() < 0.3) {
      el.classList.add("titila");
      el.style.setProperty("--dur", rand(5, 9).toFixed(1) + "s");
      el.style.setProperty("--delay", rand(0, 6).toFixed(1) + "s");
    }
    return el;
  }

  function crearFoto(perf, prof, numero) {
    const el = document.createElement("div");
    el.className = "item foto";
    const img = document.createElement("img");
    const id = String(numero).padStart(2, "0");
    img.src = `${cfg.fotos.carpeta}${cfg.fotos.prefijo}${id}.${cfg.fotos.extension}`;
    img.alt = "";
    img.decoding = "async";
    img.addEventListener("error", () => el.classList.add("sin-foto"));
    el.appendChild(img);
    el.style.setProperty("--tam", (rand(46, 76) * perf.escala * PROFUNDIDAD[prof].escala).toFixed(1) + "px");
    el.style.setProperty("--op", opacidad(prof));
    el.style.setProperty("--rot", rand(-10, 10).toFixed(1) + "deg");
    return el;
  }

  function crearCorazon(perf, prof) {
    const el = document.createElement("span");
    el.className = "item corazon";
    el.textContent = "♥";
    el.style.setProperty("--tam", (rand(10, 22) * perf.escala * PROFUNDIDAD[prof].escala).toFixed(1) + "px");
    el.style.setProperty("--op", opacidad(prof));
    el.style.setProperty("--rot", rand(-20, 20).toFixed(1) + "deg");
    el.style.setProperty("--dur", rand(3, 6).toFixed(1) + "s");
    el.style.setProperty("--delay", rand(0, 4).toFixed(1) + "s");
    return el;
  }

  function crearEstrella(perf, prof) {
    const el = document.createElement("span");
    el.className = "item estrella";
    el.textContent = pick(["✦", "✧"]);
    el.style.setProperty("--tam", (rand(9, 16) * perf.escala * PROFUNDIDAD[prof].escala).toFixed(1) + "px");
    el.style.setProperty("--op", opacidad(prof));
    el.style.setProperty("--dur", rand(4, 8).toFixed(1) + "s");
    el.style.setProperty("--delay", rand(0, 5).toFixed(1) + "s");
    return el;
  }

  function generar() {
    const perf = perfil();

    const piezas = [];
    for (let i = 0; i < perf.frases; i++) {
      const prof = pickPesado({ lejos: 0.4, medio: 0.4, cerca: 0.2 });
      piezas.push(() => [crearFrase(perf, prof), prof]);
    }
    const numeros = shuffle(Array.from({ length: cfg.fotos.total }, (_, i) => i + 1)).slice(0, perf.fotos);
    numeros.forEach((n) => {
      const prof = pickPesado({ lejos: 0.2, medio: 0.5, cerca: 0.3 });
      piezas.push(() => [crearFoto(perf, prof, n), prof]);
    });
    for (let i = 0; i < perf.corazones; i++) {
      const prof = pickPesado({ lejos: 0.2, medio: 0.5, cerca: 0.3 });
      piezas.push(() => [crearCorazon(perf, prof), prof]);
    }
    for (let i = 0; i < perf.estrellas; i++) {
      const prof = pickPesado({ lejos: 0.6, medio: 0.4 });
      piezas.push(() => [crearEstrella(perf, prof), prof]);
    }

    const total = piezas.length;
    const aspecto = window.innerWidth / (window.innerHeight * 1.3);
    const cols = Math.max(3, Math.round(Math.sqrt(total * aspecto)));
    const filas = Math.ceil(total / cols);
    const celdas = [];
    for (let f = 0; f < filas; f++) {
      for (let c = 0; c < cols; c++) celdas.push([c, f]);
    }
    shuffle(celdas);

    piezas.forEach((crear, i) => {
      const [el, prof] = crear();
      const [c, f] = celdas[i];
      el.style.left = (((c + rand(0.12, 0.88)) / cols) * 100).toFixed(1) + "%";
      el.style.top = (((f + rand(0.12, 0.88)) / filas) * 100).toFixed(1) + "%";
      capas[prof].appendChild(el);
    });
  }

  /* ---------- Movimiento: cursor, dedo y deriva suave ---------- */

  const puntero = { x: 0, y: 0 };
  const actual = { x: 0, y: 0 };
  const impulso = { x: 0, y: 0 };

  let rafId = null;
  let escuchando = false;

  function bucle(t) {
    rafId = requestAnimationFrame(bucle);

    const derivaX = Math.sin(t / 4200) * 0.22;
    const derivaY = Math.cos(t / 5200) * 0.22;

    const objX = limitar(puntero.x + impulso.x + derivaX, -1, 1);
    const objY = limitar(puntero.y + impulso.y + derivaY, -1, 1);

    actual.x += (objX - actual.x) * 0.06;
    actual.y += (objY - actual.y) * 0.06;
    impulso.x *= 0.96;
    impulso.y *= 0.96;

    for (const [nombre, el] of Object.entries(capas)) {
      const p = PROFUNDIDAD[nombre];
      el.style.transform =
        `translate3d(${(-actual.x * p.ax).toFixed(2)}vw, ${(-actual.y * p.ay).toFixed(2)}vh, 0)`;
    }
  }

  function arrancarBucle() {
    if (!rafId && movimiento) rafId = requestAnimationFrame(bucle);
  }
  function detenerBucle() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
  }

  function alMoverPuntero(e) {
    puntero.x = limitar((e.clientX / window.innerWidth) * 2 - 1, -1, 1);
    puntero.y = limitar((e.clientY / window.innerHeight) * 2 - 1, -1, 1);
  }
  function alSoltar(e) {
    if (e.pointerType !== "mouse") {
      puntero.x = 0;
      puntero.y = 0;
    }
  }

  function escuchar() {
    if (escuchando) return;
    escuchando = true;
    window.addEventListener("pointermove", alMoverPuntero, { passive: true });
    window.addEventListener("pointerdown", alMoverPuntero, { passive: true });
    window.addEventListener("pointerup", alSoltar, { passive: true });
    window.addEventListener("pointercancel", alSoltar, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) detenerBucle();
      else arrancarBucle();
    });
  }

  function impulsar(dir) {
    if (!movimiento) return;
    impulso.x = limitar(impulso.x + 0.9 * dir, -1.2, 1.2);
  }

  function iniciar() {
    const contenedor = document.getElementById("collage");
    if (!contenedor || !cfg) return;
    movimiento = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    crearCapas(contenedor);
    generar();
    escuchar();
    if (movimiento) arrancarBucle();
    else detenerBucle();
  }

  window.Collage = { iniciar, impulsar };
})();