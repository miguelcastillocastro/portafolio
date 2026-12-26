/* Resultados: cada reel publicado se ve como su público desde arriba. Un punto son 10.000 reproducciones (o 1.000 me gusta), así que el tamaño de la figura también es un dato */
{
const caja = document.querySelector("#publico"), calmo = matchMedia("(prefers-reduced-motion: reduce)").matches, raton = matchMedia("(hover:hover)").matches, RED_N = { facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok" };
const nf = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, "."), corto = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1).replace(".", ",") + " M" : Math.round(n / 1000) + " mil");
caja.innerHTML = `<div class="lista-r" role="group" aria-label="Elegir un reel publicado">${RESULTADOS.map((r, i) => `<button type="button" aria-label="${r.tema}, ${r.medio} en ${RED_N[r.red]}, ${corto(r.vistas || r.gusta)} ${r.vistas ? "de reproducciones" : "me gusta"}"><i>${redSvg(r.red)}</i><span><b>${r.tema}</b><small>${r.medio}, en ${RED_N[r.red]}</small></span><em>${corto(r.vistas || r.gusta)}${r.vistas ? "" : "<small>me gusta</small>"}</em></button>`).join("")}</div>
  <div class="plaza"><a class="cuadro-r" target="_blank" rel="noopener"><img alt="" width="540" height="960"></a><div class="lona-r"><canvas aria-hidden="true"></canvas></div>
    <div class="dato-r"><p class="total-r"><b></b><span></span></p><h3></h3><p class="otros"></p><p class="hizo"><b>Qué hice</b> <span></span></p><p class="pie-r"><a class="boton chico" target="_blank" rel="noopener"></a><small></small></p></div></div>`;
const $ = (s) => caja.querySelector(s), botones = [...caja.querySelectorAll(".lista-r button")], lona = $("canvas"), g = lona.getContext("2d");
let actual = -1, puntos = [], ancho = 0, alto = 0, paso = 10, cuadro = 0, desde = 0, cuenta = 0, reloj = 0, tocado = false, visto = false, raza = null;

/* Reparte n puntos dentro de la figura: busca el tamaño en el que caben justos, con la misma separación siempre */
const reparte = (figura, n) => {
  const p = new Path2D(figura), dentro = (e) => { const s = []; const k = 24 * e, fil = paso * 0.88; for (let y = fil / 2, f = 0; y < k; y += fil, f++) for (let x = f % 2 ? paso : paso / 2; x < k; x += paso) if (g.isPointInPath(p, x / e, y / e)) s.push([x - k / 2, y - k / 2]); return s; };
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  let a = 1, b = 60; for (let i = 0; i < 16; i++) { const m = (a + b) / 2; dentro(m).length < n ? (a = m) : (b = m); }
  const s = dentro(b); g.restore(); while (s.length > n) s.splice(Math.floor(((s.length * 7919) % 97) / 97 * s.length), 1);
  const xs = s.map((q) => q[0]), ys = s.map((q) => q[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  return s.map(([x, y]) => [ancho / 2 + x - cx, alto / 2 + y - cy]);
};
const pinta = () => {
  const c = getComputedStyle(caja); g.clearRect(0, 0, ancho, alto); const r = paso * 0.34;
  for (const [tono, k] of [[c.getPropertyValue("--gente"), 0], [c.getPropertyValue("--gente2"), 1]]) { g.fillStyle = tono; g.beginPath(); for (const p of puntos) if (p.k === k && p.v > 0.02) { g.moveTo(p.x + r * p.v, p.y); g.arc(p.x, p.y, r * p.v, 0, 7); } g.fill(); }
};
/* Solo dibuja mientras algo se mueve; quieta no gasta nada */
const anda = () => {
  cuadro = 0; let vivo = false; const t = performance.now() - desde;
  for (const p of puntos) {
    let tx = p.tx, ty = p.ty; if (raza) { const dx = tx - raza.x, dy = ty - raza.y, d = Math.hypot(dx, dy) || 1, R = Math.min(62, ancho * 0.26); if (d < R) { tx += (dx / d) * (R - d) * 0.75; ty += (dy / d) * (R - d) * 0.75; } }
    if (t < p.d) { vivo = true; continue; }
    p.vx = (p.vx + (tx - p.x) * 0.028) * 0.8; p.vy = (p.vy + (ty - p.y) * 0.028) * 0.8; p.x += p.vx; p.y += p.vy; p.v += (p.tv - p.v) * 0.14;
    if (Math.abs(tx - p.x) + Math.abs(ty - p.y) + Math.abs(p.vx) + Math.abs(p.vy) > 0.25 || Math.abs(p.tv - p.v) > 0.02) vivo = true;
  }
  pinta(); if (vivo) mueve(); else puntos = puntos.filter((p) => p.tv);
};
const mueve = () => { if (!cuadro) cuadro = requestAnimationFrame(anda); };
const forma = (salto) => {
  const r = RESULTADOS[actual], n = Math.round(r.vistas ? r.vistas / 10000 : r.gusta / 1000), s = reparte(r.figura, n); desde = performance.now();
  /* Los que faltan entran desde los bordes, los que sobran se van caminando */
  while (puntos.length < n) { const a = Math.random() * 6.283; puntos.push({ x: ancho / 2 + Math.cos(a) * ancho * 0.62, y: alto / 2 + Math.sin(a) * alto * 0.62, vx: 0, vy: 0, v: 0, k: Math.random() < 0.16 ? 1 : 0 }); }
  puntos.forEach((p, i) => { const q = s[i]; if (q) { p.tx = q[0]; p.ty = q[1]; p.tv = 1; } else { const a = Math.atan2(p.y - alto / 2, p.x - ancho / 2); p.tx = ancho / 2 + Math.cos(a) * ancho * 0.6; p.ty = alto / 2 + Math.sin(a) * alto * 0.6; p.tv = 0; } p.d = salto ? 0 : Math.random() * 260; if (salto) { p.x = p.tx; p.y = p.ty; p.v = p.tv; } });
  salto ? pinta() : mueve();
};
const mide = () => {
  const c = lona.parentElement.getBoundingClientRect(), z = Math.min(devicePixelRatio || 1, 2); if (!c.width || (Math.abs(c.width - ancho) < 1 && Math.abs(c.height - alto) < 1)) return;
  ancho = c.width; alto = c.height; paso = Math.min(ancho, alto) / 35; lona.width = ancho * z; lona.height = alto * z; g.setTransform(z, 0, 0, z, 0, 0); if (actual >= 0 && visto) forma(true);
};
const numero = (r) => {
  const mio = ++cuenta, meta = r.vistas || r.gusta, b = $(".total-r b"), t0 = performance.now(), fmt = (n) => (r.vistas ? (n / 1e6).toFixed(1).replace(".", ",") : nf(Math.round(n)));
  $(".total-r span").textContent = r.vistas ? "millones de reproducciones" : "me gusta"; if (calmo) return (b.textContent = fmt(meta));
  const f = () => { if (mio !== cuenta) return; const k = Math.min(1, (performance.now() - t0) / 1100); b.textContent = fmt(meta * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(f); }; f();
};
const elige = (i) => {
  if (i === actual) return; actual = i; const r = RESULTADOS[i];
  botones.forEach((b, j) => b.setAttribute("aria-pressed", j === i)); $("h3").textContent = r.titulo;
  $(".otros").innerHTML = [r.vistas && [r.gusta, r.red === "facebook" ? "reacciones" : "me gusta"], [r.comentan, "comentarios"], r.comparten && [r.comparten, "compartidos"]].filter(Boolean).map(([n, t]) => `<span><b>${nf(n)}</b> ${t}</span>`).join("");
  $(".hizo span").textContent = r.hice; const a = $(".pie-r a"); a.href = r.url; a.textContent = `Ver el original en ${RED_N[r.red]}`; $(".pie-r small").textContent = r.vistas ? "Cada punto son 10.000 reproducciones. Tócalos" : "Aquí cada punto son 1.000 me gusta. Tócalos";
  const c = $(".cuadro-r"), f = $(".cuadro-r img"); c.href = r.url; c.setAttribute("aria-label", `${r.titulo}. Ver el original en ${RED_N[r.red]}`); f.src = `img/portada-${r.foto}.webp`; if (!calmo) f.animate([{ opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1 }], { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" });
  numero(r); forma(calmo);
};
/* Avanza solo hasta que alguien toca; desde ahí manda la persona */
const sigue = () => { clearTimeout(reloj); caja.classList.toggle("solo", !tocado && visto && !calmo); if (!tocado && visto && !calmo) reloj = setTimeout(() => { elige((actual + 1) % RESULTADOS.length); sigue(); }, 6500); };
const para = () => { if (tocado) return; tocado = true; sigue(); };
botones.forEach((b, i) => b.addEventListener("click", () => { para(); elige(i); }));
caja.addEventListener("focusin", (e) => { if (e.target.matches(":focus-visible")) para(); }); $(".dato-r").addEventListener("pointerdown", para);
/* La gente se abre donde la tocan y vuelve a su lugar. Con el cursor basta con pasar; con el dedo, un toque la hace saltar y deslizar de lado la va abriendo. Hacia arriba o abajo la página baja como siempre */
if (!calmo) {
  const donde = (e) => { const c = lona.getBoundingClientRect(); return { x: e.clientX - c.left, y: e.clientY - c.top }; };
  const salta = (o) => { const R = ancho * 0.42; for (const p of puntos) { const dx = p.x - o.x, dy = p.y - o.y, d = Math.hypot(dx, dy) || 1; if (d < R) { const f = (1 - d / R) * ancho * 0.075; p.vx += (dx / d) * f; p.vy += (dy / d) * f; } } };
  lona.addEventListener("pointerdown", (e) => { raza = donde(e); para(); salta(raza); mueve(); });
  lona.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse" && !raza) return; raza = donde(e); if (raton) para(); mueve(); });
  const suelta = () => { raza = null; mueve(); };
  lona.addEventListener("pointerleave", suelta); lona.addEventListener("pointercancel", suelta); lona.addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") setTimeout(suelta, 180); });
}
new ResizeObserver(mide).observe(lona.parentElement); mide();
new MutationObserver(() => { if (visto) pinta(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-modo"] });
new IntersectionObserver(([e]) => { visto = e.isIntersecting; if (visto && actual < 0) { mide(); elige(0); RESULTADOS.forEach((r) => (new Image().src = `img/portada-${r.foto}.webp`)); } sigue(); }, { threshold: 0.25 }).observe($(".plaza"));
}
