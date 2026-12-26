/* Celular: medios y herramientas que se abren, y videos que salen de su lugar, flotan sobre la página y se mueven con el dedo */
{
const movil = matchMedia("(max-width:720px)"), calmo = matchMedia("(prefers-reduced-motion: reduce)").matches, q = (s, r = document) => r.querySelector(s), qq = (s) => [...document.querySelectorAll(s)];

/* ---------- Seguidores por red ---------- */
{
  const m = q("#medios"), b = document.createElement("button"); b.type = "button"; b.className = "por-red"; b.setAttribute("aria-controls", "medios");
  const pon = (si) => { m.classList.toggle("por-red-abierto", si); b.setAttribute("aria-expanded", si); b.textContent = si ? "Ocultar las redes" : "Ver seguidores por red"; };
  b.addEventListener("click", () => pon(b.getAttribute("aria-expanded") !== "true")); pon(false); m.after(b);
}

/* ---------- Herramientas: en computadora siempre abiertas, en celular en renglones ---------- */
const renglones = qq(".oficio h3").map((h, i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = h.textContent; const pon = (si) => { b.setAttribute("aria-expanded", si); h.classList.toggle("abierto", si); }; pon(!i); h.replaceChildren(b); b.addEventListener("click", () => pon(b.getAttribute("aria-expanded") !== "true")); return b; });
const segun = () => renglones.forEach((b) => (b.disabled = !movil.matches)); movil.addEventListener("change", segun); segun();

/* ---------- Video flotante: la página se sigue usando mientras se reproduce ---------- */
const caja = document.createElement("div"); caja.id = "flota"; caja.hidden = true; caja.setAttribute("role", "region");
caja.innerHTML = `<i class="agarre" aria-hidden="true"></i><button class="equis" type="button" aria-label="Cerrar el video"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
document.body.append(caja);
let w = null, casa = null, video = null, x = 0, puesto = false, turno = 0, avisado = false; const descartados = new Set(), TECHO = 94, BORDE = 14;
qq(".celular").forEach((c) => { const b = document.createElement("button"); b.type = "button"; b.className = "regresa"; b.textContent = "Toca para traerlo de vuelta"; b.addEventListener("click", () => cierraVideo()); c.append(b); });
/* Se ancla al borde que tiene más cerca. Así puede bajar hasta el final de la pantalla y, cuando reaparecen las barras del navegador, el propio navegador lo sube con el borde, sin cortarlo */
const sonda = document.createElement("i"); sonda.id = "sonda"; sonda.setAttribute("aria-hidden", "true"); document.body.append(sonda);
let abajo = true, d = 14;
const alto = () => sonda.getBoundingClientRect().bottom || innerHeight, base = () => (abajo ? alto() - caja.offsetHeight : 0), y = () => (abajo ? base() - d : d);
const en = (l, t) => `translate(${l}px,${t - base()}px)`;
/* Nunca queda fuera de la pantalla ni debajo del menú */
const ubica = (a, b) => {
  const H = alto(), h = caja.offsetHeight, t = Math.max(TECHO, Math.min(H - h - BORDE, b)); x = Math.max(BORDE, Math.min(innerWidth - caja.offsetWidth - BORDE, a));
  abajo = t + h / 2 > H / 2; d = abajo ? H - h - t : t; caja.classList.toggle("abajo", abajo); caja.style.transform = `translate(${x}px,${abajo ? -d : d}px)`;
};
const enCasa = () => { const a = casa.getBoundingClientRect(); return `${en(a.left, a.top)} scale(${a.width / caja.offsetWidth})`; };
const devuelve = () => { turno++; video.pause(); casa.prepend(w); w.classList.remove("usada", "volumen", "oculta"); q(".tocar", casa).hidden = false; casa.classList.remove("fuera"); caja.hidden = true; caja.getAnimations().forEach((a) => a.cancel()); w = video = casa = null; };
const salta = (v, seg) => { const f = () => (v.currentTime = seg + 0.05); v.readyState ? f() : v.addEventListener("loadedmetadata", f, { once: true }); };
window.flotar = (v, seg, acomoda = true) => {
  descartados.delete(v);
  if (video === v) { if (seg != null) salta(v, seg); v.play().catch(() => {}); return; }
  if (w) devuelve();
  video = v; w = v.closest(".repro"); casa = w.parentElement; const mio = ++turno; qq("video").forEach((o) => o !== v && o.pause());
  caja.hidden = false; caja.setAttribute("aria-label", q(".tocar", casa).getAttribute("aria-label")); caja.prepend(w); casa.classList.add("fuera"); v.play().catch(() => {}); if (seg != null) salta(v, seg);
  puesto ? ubica(x, y()) : ubica(innerWidth, innerHeight * 2);
  /* Si taparía lo que se está usando, la página sube hasta dejarlo libre arriba */
  const de = enCasa(), fila = q(".anillo", casa.parentElement) || casa, r = fila.getBoundingClientRect(), c = casa.getBoundingClientRect(), arriba = Math.min(r.top, c.top);
  if (acomoda && !puesto && (Math.max(r.bottom, c.bottom) > y() - 14 || arriba < TECHO - 6)) scrollBy({ top: arriba - TECHO, behavior: calmo ? "auto" : "smooth" });
  if (!calmo) caja.animate([{ transform: de }, { transform: en(x, y()) }], { duration: 460, easing: "cubic-bezier(.3,.75,.2,1)" });
  if (!avisado) { avisado = true; caja.classList.add("ayuda"); setTimeout(() => caja.classList.remove("ayuda"), 4200); }
};
/* La ruedita: tocar un paso lleva el video a ese momento. Si la persona ya lo cerró, solo cambia la explicación */
window.pasoVideo = (v, seg) => { if (!descartados.has(v)) flotar(v, seg); };
/* Devuelve si había un video abierto: así «Atrás» primero lo cierra */
window.cierraVideo = () => {
  if (!w) return false; descartados.add(video); if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  const c = casa.getBoundingClientRect(), mio = ++turno; video.pause(); if (calmo) { devuelve(); return true; }
  const cerca = c.bottom > 0 && c.top < innerHeight, aqui = en(x, y());
  caja.animate(cerca ? [{ transform: aqui }, { transform: enCasa() }] : [{ transform: aqui, opacity: 1 }, { transform: en(x, y() + 40), opacity: 0 }], { duration: cerca ? 340 : 220, easing: "cubic-bezier(.35,.1,.2,1)", fill: "forwards" }).finished.then(() => { if (mio === turno && w) devuelve(); }, () => {});
  return true;
};
q(".equis", caja).addEventListener("click", () => cierraVideo());

/* Se agarra de cualquier parte del video; los botones y las barras siguen funcionando. Un toque corto lo pausa, como siempre */
let jala = null, movio = false;
caja.addEventListener("pointerdown", (e) => { if (e.button || !e.isPrimary || e.target.closest(".mandos,.caja-vol,.equis")) return; movio = false; jala = { x: e.clientX, y: e.clientY, ox: x, oy: y() }; });
caja.addEventListener("pointermove", (e) => {
  if (!jala || !e.isPrimary) return; const dx = e.clientX - jala.x, dy = e.clientY - jala.y;
  if (!movio) { if (Math.hypot(dx, dy) < 8) return; movio = puesto = true; caja.classList.add("llevado"); caja.classList.remove("ayuda"); try { caja.setPointerCapture(e.pointerId); } catch {} }
  ubica(jala.ox + dx, jala.oy + dy);
});
/* Después de un arrastre, el navegador a veces no manda el «click» del toque siguiente: con el dedo, el toque se resuelve aquí y el click repetido se ignora */
let resuelto = 0;
["pointerup", "pointercancel"].forEach((t) => caja.addEventListener(t, (e) => {
  const toque = t === "pointerup" && jala && !movio && e.pointerType !== "mouse" && e.target.closest("video,.gran"); jala = null; caja.classList.remove("llevado"); if (movio) setTimeout(() => (movio = false), 90);
  if (toque) { resuelto = performance.now() + 450; q(".m-play", caja).click(); }
}));
caja.addEventListener("click", (e) => { if (movio || (e.target.closest("video,.gran") && performance.now() < resuelto)) { movio = false; e.stopPropagation(); e.preventDefault(); } }, true);
const reubica = () => { if (w && !jala && !document.fullscreenElement) puesto ? ubica(x, y()) : ubica(innerWidth, innerHeight * 2); };
addEventListener("resize", reubica); window.visualViewport?.addEventListener("resize", reubica);
movil.addEventListener("change", () => { if (!movil.matches && w && !document.fullscreenElement) devuelve(); });
}
