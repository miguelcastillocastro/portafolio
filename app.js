/* El navegador guarda la página unos minutos. Si ya hay una versión más nueva publicada, se recarga una sola vez al entrar */
(() => {
  const mia = new URL(document.currentScript.src).searchParams.get("v");
  fetch(`version.txt?${Date.now()}`, { cache: "no-store" }).then((r) => (r.ok ? r.text() : "")).then((t) => {
    t = t.trim(); if (!/^\d+$/.test(t) || +t <= +mia || document.querySelector("dialog[open]")) return;
    try { if (sessionStorage.getItem("version") === t) return; sessionStorage.setItem("version", t); } catch { return; }
    location.reload();
  }).catch(() => {});
})();

{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches, raiz = document.documentElement;
const cine = $("#cine"), escenario = $("#escenario"), mundo = $("#mundo"), nombre = $("#nombre");

/* ---------- Avisos, menú y modo ---------- */
let reloj;
const avisar = (t) => { const a = $("#aviso"); a.textContent = t; a.classList.add("ve"); clearTimeout(reloj); reloj = setTimeout(() => a.classList.remove("ve"), 2200); };
const menu = $("#menu"), abrir = $("#abrir-menu");
const cerrarMenu = () => { menu.classList.remove("ve"); abrir.setAttribute("aria-expanded", "false"); };
abrir.addEventListener("click", () => abrir.setAttribute("aria-expanded", menu.classList.toggle("ve")));
menu.addEventListener("click", cerrarMenu);
document.addEventListener("click", (e) => { if (!e.target.closest(".nav")) cerrarMenu(); });
const pintarModo = () => { const n = raiz.dataset.modo === "noche"; $("#modo").innerHTML = n ? ICONO.sol : ICONO.luna; $("meta[name=theme-color]").content = cine.open ? "#2F1A2C" : n ? "#1D0D1A" : "#F6EFF5"; };
$("#modo").addEventListener("click", () => { raiz.dataset.modo = raiz.dataset.modo === "noche" ? "dia" : "noche"; try { localStorage.setItem("modo-elegido", raiz.dataset.modo); } catch {} pintarModo(); servicios.forEach((s) => s.pintar()); });
pintarModo();

/* ---------- Contacto ---------- */
const numero = CONTACTO.whatsapp.replace(/\D/g, "");
const vias = [
  ["whatsapp", "WhatsApp", CONTACTO.whatsapp, `https://wa.me/${numero}`],
  ["correo", "Correo", CONTACTO.correo, `mailto:${CONTACTO.correo}`],
  CONTACTO.instagram && ["instagram", "Instagram", "@" + CONTACTO.instagram, `https://www.instagram.com/${CONTACTO.instagram}/`],
  CONTACTO.linkedin && ["linkedin", "LinkedIn", "Miguel Castillo Castro", `https://www.linkedin.com/in/${CONTACTO.linkedin}/`],
].filter(Boolean);
$$(".contactos").forEach((c) => {
  c.innerHTML = vias.map(([i, n, t, u]) => `<div><a href="${u}" ${i === "correo" ? "" : 'target="_blank" rel="noopener"'}>${ICONO[i]}<span><small>${n}</small><b>${t}</b></span></a>${i === "correo" || i === "whatsapp" ? `<button type="button" data-copiar="${t}" aria-label="Copiar ${n}">${ICONO.copiar}</button>` : ""}</div>`).join("");
  c.addEventListener("click", async (e) => { const b = e.target.closest("[data-copiar]"); if (!b) return; try { await navigator.clipboard.writeText(b.dataset.copiar); avisar("Copiado"); } catch { avisar(b.dataset.copiar); } });
});
$("#hablemos").href = `https://wa.me/${numero}`;

/* ---------- El círculo ---------- */
const N = REELS.length, PASO = 360 / N, rad = Math.PI / 180;
let fondoVivo = false;
/* Los reels van por categoría y los primeros son los de edición. Al abrir, el giro de entrada frena con esos cinco al frente: el del medio queda en el centro */
const PRIMEROS = REELS.filter((r) => r.cat === REELS[0].cat).length;
let filtro = "todos", giro = (-(PRIMEROS - 1) / 2) * PASO + (quieto ? 0 : 38), vel = quieto ? 0 : -70, pausado = quieto, encima = null, jalando = null, meta = null, inclX = 0, inclY = 0, medida = {}, visible = true, frente = -1, ultimo = 0;

const orbitas = $$(".orbita");
const cartas = REELS.map((r, i) => {
  const b = document.createElement("button");
  b.className = "reel"; b.type = "button"; b.setAttribute("aria-label", `Ver ${r.titulo}, ${CATEGORIAS[r.cat]}`);
  b.innerHTML = `<img src="img/${r.id}.jpg" alt="" draggable="false" decoding="async"><span class="bruma"></span><span class="rotulo"><small>${CATEGORIAS[r.cat]}</small>${r.titulo}</span>`;
  b.addEventListener("click", () => { if (!escenario.dataset.movio) verReel(i); });
  b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") encima = i; });
  b.addEventListener("pointerleave", () => { if (encima === i) encima = null; });
  b.addEventListener("focus", () => { if (!b.matches(":focus-visible")) return; if (filtro === "todos") meta = -i * PASO; else if (medida.chico) posMeta = REELS.filter((x) => x.cat === filtro).indexOf(r); });
  mundo.append(b);
  return { el: b, bruma: $(".bruma", b), r, i, x: 0, y: 0, z: 0, ry: 0, s: 1, o: 1, vid: null, estable: true };
});

const medir = () => {
  const W = escenario.clientWidth, H = escenario.clientHeight, chico = W < 720 || W < H * 1.05;
  const P = chico ? 1000 : 1500, R = chico ? Math.min(W * 0.68, H * 0.5) : Math.min(W * 0.405, H * 0.94, 660);
  const ancho = Math.min(((2 * Math.PI * R) / N) * (chico ? 0.78 : 0.66), H * (chico ? 0.215 : 0.235));
  medida = { W, H, P, R, chico, w: ancho, h: (ancho * 16) / 9, tilt: chico ? -25 : -17 };
  /* La carta se dibuja al doble y se reduce, así no se ve borrosa cuando crece. Por eso sus medidas en el CSS también van al doble */
  /* En celular la pantalla ya es muy fina: al doble, las once cartas agotaban la memoria gráfica y quedaban partes de la página sin dibujar */
  const nitidez = (medida.nitidez = chico ? Math.min(2, Math.max(1, (filtro === "todos" ? 3 : 4.5) / devicePixelRatio)) : 2);
  mundo.style.setProperty("--n", nitidez); mundo.classList.toggle("chico", chico); frente = -1;
  cartas.forEach((c) => { c.el.style.width = ancho * nitidez + "px"; c.el.style.height = medida.h * nitidez + "px"; });
  const t = Math.min(W * (chico ? 0.2 : 0.152), H * 0.4);
  nombre.style.fontSize = t + "px";
  orbitas.forEach((o, k) => { const d = 2 * R * (k > 1 ? 1.34 : 1.13); o.style.width = o.style.height = d + "px";  });
};

/* En celular, la categoría es un carrusel sin fin: pos es la carta del centro */
let pos = 0, posMeta = 0;
const lejania = (k, n) => { const d = (((k - pos) % n) + n) % n; return d > n / 2 ? d - n : d; };
/* Lugar de cada carta cuando se elige una categoría */
const enFila = (k, n) => {
  const { W, H, chico, w, h } = medida;
  if (chico) {
    /* Carrusel: una carta grande al centro y las vecinas asomando. El menú ocupa los primeros 80 px */
    const s = Math.min((H - 80 - 26) / h, (W * 0.56) / w), d = lejania(k, n), a = Math.abs(d);
    medida.paso = w * s * 1.04;
    return { x: d * medida.paso, y: 34, z: -Math.min(a, 2) * 150, ry: Math.max(-1, Math.min(1, d)) * -16, s, d };
  }
  const s = Math.min((H * 0.76) / h, (W * 0.88) / (n * w * 1.13)), c = k - (n - 1) / 2;
  return { x: c * w * s * 1.13, y: H * 0.075 + Math.abs(c) * 6, z: -Math.abs(c) * 20, ry: -c * 7, s };
};

/* Solo se escribe en la página lo que de verdad cambió desde el cuadro anterior */
const pon = (n, k, v) => { const g = n.puesto || (n.puesto = {}); if (g[k] !== v) { g[k] = v; n.style[k] = v; } };
/* El bucle se detiene del todo cuando el círculo no se ve y vuelve a arrancar al volver */
let andando = false;
const arranca = () => { if (andando) return; andando = true; ultimo = 0; requestAnimationFrame(cuadro); };
/* Si el equipo no llega a 20 cuadros por segundo durante dos ratos seguidos, se aligera un paso (primero menos clips a la vez, luego ninguno). Si se recupera, vuelve todo. En los demás no cambia nada */
let nivel = 0, suma = 0, vistos = 0, malos = 0, buenos = 0, vueltas = 0;
const vigila = (ms) => {
  if (ms > 400 || document.hidden || !listos) return; vistos++; suma += ms; if (vistos < 80) return;
  const m = suma / vistos; vistos = suma = 0; malos = m > 50 ? malos + 1 : 0; buenos = nivel && m < 37 ? buenos + 1 : 0;
  if (malos > 1 && nivel < 3) { nivel++; malos = 0; } else if (buenos > 2 && vueltas < 2) { nivel = buenos = 0; vueltas++; }
  raiz.classList.toggle("liviano", nivel > 0);
};
/* Con un reel abierto, si el equipo no puede con las dos cosas el círculo se queda quieto detrás: lo primero es el video */
let lento = 0;
const vigilaFondo = (ms) => { if (ms > 400) return; lento = lento * 0.96 + ms * 0.04; if (lento > 75) { fondoVivo = false; lento = 0; } };
const cuadro = (ahora) => {
  /* Con un reel abierto, el círculo sigue girando de fondo, sin la tarjeta que se está viendo y a media velocidad de cuadros */
  if ((cine.open && !fondoVivo) || !visible) { andando = false; return; }
  requestAnimationFrame(cuadro);
  if (cine.open && ahora - ultimo < 30) return;
  if (cine.open && ultimo) vigilaFondo(ahora - ultimo);
  if (nivel > 2 && ahora - ultimo < 30) return;
  if (ultimo && !cine.open) vigila(ahora - ultimo);
  const dt = Math.min(ultimo ? ahora - ultimo || 16 : 16, 50) / 1000; ultimo = ahora;
  if (!visible || !medida.W) return;
  const { R, P, tilt, chico } = medida, todos = filtro === "todos", corte = R / P;
  if (todos && !jalando) {
    if (meta !== null) { const d = ((((meta - giro) % 360) + 540) % 360) - 180; giro += d * Math.min(1, dt * 5); if (Math.abs(d) < 0.3) meta = document.activeElement?.classList.contains("reel") ? meta : null; vel = 0; }
    else { const crucero = pausado || encima !== null ? 0 : -9; vel += (crucero - vel) * Math.min(1, dt * 2.2); giro += vel * dt; }
  }
  /* Inclinación general. Cada pieza lleva la perspectiva completa y se ordena con z-index, sin capas 3D anidadas */
  const t = todos ? tilt : 0, m = mundo, km = Math.min(1, dt * 4);
  const ir = (n, v) => (m[n] = (m[n] ?? v) + (v - (m[n] ?? v)) * km);
  const sube = ir("sube", todos ? -medida.H * (chico ? 0.015 : 0.09) : 0), fondo = ir("fondo", todos ? -R * 0.32 : 0);
  const tx = ir("tx", t + inclY * (todos ? 5 : 2)), ty = ir("ty", inclX * 5), tz = ir("tz", todos ? -5.5 : 0);
  const base = `perspective(${P}px) translateY(${sube.toFixed(1)}px) translateZ(${fondo.toFixed(1)}px) rotateZ(${tz.toFixed(2)}deg) rotateX(${tx.toFixed(2)}deg) rotateY(${ty.toFixed(2)}deg)`;
  ultimaBase = base;
  pon(nombre, "transform", `perspective(${P}px) translateY(${(sube + (todos ? -medida.H * (chico ? 0.13 : 0.085) : 0)).toFixed(1)}px) translateZ(${(fondo - (todos ? 0 : 140)).toFixed(1)}px) rotateY(${ty.toFixed(2)}deg) translate(-50%,-50%)`);
  orbitas.forEach((o) => pon(o, "transform", `${base} rotateX(90deg) translate(-50%,-50%)`));
  if (!todos && !jalando) pos += (posMeta - pos) * Math.min(1, dt * 9);
  const grupo = todos ? null : cartas.filter((c) => c.r.cat === filtro), k = Math.min(1, dt * (todos ? 9 : 5.5));
  let mejor = -2, cual = 0;
  cartas.forEach((c) => {
    let q, bruma = 0, op = 1, activo;
    const a = giro + c.i * PASO, cos = Math.cos(a * rad), sin = Math.sin(a * rad);
    if (todos) {
      const flota = Math.sin(ahora / 1400 + c.i * 1.7) * (quieto || pausado ? 0 : 5);
      q = { x: R * sin, y: flota, z: R * cos, ry: cos < corte ? a + 180 : a, s: encima === c.i ? 1.07 : 1 };
      bruma = cos > 0.35 ? 0 : Math.min(0.62, (0.35 - cos) * 0.5);
      if (cos > mejor) { mejor = cos; cual = c.i; }
      activo = cos > (chico ? 0.72 : 0.3);
    } else {
      const p = grupo.indexOf(c);
      if (p >= 0) { q = enFila(p, grupo.length); if (chico) { if (Math.abs(q.x - c.x) > medida.W) c.x = q.x; if (Math.abs(q.d) > 1.45) op = 0; else if (Math.abs(q.d) < 0.5) cual = c.i; bruma = Math.min(0.45, Math.abs(q.d) * 0.4); } q.y += quieto || pausado ? 0 : Math.sin(ahora / 1300 + p) * 4; if (encima === c.i && !chico) q.z += 40; activo = !chico || Math.abs(q.d) < 1.2; }
      else { q = { x: R * 1.9 * sin, y: -30, z: -R * 1.6, ry: a, s: 0.6 }; op = 0; }
    }
    /* El giro toma siempre el camino más corto; de canto cambia de cara sin que se note */
    let d = ((((q.ry - c.ry) % 360) + 540) % 360) - 180;
    if (todos && c.estable && Math.abs(d) > 120) { c.ry += 180; d = ((((q.ry - c.ry) % 360) + 540) % 360) - 180; }
    c.ry += todos && c.estable ? d : d * k;
    const kk = todos && c.estable ? 1 : k;
    c.x += (q.x - c.x) * kk; c.y += (q.y - c.y) * k; c.z += (q.z - c.z) * kk; c.s += (q.s - c.s) * k; c.o += (op - c.o) * k;
    if (todos && !c.estable && Math.abs(q.x - c.x) + Math.abs(q.z - c.z) < 1.5 && Math.abs(d) < 1) c.estable = true;
    pon(c.el, "zIndex", String(Math.round(c.z) + (c.z >= 0 ? 2 : -2)));
    c.el.style.transform = `${base} translate3d(${c.x.toFixed(2)}px,${c.y.toFixed(2)}px,${c.z.toFixed(2)}px) rotateY(${c.ry.toFixed(2)}deg) scale(${(c.s / medida.nitidez).toFixed(4)}) translate(-50%,-50%)`;
    pon(c.el, "opacity", c.o > 0.985 ? "" : c.o.toFixed(3));
    pon(c.el, "visibility", c.o < 0.02 ? "hidden" : "");
    pon(c.bruma, "opacity", bruma.toFixed(2));
    correr(c, activo && listos && nivel < 2 && (!nivel || c.i === frente) && !quieto && !pausado && !cine.open);
  });
  if ((todos || chico) && cual !== frente) { frente = cual; $("#ahora small").textContent = CATEGORIAS[REELS[cual].cat] + (todos ? "" : `, ${grupo.findIndex((c) => c.i === cual) + 1} de ${grupo.length}`); $("#ahora b").textContent = REELS[cual].titulo; }
};

/* En celular, con un reel abierto, el círculo sigue girando pero sin gastar procesador: a cada carta se le da de una vez su vuelta completa (40 segundos, a la misma velocidad) y la tarjeta gráfica la recorre sola. Al cerrar, el giro sigue desde donde iba */
let vuelta = null, ultimaBase = "";
const suelta360 = () => {
  if (vuelta || pausado || filtro !== "todos" || !cartas[0].el.animate) return;
  const { R, P } = medida, T = 40000, corte = R / P, borde = Math.acos(Math.max(-1, Math.min(1, corte))) / rad, t0 = performance.now(), g0 = giro, an = [];
  cartas.forEach((c) => {
    const a0 = g0 + c.i * PASO, pasos = new Set(); for (let k = 0; k <= 48; k++) pasos.add(k / 48);
    /* El instante exacto en que la carta queda de canto y cambia de cara */
    [borde, -borde].forEach((b) => pasos.add(((((a0 - b) % 360) + 360) % 360) / 360));
    const mov = [], lista = [...pasos].sort((x, y) => x - y);
    const detras = (f) => Math.cos((a0 - 360 * f) * rad) < corte;
    /* La sombra de las de atrás se hace con la propia opacidad de la carta: así no necesita una capa más de memoria por carta */
    const punto = (f, d) => { const a = a0 - 360 * f, cos = Math.cos(a * rad), x = R * Math.sin(a * rad), z = R * Math.cos(a * rad), y = Math.sin((t0 + f * T) / 1400 + c.i * 1.7) * 5; return { offset: f, opacity: cos > 0.35 ? 1 : 1 - Math.min(0.62, (0.35 - cos) * 0.5), transform: `${ultimaBase} translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,${z.toFixed(2)}px) rotateY(${(d ? a + 180 : a).toFixed(2)}deg) scale(${(1 / medida.nitidez).toFixed(4)}) translate(-50%,-50%)` }; };
    lista.forEach((f, k) => {
      const antes = k ? detras((lista[k - 1] + f) / 2) : null, luego = k < lista.length - 1 ? detras((f + lista[k + 1]) / 2) : null;
      if (antes !== null) mov.push(punto(f, antes)); if (luego !== null && luego !== antes) mov.push(punto(f, luego));
    });
    an.push(c.el.animate(mov, { duration: T, iterations: Infinity }));
  });
  /* Qué carta va delante de cuál: solo se toca cuando dos se cruzan */
  const orden = () => { const g = g0 - ((performance.now() - t0) / T) * 360, z = cartas.map((c) => R * Math.cos((g + c.i * PASO) * rad)), fila = cartas.map((c, k) => k).sort((x, y) => z[x] - z[y]), atras = fila.filter((k) => z[k] < 0).length; fila.forEach((k, puesto) => pon(cartas[k].el, "zIndex", String(puesto < atras ? (puesto - atras) * 10 : (puesto - atras + 1) * 10))); };
  orden();
  /* Cuando el texto del reel ya tapó el círculo, se suelta su memoria; al subir, vuelve donde le toca */
  let tapado = false; const tapa = () => { const si = cine.scrollTop > innerHeight * 0.42; if (si !== tapado) { tapado = si; raiz.classList.toggle("sinaro", si); } }; cine.addEventListener("scroll", tapa, { passive: true }); raiz.classList.add("girando");
  vuelta = { fin: () => { clearInterval(reloj); cine.removeEventListener("scroll", tapa); raiz.classList.remove("girando", "sinaro"); giro = g0 - ((performance.now() - t0) / T) * 360; vel = -9; an.forEach((x) => x.cancel()); vuelta = null; } };
  const reloj = setInterval(orden, 300);
};
/* Los clips cortos solo se cargan y corren cuando la carta está al frente */
/* y después de que la página terminó de abrir: primero lo que se ve y se lee, luego el movimiento. Con el ahorro de datos del celular activado no se bajan */
let listos = false;
if (!navigator.connection?.saveData) { const ya = () => setTimeout(() => (listos = true), 250); document.readyState === "complete" ? ya() : addEventListener("load", ya, { once: true }); }
const correr = (c, si) => {
  if (!si && c.vid && medida.chico) return soltarClip(c);
  if (si && !c.vid) {
    const v = document.createElement("video");
    v.muted = true; v.loop = true; v.playsInline = true; v.preload = "auto"; v.tabIndex = -1; v.setAttribute("aria-hidden", "true"); v.src = `loops/${c.r.id}.mp4`;
    v.addEventListener("playing", () => v.classList.add("ve")); c.bruma.before(v); c.vid = v;
  }
  if (c.vid && si !== c.anda) { c.anda = si; si ? c.vid.play().catch(() => {}) : c.vid.pause(); }
};
/* En celular el clip que sale del frente se suelta del todo: cada video en pausa seguía ocupando memoria */
const soltarClip = (c) => { const v = c.vid; c.vid = null; c.anda = undefined; v.classList.remove("ve"); setTimeout(() => { v.pause(); v.removeAttribute("src"); v.load(); v.remove(); }, 380); };
const apagarClips = () => cartas.forEach((c) => correr(c, false));

escenario.addEventListener("pointerdown", (e) => { if (e.button) return; delete escenario.dataset.movio; if (filtro === "todos" || medida.chico) jalando = { p: pos, x: e.clientX, g: giro, t: e.timeStamp, u: e.clientX, id: e.pointerId }; });
addEventListener("pointermove", (e) => {
  if (e.pointerType === "mouse") { inclX = (e.clientX / innerWidth) * 2 - 1; inclY = (e.clientY / innerHeight) * -2 + 1; }
  if (!jalando || e.pointerId !== jalando.id) return;
  const dx = e.clientX - jalando.x;
  if (Math.abs(dx) > 7 && !escenario.dataset.movio) { escenario.dataset.movio = 1; escenario.classList.add("jalando"); meta = null; try { escenario.setPointerCapture(e.pointerId); } catch {} }
  if (escenario.dataset.movio && filtro !== "todos") pos = jalando.p - dx / medida.paso;
  else if (escenario.dataset.movio) { const g = medida.chico ? 0.32 : 0.16; giro = jalando.g + dx * g; const p = e.timeStamp - jalando.t; if (p > 8) { vel = Math.max(-220, Math.min(220, ((e.clientX - jalando.u) * g * 1000) / p)); jalando.t = e.timeStamp; jalando.u = e.clientX; } }
});
const soltar = () => { if (!jalando) return;
  if (filtro !== "todos") { const d = pos - jalando.p; posMeta = Math.abs(d) < 0.12 ? Math.round(jalando.p) : d > 0 ? Math.ceil(pos) : Math.floor(pos); }
  jalando = null; escenario.classList.remove("jalando"); setTimeout(() => delete escenario.dataset.movio, 30); };
addEventListener("pointerup", soltar); addEventListener("pointercancel", soltar);

$("#filtros").innerHTML = [["todos", "Todos"], ...Object.entries(CATEGORIAS)].map(([k, n]) => `<button type="button" data-f="${k}" aria-pressed="${k === "todos"}">${n}</button>`).join("");
$("#filtros").addEventListener("click", (e) => {
  const b = e.target.closest("[data-f]"); if (!b) return;
  filtro = b.dataset.f; pos = posMeta = 0; encima = null; meta = null; vel = 0; frente = -1;
  $$("#filtros button").forEach((x) => x.setAttribute("aria-pressed", x === b));
  cartas.forEach((c) => { c.estable = false; c.el.tabIndex = filtro === "todos" || c.r.cat === filtro ? 0 : -1; });
  mundo.classList.toggle("lineal", filtro !== "todos"); if (medida.chico) medir();
  if (filtro !== "todos" && !medida.chico) { const n = REELS.filter((r) => r.cat === filtro).length; $("#ahora small").textContent = `${n} reels`; $("#ahora b").textContent = "Toca uno para verlo"; }
});
$("#ahora").addEventListener("click", () => { if (filtro === "todos" || medida.chico) verReel(Math.max(0, frente)); else verReel(REELS.findIndex((r) => r.cat === filtro)); });
const pintarPausa = () => { const b = $("#pausa"); b.innerHTML = pausado ? ICONO.play : ICONO.pausa; b.setAttribute("aria-pressed", pausado); b.setAttribute("aria-label", pausado ? "Reanudar el movimiento" : "Pausar el movimiento"); };
$("#pausa").addEventListener("click", () => { pausado = !pausado; pintarPausa(); }); pintarPausa();
new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? arranca() : apagarClips(); }).observe(escenario);
new ResizeObserver(() => { medir(); if (vuelta) { vuelta.fin(); suelta360(); } }).observe(escenario);
medir(); arranca();

/* ---------- Reproductor ---------- */
const video = $("#cine-video"), caja = $("#original");
crearReproductor(video, (d) => vecino(d)); $$(".celular video").forEach((v) => crearReproductor(v));
let actual = 0, alto = 0;
const min = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
/* Abrir un reel suma un paso al historial, así «retroceder» lo cierra y deja a la persona en el inicio en vez de sacarla de la página */
const ruta = (h, nuevo) => { try { history[nuevo ? "pushState" : "replaceState"](h === "#inicio" ? null : { reel: 1 }, "", h); } catch { if (nuevo) location.hash = h; } };
/* Pone una versión en grande, con sonido, y deja la otra en chico. Cada una sigue donde se había quedado */
let version = "editado", tiempo = {};
function colocar(cual) {
  const r = REELS[actual], o = r.original, esOriginal = cual === "original"; version = cual;
  const grande = esOriginal ? o.archivo : r.id, formato = esOriginal ? o.formato : "9 / 16";
  video.poster = `img/${grande}.jpg`; video.src = `videos/${grande}.mp4` + (tiempo[cual] > 0.5 ? `#t=${tiempo[cual].toFixed(1)}` : "");
  $(".principal").style.setProperty("--r", formato.split("/").reduce((a, b) => a / b)); video.setAttribute("aria-label", esOriginal ? `${r.titulo}, video original sin editar` : r.titulo);
  $(".cine").classList.toggle("ancho", formato === "16 / 9"); $(".cine").classList.toggle("medio-alto", formato === "3 / 4");
  $("#cine-cat").textContent = esOriginal ? `Original sin editar, ${min(o.seg)}` : `${CATEGORIAS[r.cat]}, ${r.dur}`;
  if (!o) return;
  const chico = esOriginal ? r.id : o.archivo, fc = esOriginal ? "9 / 16" : o.formato;
  $("#sin-editar h3").textContent = esOriginal ? "Así quedó, editado" : "Así llegó, sin editar";
  $("#sin-editar p").textContent = esOriginal ? "Tócalo para volver a ver el reel en grande." : "Tócalo para verlo en grande y con sonido.";
  caja.style.aspectRatio = fc; caja.classList.toggle("alto", fc !== "16 / 9");
  caja.innerHTML = `<img src="img/${chico}.jpg" alt=""><button class="tocar" type="button" aria-label="${esOriginal ? "Ver en grande el reel editado" : "Ver en grande el video original sin editar"}">${ICONO.play}</button>`;
  $("button", caja).addEventListener("click", () => {
    tiempo[version] = video.ended ? 0 : video.currentTime; colocar(esOriginal ? "editado" : "original");
    cine.scrollTo({ top: 0, behavior: quieto ? "auto" : "smooth" }); $("button", caja).focus({ preventScroll: true }); video.play().catch(() => {});
  });
}
/* En celular, el título va antes que el video original; en pantallas grandes, el original tiene su propia columna */
const movil = matchMedia("(max-width:720px)"), sinEditar = $("#sin-editar"), ubicar = () => { movil.matches ? $("#cine-tipo").after(sinEditar) : $(".cine .ficha").before(sinEditar); };
movil.addEventListener("change", ubicar); ubicar();
$("#mejores").addEventListener("click", () => { if (filtro !== "todos") $('#filtros [data-f="todos"]').click(); verReel(0); });
/* ---------- Del círculo a la pantalla y de vuelta ----------
   La tarjeta que se toca vuela hasta el lugar del video, se endereza y crece; al cerrar hace el camino inverso */
const velo = $("#velo"), VUELO = 560, REGRESO = 420;
let volando = null, salio = null, ultimoLugar = null;
const giroDe = (c) => ((c.ry + 540) % 360) - 180;
const cartaVisible = (c) => { const b = c.el.getBoundingClientRect(); return scrollY < innerHeight * 0.45 && c.o > 0.5 && c.z > -medida.R * 0.35 && b.right > 20 && b.left < innerWidth - 20 && b.bottom > 60; };
/* En celular la tarjeta que vuela se dibuja a la mitad y se agranda: ocupa la cuarta parte de memoria y en movimiento no se nota */
const fina = () => (medida.chico ? 2 : 1);
const alAire = (id, r) => { const f = document.createElement("div"); f.className = "vuelo"; const m = fina(); f.style.cssText = `width:${r.width / m}px;height:${r.height / m}px;border-radius:${(movil.matches ? 20 : 24) / m}px;background-image:url(img/${id}.jpg)`; return f; };
const pose = (cx, cy, s, rz, ry) => `translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px) perspective(1400px) rotateZ(${rz.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${(s * fina()).toFixed(4)}) translate(-50%,-50%)`;
const lugarVideo = () => $(".principal .repro").getBoundingClientRect();
/* Morado casi sólido detrás de lo que se lee; el círculo asoma por los bordes */
const acomodaVelo = () => {
  if (!cine.open) return;
  const l = $$(".cine>.principal,.cine>.sin-editar,.cine>.ficha").map((e) => e.getBoundingClientRect()).filter((b) => b.width); velo.style.setProperty("--i", Math.min(...l.map((b) => b.left)) + "px"); velo.style.setProperty("--d", Math.max(...l.map((b) => b.right)) + "px");
};
new ResizeObserver(acomodaVelo).observe($(".cine"));
const despega = (c, id) => {
  const de = c.el.getBoundingClientRect(), ry = giroDe(c), a = lugarVideo(), f = alAire(id, a), principal = $(".principal .repro");
  cine.append(f); principal.style.visibility = "hidden"; salio = c; c.el.classList.add("salio"); raiz.classList.add("vuela");
  const an = f.animate([{ transform: pose(de.left + de.width / 2, de.top + de.height / 2, de.height / a.height, filtro === "todos" ? -5.5 : 0, ry) }, { transform: pose(a.left + a.width / 2, a.top + a.height / 2, 1, 0, 0) }], { duration: VUELO, easing: "cubic-bezier(.3,.75,.2,1)", fill: "both" });
  velo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: VUELO, easing: "ease-out" });
  $$(".cine .ficha,.cine>.sin-editar,.cine-barra").forEach((e) => e.animate([{ opacity: 0, translate: e.matches(".cine-barra") ? "0 0" : movil.matches ? "0 26px" : "26px 0" }, { opacity: 1, translate: "0 0" }], { duration: 420, delay: 240, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }));
  volando = { fin: () => { if (!volando) return; volando = null; an.cancel(); f.remove(); principal.style.visibility = ""; raiz.classList.remove("vuela"); } };
  an.finished.then(() => volando?.fin(), () => {});
};
/* Al cerrar: se guarda dónde estaba el video y la tarjeta vuelve a su sitio en el círculo */
const anotaLugar = () => { ultimoLugar = cine.open && !volando ? { r: lugarVideo(), id: REELS[actual].id, version } : null; };
{ const cierra = cine.close.bind(cine); cine.close = () => { anotaLugar(); cierra(); }; cine.addEventListener("cancel", anotaLugar); }
const aterriza = () => {
  const u = ultimoLugar, c = cartas[actual]; ultimoLugar = null; volando?.fin(); const suelta = () => { salio?.el.classList.remove("salio", "llega"); salio = null; };
  if (quieto || !u || u.version !== "editado" || scrollY > innerHeight * 0.45 || u.r.bottom < 40 || u.r.top > innerHeight - 40) return suelta();
  if (salio && salio !== c) suelta();
  const f = alAire(u.id, u.r), sombra = document.createElement("div"); sombra.className = "sombra"; f.classList.add("vuelve"); document.body.append(sombra, f);
  const cx = u.r.left + u.r.width / 2, cy = u.r.top + u.r.height / 2, cerca = cartaVisible(c), b = c.el.getBoundingClientRect();
  /* La carta real se dibuja casi invisible mientras la otra vuela: así ya está lista cuando llega */
  if (cerca) { suelta(); salio = c; c.el.classList.add("llega"); }
  sombra.animate([{ opacity: 1 }, { opacity: 0 }], { duration: REGRESO, easing: "ease-out", fill: "both" });
  f.animate(cerca ? [{ transform: pose(cx, cy, 1, 0, 0) }, { transform: pose(b.left + b.width / 2, b.top + b.height / 2, b.height / u.r.height, filtro === "todos" ? -5.5 : 0, giroDe(c)) }] : [{ transform: pose(cx, cy, 1, 0, 0), opacity: 1 }, { transform: pose(cx, cy, 0.7, 0, 0), opacity: 0 }], { duration: REGRESO, easing: "cubic-bezier(.35,.1,.2,1)", fill: "both" })
    .finished.catch(() => {}).then(() => { suelta(); sombra.remove(); setTimeout(() => f.remove(), 90); });
};

function verReel(i, sonar = true, historial = true) {
  actual = (i + N) % N; const r = REELS[actual];
  $$("video").forEach((v) => v !== video && v.pause());
  $("#cine-titulo").textContent = r.titulo; $("#cine-tipo").textContent = r.tipo; $("#cine-texto").textContent = r.texto; $("#cine-hice").textContent = r.hice; $("#cine-con").textContent = PROCESO[r.id].con;
  const lista = filtro === "todos" ? REELS : REELS.filter((x) => x.cat === filtro), puesto = lista.indexOf(r);
  $("#cine-cuenta").textContent = puesto < 0 ? "" : `${puesto + 1} de ${lista.length}`;
  window.pintarProceso?.(r.id);
  tiempo = { editado: 0, original: 0 }; $(".cine").classList.toggle("solo", !r.original); caja.replaceChildren();
  if (r.original) {
    const o = r.original, m = Math.max(o.seg, r.seg);
    $("#duraciones").innerHTML = `<div>Original<i style="width:${(o.seg / m) * 100}%"></i><b>${min(o.seg)}</b></div><div class="ed">Editado<i style="width:${(r.seg / m) * 100}%"></i><b>${min(r.seg)}</b></div>`;
  }
  colocar("editado");
  const nuevo = !cine.open;
  if (nuevo) {
    const arriba = scrollY < innerHeight * 0.45, vuela = !quieto && arriba && cartaVisible(cartas[actual]);
    lento = 33; fondoVivo = arriba && !quieto && !nivel && !medida.chico; raiz.classList.toggle("conaro", arriba); raiz.classList.toggle("vuela", vuela);
    alto = scrollY; raiz.classList.add("concine"); cine.showModal(); cine.focus(); document.body.style.overflow = "hidden"; apagarClips(); pintarModo();
    cine.scrollTop = 0; acomodaVelo(); if (vuela) despega(cartas[actual], r.id);
  } else volando?.fin();
  /* La tarjeta del reel que se está viendo sale del círculo; al pasar a otro, vuelve y sale la siguiente */
  if (raiz.classList.contains("conaro") && salio !== cartas[actual]) { salio?.el.classList.remove("salio"); salio = cartas[actual]; salio.el.classList.add("salio"); }
  if (nuevo && raiz.classList.contains("conaro") && medida.chico && !quieto) suelta360();
  cine.scrollTop = 0; if (historial) ruta("#" + r.id, nuevo);
  /* Si la tarjeta viene volando, el video espera a que llegue. El play y la pausa inmediatos guardan el permiso de sonido que da el toque */
  if (sonar) { video.play().catch(() => {}); if (volando) { video.pause(); const este = actual; setTimeout(() => { if (cine.open && actual === este && video.paused && !video.currentTime) video.play().catch(() => {}); }, VUELO + 20); } }
}
window.abrirReel = (id) => verReel(REELS.findIndex((r) => r.id === id));
/* Anterior y siguiente respetan la categoría elegida */
const vecino = (d) => { let j = actual; do j = (j + d + N) % N; while (filtro !== "todos" && REELS[j].cat !== filtro); verReel(j); };
$("#previo").addEventListener("click", () => vecino(-1)); $("#siguiente").addEventListener("click", () => vecino(1));
$("#cerrar").addEventListener("click", () => cine.close());
cine.addEventListener("click", (e) => { if (e.target === cine) cine.close(); });
cine.addEventListener("keydown", (e) => { if (e.target.matches("input")) return; if (e.key === "ArrowLeft") vecino(-1); if (e.key === "ArrowRight") vecino(1); });
cine.addEventListener("close", () => { fondoVivo = false; raiz.classList.remove("conaro", "vuela", "concine");
  if (vuelta) { vuelta.fin(); andando = true; ultimo = 0; cuadro(performance.now()); } else if (visible) arranca(); video.pause(); video.removeAttribute("src"); video.load(); caja.replaceChildren(); document.body.style.overflow = ""; pintarModo();
  if (history.state?.reel) history.back(); else if (REELS.some((r) => "#" + r.id === location.hash)) ruta("#inicio");
  /* Al cerrar, el navegador devuelve el foco a la carta y podría mover la página: se deja como estaba */
  $("#inicio").scrollLeft = 0; scrollTo({ top: alto, behavior: "instant" }); aterriza(); });
const reelDelEnlace = () => REELS.findIndex((r) => "#" + r.id === location.hash);
/* «Atrás» en toda la página: primero cierra el reel, después sube al inicio y solo desde el inicio, con un segundo toque, sale.
   Para eso se guarda un paso en el historial apenas la persona toca algo; los navegadores ignoran los pasos creados sin un toque */
let subiendo = 0;
try { history.scrollRestoration = "manual"; } catch {}
const guardar = () => { const u = navigator.userActivation; if (history.state || cine.open || (u && !u.hasBeenActive) || performance.now() < subiendo) return; try { history.pushState({ guarda: 1 }, "", location.href); } catch {} };
["pointerup", "touchend", "click", "keydown"].forEach((t) => addEventListener(t, guardar, { capture: true, passive: true }));
addEventListener("scroll", () => { if (scrollY > innerHeight * 0.4) guardar(); }, { passive: true });
const alNavegar = (e) => {
  if (e.type === "popstate" && !cine.open && window.cierraVideo?.()) return guardar();
  const i = reelDelEnlace();
  if (i >= 0) { if (!cine.open || i !== actual) verReel(i, true, false); }
  else if (cine.open) cine.close();
  else if (e.type === "popstate" && !history.state) {
    if (scrollY > 40) { subiendo = performance.now() + 1500; scrollTo({ top: 0, behavior: quieto ? "auto" : "smooth" }); }
    else avisar("Toca «atrás» otra vez para salir");
  }
};
addEventListener("popstate", alNavegar); addEventListener("hashchange", alNavegar);
/* Los enlaces del menú se desplazan sin sumar pasos al historial */
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]'), d = a && document.getElementById(a.getAttribute("href").slice(1)); if (!d) return;
  e.preventDefault(); d.scrollIntoView({ behavior: quieto ? "auto" : "smooth" }); d.tabIndex = -1; d.focus({ preventScroll: true });
});
/* Si alguien entra con el enlace directo a un reel, «retroceder» también lo lleva al inicio */
const desdeEnlace = () => { const i = reelDelEnlace(); if (i < 0) return; if (!history.state?.reel) { ruta("#inicio"); verReel(i); } else verReel(i, true, false); };

/* ---------- Portadas de los videos de abajo: se piden poco antes de llegar a ellas ---------- */
{
  const pide = (v) => { v.poster = v.dataset.poster; v.closest(".celular").style.backgroundImage = `url("${v.dataset.poster}")`; };
  const ojo = "IntersectionObserver" in window && new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { ojo.unobserve(e.target); pide(e.target.querySelector("video")); } }), { rootMargin: "900px 0px" });
  const empieza = () => $$(".celular").forEach((c) => (ojo ? ojo.observe(c) : pide($("video", c))));
  document.readyState === "complete" || scrollY > 200 ? empieza() : addEventListener("load", empieza, { once: true });
}

/* ---------- Videos de la página: uno a la vez ---------- */
$$("[data-video]").forEach((b) => { const v = $("#" + b.dataset.video); b.addEventListener("click", () => (movil.matches ? flotar(v) : v.play().catch(() => {}))); v.addEventListener("play", () => { b.hidden = true; }); });
$$(".celular video").forEach((v) => v.addEventListener("play", () => $$(".celular video").forEach((o) => o !== v && o.pause())));

/* ---------- Resultados ---------- */
const mil = (n) => n.toLocaleString("es-AR");
$("#medios").innerHTML = MEDIOS.map((m) => `<article class="medio"><header><img src="${m.logo}" alt="" loading="lazy" decoding="async"><div><a href="${m.url}" target="_blank" rel="noopener">${m.nombre}</a><span>${m.cargo}</span></div></header>
  ${m.redes.map(([n, v, d]) => `<div class="fila"><span>${n} ${d ? `<em>desde ${mil(d)}</em>` : d === 0 ? "<em>desde cero</em>" : ""}</span><b>${mil(v)}</b><div class="barra"><i style="width:${v / 1250}%"></i></div></div>`).join("")}
  <footer><span>${m.desde ? `De ${mil(m.desde)} a` : "En total"}</span><b>${mil(m.total)}</b></footer></article>`).join("");
if (!quieto) {
  const l = $(".logros"), c = $("#cifra"); let hecho;
  l.classList.add("espera");
  new IntersectionObserver(([e], o) => { if (!e.isIntersecting || hecho) return; hecho = 1; o.disconnect(); l.classList.remove("espera"); const t0 = performance.now();
    const f = (t) => { const p = Math.min(1, (t - t0) / 1300); c.textContent = mil(Math.round(484781 * (1 - (1 - p) ** 4))); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }, { threshold: 0.15 }).observe(l);
}

/* ---------- Servicios ---------- */
/* Los puntos que viajan por el diagrama solo se mueven mientras se ven */
const alVer = "IntersectionObserver" in window && new IntersectionObserver((es) => es.forEach((e) => { e.target.aLaVista = e.isIntersecting; $$("svg", e.target).forEach((s) => (e.isIntersecting ? s.unpauseAnimations?.() : s.pauseAnimations?.())); }), { rootMargin: "80px 0px" });
const servicios = $$("[data-servicio]").map((caja) => {
  const id = caja.dataset.servicio, { pasos, centro } = SERVICIOS[id], n = pasos.length, v = $("video", caja), r = 38.5, largo = 2 * Math.PI * r;
  const anillo = document.createElement("div"); anillo.className = "anillo";
  anillo.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="${r}"/><circle class="avance" cx="50" cy="50" r="${r}" pathLength="${n}" stroke-dasharray="${n}" stroke-dashoffset="${n}"/></svg>
    <div role="tablist" aria-label="Pasos">${pasos.map((p, i) => { const a = (-90 + (i * 360) / n) * rad; return `<button class="nodo" type="button" role="tab" id="${id}-tab-${i}" aria-controls="${id}-detalle" style="left:${50 + r * Math.cos(a)}%;top:${50 + r * Math.sin(a)}%"><b>${i + 1}</b>${p.nombre}</button>`; }).join("")}</div>
    <div class="centro"><p><span class="ciclo-c">${centro}</span><span class="paso-c"></span></p><div><button class="redondo" type="button" aria-label="Paso anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button class="redondo" type="button" aria-label="Paso siguiente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div></div>`;
  const det = document.createElement("div"); det.className = "detalle"; det.id = `${id}-detalle`; det.setAttribute("role", "tabpanel");
  caja.append(anillo, det); if (alVer) alVer.observe(det);
  const nota = document.createElement("p"); nota.className = "ejemplo"; nota.textContent = "Ejemplo ilustrativo con una marca ficticia. Si reproduces el reel, el círculo avanza con él."; caja.after(nota);
  const nodos = $$(".nodo", anillo), arco = $(".avance", anillo); let paso = 0;
  const pintar = () => {
    const p = pasos[paso];
    nodos.forEach((b, i) => { b.setAttribute("aria-selected", i === paso); b.tabIndex = i === paso ? 0 : -1; b.classList.toggle("hecho", i < paso); });
    arco.style.strokeDashoffset = n - paso; $(".paso-c", anillo).textContent = p.nombre; det.setAttribute("aria-labelledby", `${id}-tab-${paso}`);
    det.innerHTML = `<h3>${p.titulo}</h3><p>${p.texto}</p><div class="lienzo"></div><div class="recibes"><p><small>Qué recibe tu empresa</small>${p.recibes}</p>${p.apps.length ? `<div class="apps">${p.apps.map(app).join("")}</div>` : ""}</div><button class="ver" type="button">${ICONO.play}Ver este paso en el reel</button>`;
    GRAFICAS[p.grafica]($(".lienzo", det)); if (alVer && !det.aLaVista) $$("svg", det).forEach((s) => s.pauseAnimations?.());
    $(".ver", det).addEventListener("click", () => { if (movil.matches) return flotar(v, p.seg, false); saltar(p.seg); v.scrollIntoView({ block: "center", behavior: quieto ? "auto" : "smooth" }); });
  };
  const saltar = (s) => { const f = () => { v.currentTime = s + 0.05; v.play().catch(() => {}); }; if (v.readyState) f(); else { v.addEventListener("loadedmetadata", f, { once: true }); v.preload = "auto"; v.load(); } };
  const ir = (i, tocado) => { paso = (i + n) % n; pintar(); if (tocado && movil.matches) pasoVideo(v, pasos[paso].seg); else if (tocado && !v.paused) saltar(pasos[paso].seg); };
  nodos.forEach((b, i) => { b.addEventListener("click", () => ir(i, true)); b.addEventListener("keydown", (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); ir(i + d, true); nodos[paso].focus(); } }); });
  $$(".centro button", anillo).forEach((b, i) => b.addEventListener("click", () => ir(paso + (i ? 1 : -1), true)));
  v.addEventListener("timeupdate", () => { if (v.paused || v.seeking) return; let i = 0; pasos.forEach((p, j) => { if (v.currentTime >= p.seg) i = j; }); if (i !== paso) ir(i); });
  pintar();
  return { pintar };
});

desdeEnlace();
}
