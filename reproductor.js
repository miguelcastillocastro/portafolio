/* Reproductor propio. Reemplaza los controles del navegador (y su menú de descarga) por unos con el estilo de la página.
   Tocar el video lo pausa o lo sigue, como en Instagram. Los controles se esconden solos mientras se reproduce. */
const IR = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="l" d="M8.500 5.200c0-.9 1-1.500 1.800-1l10 6.300c.7.500.7 1.500 0 2l-10 6.300c-.8.5-1.800-.1-1.800-1z" transform="translate(-1.500 .5)"/></svg>',
  pausa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="l" d="M7.500 5h2a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM14.500 5h2a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/></svg>',
  otra: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.300-5.200M7 3v4h4"/></svg>',
  sonido: '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="l" d="M4 9.500v5h3.200l4.300 3.700V5.800L7.200 9.500z"/><path d="M15 9.200a4 4 0 0 1 0 5.600M17.600 6.600a7.600 7.600 0 0 1 0 10.800"/></svg>',
  bajo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="l" d="M4 9.500v5h3.200l4.300 3.700V5.800L7.200 9.500z"/><path d="M15 9.200a4 4 0 0 1 0 5.600"/></svg>',
  mudo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="l" d="M4 9.500v5h3.200l4.300 3.700V5.800L7.200 9.500z"/><path d="M15.500 9.500l5 5M20.500 9.500l-5 5"/></svg>',
  grande: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>',
  chica: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/></svg>',
};

/* El volumen elegido vale para todos los videos de la página. En iPhone el sistema no deja cambiarlo desde una web: ahí el botón solo silencia */
let volumen = 1;
const DEJA_VOLUMEN = (() => { const t = document.createElement("video"); t.volume = 0.5; return t.volume === 0.5; })();

function crearReproductor(v, alDeslizar) {
  const w = document.createElement("div"); w.className = "repro"; v.replaceWith(w); w.append(v);
  v.controls = false; v.disablePictureInPicture = true; v.disableRemotePlayback = true; v.setAttribute("controlslist", "nodownload noplaybackrate noremoteplayback");
  w.insertAdjacentHTML("beforeend", `<button class="gran" type="button"></button><i class="carga" aria-hidden="true"></i>
    <div class="mandos"><input class="linea" type="range" min="0" max="1000" value="0" step="1" aria-label="Avanzar en el video">
      <div><button class="m-play" type="button"></button><span class="tiempo">0:00</span><button class="m-son" type="button"></button><button class="m-pan" type="button"></button></div></div><div class="caja-vol"><input class="vol" type="range" min="0" max="100" value="100" step="1" aria-label="Volumen" aria-orientation="vertical"></div>`);
  const q = (s) => w.querySelector(s), gran = q(".gran"), linea = q(".linea"), tiempo = q(".tiempo"), bPlay = q(".m-play"), bSon = q(".m-son"), vol = q(".vol"), cajaVol = q(".caja-vol"), bPan = q(".m-pan");
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  let relojVol, reloj, arrastra = false, toque = null, deslizo = false, dedo = false;

  const pinta = () => {
    const anda = !v.paused && !v.ended, t = v.ended ? "Repetir" : anda ? "Pausar" : "Reproducir";
    w.classList.toggle("anda", anda); gran.innerHTML = v.ended ? IR.otra : IR.play; bPlay.innerHTML = v.ended ? IR.otra : anda ? IR.pausa : IR.play;
    gran.setAttribute("aria-label", t); bPlay.setAttribute("aria-label", t); gran.tabIndex = -1;
  };
  const ajustando = () => w.classList.contains("volumen");
  const pintaSon = () => {
    const m = v.muted || !v.volume, n = m ? 0 : Math.round(v.volume * 100); const ic = m ? "mudo" : n < 50 ? "bajo" : "sonido"; if (bSon.dataset.ic !== ic) { bSon.dataset.ic = ic; bSon.innerHTML = IR[ic]; }
    bSon.setAttribute("aria-label", DEJA_VOLUMEN && !ajustando() ? "Volumen" : m ? "Activar el sonido" : "Quitar el sonido");
    vol.value = n; vol.style.setProperty("--p", n + "%"); vol.setAttribute("aria-valuetext", n + " %");
  };
  /* La barra de volumen es vertical y aparte de la de avance. Con el cursor sale al acercarse al icono; con el dedo, al tocarlo. Con la barra abierta, el icono silencia. Se cierra sola */
  const cierraVol = () => { clearTimeout(relojVol); if (!ajustando()) return; if (!dedo && (bSon.matches(":hover") || cajaVol.matches(":hover"))) { relojVol = setTimeout(cierraVol, 600); return; } w.classList.remove("volumen"); pintaSon(); muestra(); };
  const abreVol = () => { w.classList.add("volumen"); w.classList.remove("oculta"); pintaSon(); clearTimeout(relojVol); relojVol = setTimeout(cierraVol, 4000); };
  if (DEJA_VOLUMEN) [bSon, cajaVol].forEach((n) => {
    n.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { abreVol(); clearTimeout(relojVol); } });
    n.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse" && !e.buttons) { clearTimeout(relojVol); relojVol = setTimeout(cierraVol, 600); } });
  });
  /* Se actualiza con timeupdate (unas 4 veces por segundo) y solo si algo cambió. Hacerlo en cada cuadro obligaba al celular a redibujar los mandos sin parar */
  const avance = () => {
    const d = v.duration || 0, n = arrastra ? +linea.value : d ? Math.round((v.currentTime / d) * 1000) : 0, t = d ? `${mmss(v.currentTime)} / ${mmss(Math.round(d))}` : "0:00";
    if (+linea.value !== n) linea.value = n;
    if (linea.dataset.n !== String(n)) { linea.dataset.n = n; linea.style.setProperty("--p", n / 10 + "%"); }
    if (tiempo.textContent !== t) { tiempo.textContent = t; linea.setAttribute("aria-valuetext", t); }
  };
  const muestra = () => { w.classList.remove("oculta"); clearTimeout(reloj); reloj = setTimeout(() => { if (!v.paused && !arrastra && !ajustando() && !w.contains(document.activeElement?.matches(":focus-visible") ? document.activeElement : null)) w.classList.add("oculta"); }, 2200); };
  const alterna = () => { v.paused || v.ended ? v.play().catch(() => {}) : v.pause(); muestra(); };
  const pantalla = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (w.requestFullscreen) w.requestFullscreen().catch(() => {});
    else if (v.webkitEnterFullscreen) try { v.webkitEnterFullscreen(); } catch {}
  };

  ["play", "pause", "ended", "emptied"].forEach((e) => v.addEventListener(e, () => { pinta(); avance(); muestra(); }));
  ["loadedmetadata", "seeked", "timeupdate"].forEach((e) => v.addEventListener(e, avance));
  v.addEventListener("volumechange", pintaSon);
  v.addEventListener("waiting", () => w.classList.add("espera")); ["playing", "pause", "canplay", "emptied"].forEach((e) => v.addEventListener(e, () => w.classList.remove("espera")));
  v.addEventListener("play", () => w.classList.add("usada"));
  gran.addEventListener("click", alterna); bPlay.addEventListener("click", alterna);
  v.addEventListener("click", () => { if (deslizo) { deslizo = false; return; } alterna(); });
  bSon.addEventListener("click", () => {
    if (movio) { movio = false; return; }
    if (DEJA_VOLUMEN && !ajustando()) return abreVol();
    if (v.muted || !v.volume) { v.muted = false; if (!v.volume) v.volume = volumen; } else v.muted = true;
    DEJA_VOLUMEN ? abreVol() : muestra();
  });
  vol.addEventListener("input", () => { const n = vol.value / 100; v.muted = false; v.volume = n; abreVol(); });
  vol.addEventListener("change", () => { if (+vol.value) volumen = vol.value / 100; });
  /* Arrastre propio: los navegadores del celular no siguen el dedo en una barra vertical. Funciona sobre la barra y también empezando en el icono.
     El dedo usa eventos táctiles, que se pueden reservar por completo; el ratón, los de puntero */
  let movio = false, jala = null;
  const segunY = (y) => { const c = vol.getBoundingClientRect(); pone((c.bottom - 7 - y) / (c.height - 14)); };
  const pone = (n) => { v.muted = false; v.volume = Math.max(0, Math.min(1, n)); };
  const toma = (n, y) => { movio = false; jala = { n, y, desde: v.muted ? 0 : v.volume }; if (n === cajaVol) { abreVol(); clearTimeout(relojVol); segunY(y); } };
  const lleva = (y) => {
    if (jala.n === cajaVol) return segunY(y);
    if (!movio) { if (Math.abs(y - jala.y) < 6) return; movio = true; jala.y = y; abreVol(); clearTimeout(relojVol); }
    pone(jala.desde + (jala.y - y) / (vol.getBoundingClientRect().height - 14));
  };
  const suelta = () => { if (!jala) return; const barra = jala.n === cajaVol; jala = null; if (v.volume) volumen = v.volume; if (barra || movio) abreVol(); if (movio) setTimeout(() => (movio = false), 60); };
  if (DEJA_VOLUMEN) {
    [cajaVol, bSon].forEach((n) => {
      n.addEventListener("touchstart", (e) => { e.stopPropagation(); if (e.touches.length > 1) return; if (n === cajaVol && e.cancelable) e.preventDefault(); toma(n, e.touches[0].clientY); }, { passive: false });
      n.addEventListener("touchmove", (e) => { e.stopPropagation(); if (e.cancelable) e.preventDefault(); if (jala) lleva(e.touches[0].clientY); }, { passive: false });
      ["touchend", "touchcancel"].forEach((t) => n.addEventListener(t, suelta));
    });
    cajaVol.addEventListener("pointerdown", (e) => { if (e.pointerType === "touch" || e.button) return; try { cajaVol.setPointerCapture(e.pointerId); } catch {} toma(cajaVol, e.clientY); });
    cajaVol.addEventListener("pointermove", (e) => { if (e.pointerType !== "touch" && jala) lleva(e.clientY); });
    ["pointerup", "pointercancel"].forEach((t) => cajaVol.addEventListener(t, (e) => { if (e.pointerType !== "touch") suelta(); }));
  }
  document.addEventListener("pointerdown", (e) => { if (ajustando() && !cajaVol.contains(e.target) && !bSon.contains(e.target)) cierraVol(); }, { passive: true });
  v.addEventListener("play", () => { if (v.volume && v.volume !== volumen) v.volume = volumen; });
  bPan.addEventListener("click", pantalla); v.addEventListener("dblclick", () => { if (!dedo) pantalla(); }); w.addEventListener("pointerdown", (e) => { dedo = e.pointerType !== "mouse"; }, { capture: true, passive: true });
  document.addEventListener("fullscreenchange", () => { const f = document.fullscreenElement === w; w.classList.toggle("llena", f); bPan.innerHTML = f ? IR.chica : IR.grande; bPan.setAttribute("aria-label", f ? "Salir de pantalla completa" : "Pantalla completa"); });
  linea.addEventListener("input", () => { arrastra = true; if (v.duration) v.currentTime = (linea.value / 1000) * v.duration; avance(); muestra(); });
  linea.addEventListener("change", () => { arrastra = false; avance(); muestra(); });
  w.addEventListener("pointermove", (e) => e.pointerType === "mouse" && muestra()); w.addEventListener("focusin", muestra);
  w.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse" && !v.paused && !arrastra && !ajustando()) w.classList.add("oculta"); });
  w.addEventListener("contextmenu", (e) => e.preventDefault());
  w.addEventListener("keydown", (e) => { const k = e.key.toLowerCase(); if (k === "m") { v.muted = !v.muted; if (!v.muted && !v.volume) v.volume = volumen; muestra(); } else if (k === "f") pantalla(); else if (k === "k" || (k === " " && e.target === linea)) { e.preventDefault(); alterna(); } });

  /* Deslizar hacia los lados pasa al reel siguiente o al anterior */
  if (alDeslizar) {
    const ini = (e) => { deslizo = false; toque = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; };
    const fin = (e) => { if (!toque) return; const dx = e.changedTouches[0].clientX - toque.x, dy = e.changedTouches[0].clientY - toque.y; toque = null; if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6 && !document.fullscreenElement) { deslizo = true; setTimeout(() => (deslizo = false), 400); alDeslizar(dx < 0 ? 1 : -1); } };
    [v, gran].forEach((n) => { n.addEventListener("touchstart", ini, { passive: true }); n.addEventListener("touchend", fin, { passive: true }); });
  }
  bPan.innerHTML = IR.grande; bPan.setAttribute("aria-label", "Pantalla completa"); pinta(); pintaSon(); avance();
  return w;
}
