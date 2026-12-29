/* Lo que se puede tocar después del círculo: la foto que se vuelve detective, los comentarios que se ordenan y las entradas al bajar */
{
const q = (s, r = document) => r.querySelector(s), qq = (s, r = document) => [...r.querySelectorAll(s)];
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- La foto se vuelve el detective de «¿Quién mató a este reel?» ---------- */
{
  const marco = q(".retrato"), foto = q("img", marco), lona = document.createElement("canvas"), det = document.createElement("div"), boton = document.createElement("button"), caso = document.createElement("button");
  lona.className = "lona"; lona.hidden = true; det.className = "detective"; det.setAttribute("aria-hidden", "true");
  boton.type = "button"; boton.className = "cambia"; boton.setAttribute("aria-pressed", "false"); boton.innerHTML = "<span>Toca la foto</span>"; boton.setAttribute("aria-label", "Convertir la foto en el detective pixelado");
  caso.type = "button"; caso.className = "caso"; caso.textContent = "Ver su caso"; caso.tabIndex = -1;
  marco.append(lona, det, boton, caso);
  let es = false, turno = 0, reloj;
  const pinta = (t) => {
    const w = marco.clientWidth, h = marco.clientHeight, a = marco.getBoundingClientRect(), b = foto.getBoundingClientRect(), g = lona.getContext("2d"), m = document.createElement("canvas");
    lona.width = w; lona.height = h; m.width = Math.ceil(w / t); m.height = Math.ceil(h / t);
    m.getContext("2d").drawImage(foto, (b.left - a.left) / t, (b.top - a.top) / t, b.width / t, b.height / t); g.imageSmoothingEnabled = false; g.drawImage(m, 0, 0, m.width * t, m.height * t);
  };
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  const cambia = async (si) => {
    if (si === es) return; es = si; const mio = ++turno; clearInterval(reloj); boton.setAttribute("aria-pressed", si); marco.classList.toggle("pixel", si); caso.tabIndex = si ? 0 : -1;
    const fin = () => { lona.hidden = true; foto.style.visibility = si ? "hidden" : ""; det.classList.toggle("ve", si); };
    if (calmo || !foto.complete) return fin();
    if (!si) det.classList.remove("ve");
    foto.style.visibility = "hidden"; lona.hidden = false;
    for (const t of si ? [5, 9, 15, 23, 32] : [32, 23, 15, 9, 5]) { if (mio !== turno) return; pinta(t); await espera(62); }
    if (mio !== turno) return; fin();
    if (si) { let k = 0; reloj = setInterval(() => { k++; det.dataset.pose = k % 7 === 6 ? 4 : k % 14 > 8 ? 2 : 1; }, 420); det.dataset.pose = 3; }
  };
  marco.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") cambia(true); });
  marco.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") cambia(false); });
  /* Se mira con qué se tocó de verdad: algunos celulares dicen que tienen ratón y el toque no hacía nada. Con el ratón ya cambió al pasar por encima */
  let conRaton = false;
  boton.addEventListener("pointerdown", (e) => { conRaton = e.pointerType === "mouse"; });
  boton.addEventListener("click", (e) => { if (e.detail && conRaton) return; cambia(!es); });
  caso.addEventListener("click", () => abrirReel("animacion-2"));
  /* Fuera de la vista vuelve a ser la foto y no gasta nada */
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) cambia(false); }).observe(marco);
}

/* ---------- Comentarios que se ordenan al tocarlos ---------- */
{
  const caja = q("[data-tablero]"), LISTA = OPINION.comentarios.filter((c) => c[4] || !matchMedia("(max-width:720px)").matches), GR = { elogio: "Le gusta", duda: "Duda", queja: "Se queja" };
  const t = document.createElement("div"); t.className = "tablero"; caja.append(t);
  t.innerHTML = `<div class="tab-cab"><p class="leer" aria-live="polite"></p><button class="boton chico claro" type="button"></button></div>
    <div class="sueltos">${LISTA.map(([n, r, x, g], i) => `<button class="suelto" type="button" data-g="${g}" style="--r:${[-3, 2, -1.500, 3, -2, 1.500, -2.500, 2.500, -1, 2, -3, 1][i % 12]}deg"><small>${n}, en ${r}</small><span>${x}</span></button>`).join("")}</div>
    <div class="grupos">${Object.entries(GR).map(([k, n]) => `<div class="grupo ${k}"><h3>${n}<b>0</b></h3><div></div></div>`).join("")}</div>
    <div class="hallazgo" hidden><div><small>Lo que nadie había visto</small><h3>${OPINION.hallazgo[0]}</h3><p>${OPINION.hallazgo[1]}</p></div><ol>${OPINION.mejoras.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join("")}</ol></div>`;
  const cartas = qq(".suelto", t), sueltos = q(".sueltos", t), leer = q(".leer", t), todo = q(".tab-cab button", t), hallazgo = q(".hallazgo", t), total = cartas.length; let en = 0, turno = 0;
  const cuenta = () => {
    en = cartas.filter((c) => c.classList.contains("listo")).length; Object.keys(GR).forEach((k) => (q(`.grupo.${k} b`, t).textContent = q(`.grupo.${k}>div`, t).children.length));
    leer.innerHTML = en === total ? `${total} comentarios <span>leídos y ordenados</span>` : en ? `${total - en} por leer <span>toca otro, o deja que se ordenen solos</span>` : `${total} comentarios <span>que nadie había leído. Toca uno</span>`;
    todo.textContent = en === total ? "Mezclar otra vez" : "Ordenar todos"; t.classList.toggle("lleno", en === total); hallazgo.hidden = en !== total;
  };
  /* Cada carta viaja desde donde estaba hasta su lugar nuevo */
  const mueve = (fn, dura = 460) => {
    const a = new Map(cartas.map((c) => [c, c.getBoundingClientRect()])); fn(); cuenta(); if (calmo) return;
    cartas.forEach((c) => { const x = a.get(c), y = c.getBoundingClientRect(); if (!y.width || (Math.abs(x.left - y.left) < 1 && Math.abs(x.top - y.top) < 1)) return; c.animate([{ transform: `translate(${x.left + x.width / 2 - y.left - y.width / 2}px,${x.top + x.height / 2 - y.top - y.height / 2}px)` }, { transform: "none" }], { duration: dura, easing: "cubic-bezier(.2,.8,.2,1)", composite: "add" }); });
  };
  /* Mientras se ordena, el tablero no se encoge: así la página no salta */
  const ordena = (c) => { if (c.classList.contains("listo")) return; if (!t.style.minHeight) t.style.minHeight = t.offsetHeight + "px"; mueve(() => { c.classList.add("listo"); c.tabIndex = -1; q(`.grupo.${c.dataset.g}>div`, t).append(c); }); };
  cartas.forEach((c) => c.addEventListener("click", () => ordena(c)));
  todo.addEventListener("click", async () => {
    const mio = ++turno;
    if (en === total) return mueve(() => (t.style.minHeight = "", cartas).forEach((c) => { c.classList.remove("listo"); c.tabIndex = 0; sueltos.append(c); }), 620);
    for (const c of cartas.filter((x) => !x.classList.contains("listo"))) { if (mio !== turno) return; ordena(c); if (!calmo) await new Promise((r) => setTimeout(r, 110)); }
  });
  cuenta();
}

/* ---------- Entradas al bajar: solo títulos y bloques, nunca los párrafos sueltos ---------- */
if (!calmo && "IntersectionObserver" in window) {
  const n = qq(".bio h2,.datos li,.presenta,.cifra,.medio,.oficio>div,.titular h2,.titular>div,.publico>*,.taller>*,.tablero,.cierre-pie>div,.hablemos").filter((e) => e.getBoundingClientRect().top > innerHeight * 0.9);
  const ojo = new IntersectionObserver((es) => { es.filter((e) => e.isIntersecting).forEach((e, i) => { ojo.unobserve(e.target); e.target.style.transitionDelay = Math.min(i, 5) * 70 + "ms"; e.target.classList.add("entro"); setTimeout(() => { e.target.classList.remove("entra", "entro"); e.target.style.transitionDelay = ""; }, 1300); }); }, { rootMargin: "0px 0px -9% 0px" });
  n.forEach((e) => { e.classList.add("entra"); ojo.observe(e); });
}
}
