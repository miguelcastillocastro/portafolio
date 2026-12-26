/* Celular: medios y herramientas que se abren, y videos pequeños que crecen al tocarlos y vuelven a su lugar al cerrarlos */
{
const movil = matchMedia("(max-width:720px)"), calmo = matchMedia("(prefers-reduced-motion: reduce)").matches, q = (s, r = document) => r.querySelector(s), qq = (s) => [...document.querySelectorAll(s)];

/* ---------- Seguidores por red ---------- */
{
  const m = q("#medios"), b = document.createElement("button"); b.type = "button"; b.className = "por-red"; b.setAttribute("aria-controls", "medios");
  const pon = (si) => { m.classList.toggle("por-red-abierto", si); b.setAttribute("aria-expanded", si); b.textContent = si ? "Ocultar las redes" : "Ver seguidores por red"; };
  b.addEventListener("click", () => pon(b.getAttribute("aria-expanded") !== "true")); pon(false); m.after(b);
}

/* ---------- Herramientas: en computadora siempre abiertas, en celular en renglones ---------- */
const renglones = qq(".oficio h3").map((h, i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = h.textContent; b.setAttribute("aria-expanded", !i); h.replaceChildren(b); b.addEventListener("click", () => b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") !== "true")); return b; });
const segun = () => renglones.forEach((b) => (b.disabled = !movil.matches)); movil.addEventListener("change", segun); segun();

/* ---------- Video en grande ---------- */
const lupa = document.createElement("dialog"); lupa.id = "lupa"; lupa.className = "oscuro"; lupa.tabIndex = -1;
lupa.innerHTML = `<i class="fondo-l"></i><div class="barra-l"><span></span><button class="redondo" type="button" aria-label="Cerrar el video"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="sala"></div>`;
document.body.append(lupa);
const sala = q(".sala", lupa), fondo = q(".fondo-l", lupa); let w = null, casa = null, video = null, alto = 0, cerrando = false, turno = 0;
qq(".celular").forEach((c) => (c.style.backgroundImage = `url("${q("video", c).poster}")`));
const desdeCasa = () => { const a = casa.getBoundingClientRect(), b = w.getBoundingClientRect(); return `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width})`; };
window.agranda = (v, seg) => {
  if (lupa.open) return; video = v; w = v.closest(".repro"); casa = w.parentElement; alto = scrollY; const mio = ++turno, t = q(".tocar", casa).getAttribute("aria-label");
  qq("video").forEach((o) => o !== v && o.pause()); lupa.setAttribute("aria-label", t); q(".barra-l span", lupa).textContent = t;
  sala.append(w); lupa.showModal(); lupa.focus(); document.body.style.overflow = "hidden"; casa.style.visibility = "hidden";
  v.play().catch(() => {});
  if (seg != null) { const f = () => (v.currentTime = seg + 0.05); v.readyState ? f() : v.addEventListener("loadedmetadata", f, { once: true }); }
  try { history.pushState({ video: 1 }, "", location.href); } catch {}
  if (calmo) return;
  sala.classList.add("vuela"); fondo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 340, easing: "ease-out" });
  w.animate([{ transform: desdeCasa() }, { transform: "none" }], { duration: 440, easing: "cubic-bezier(.3,.75,.2,1)" }).finished.catch(() => {}).then(() => { if (mio === turno && !cerrando) sala.classList.remove("vuela"); });
};
const termina = () => {
  casa.prepend(w); w.classList.remove("usada", "volumen", "oculta"); q(".tocar", casa).hidden = false; casa.style.visibility = ""; sala.classList.remove("vuela"); lupa.close(); document.body.style.overflow = ""; scrollTo({ top: alto, behavior: "instant" }); cerrando = false; w = null;
  if (history.state?.video) history.back();
};
/* Devuelve si había un video abierto: así «Atrás» primero cierra el video */
window.cierraVideo = () => {
  if (!lupa.open) return false; if (cerrando) return true; cerrando = true; turno++; video.pause(); if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  if (calmo) { termina(); return true; }
  sala.classList.add("vuela"); const a = { duration: 340, easing: "cubic-bezier(.35,.1,.2,1)", fill: "forwards" }, va = w.animate([{ transform: "none" }, { transform: desdeCasa() }], a), f = fondo.animate([{ opacity: 1 }, { opacity: 0 }], a);
  va.finished.catch(() => {}).then(() => { termina(); va.cancel(); f.cancel(); }); return true;
};
q("button", lupa).addEventListener("click", cierraVideo);
lupa.addEventListener("cancel", (e) => { e.preventDefault(); cierraVideo(); });
}
