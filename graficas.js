/* Gráficas del análisis de redes. Todas usan datos de ejemplo: los mismos que aparecen en el reel. */
const mover = !matchMedia("(prefers-reduced-motion: reduce)").matches;
const activar = (nodos, fn) => nodos.forEach((n, i) => {
  n.addEventListener("click", () => fn(i));
  n.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && fn(i));
  n.addEventListener("focus", () => fn(i));
  if (n.tagName !== "BUTTON") n.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), fn(i)));
});

/* Curva de permanencia: porcentaje que sigue viendo en cada segundo */
const ANTES = [100, 91, 80, 46, 40, 37, 35, 33, 32, 31, 30, 29, 28, 27, 27, 26, 25, 25, 24, 24, 23, 23, 22, 22, 21, 21, 20, 20, 19, 19, 18];
const DESPUES = [100, 93, 83, 73, 70, 68, 66, 65, 63, 62, 61, 59, 58, 57, 56, 55, 54, 53, 52, 51, 50, 49, 48, 47, 46, 45, 44, 43, 43, 42, 41];
const px = (s) => 34 + s * (322 / 30), py = (v) => 178 - v * 1.6;
const linea = (d) => d.map((v, s) => `${s ? "L" : "M"}${px(s).toFixed(1)} ${py(v).toFixed(1)}`).join("");
const ejes = [0, 50, 100].map((v) => `<line x1="34" x2="356" y1="${py(v)}" y2="${py(v)}" stroke="var(--linea)"/><text class="s" x="26" y="${py(v) + 5}" text-anchor="end">${v}</text>`).join("")
  + [0, 10, 20, 30].map((s) => `<text class="s" x="${px(s)}" y="199" text-anchor="${s ? s === 30 ? "end" : "middle" : "start"}">0:${String(s).padStart(2, "0")}</text>`).join("");

const GRAFICAS = {
  conectar(el) {
    const redes = Object.keys(RED), y = (i) => 6 + i * 57;
    el.innerHTML = `<svg viewBox="0 0 360 226" role="img" aria-label="Instagram, Facebook, TikTok y YouTube se conectan a Metricool, y Metricool a Claude">${DEGRADADO}
      ${redes.map((r, i) => `<path id="hilo${i}" d="M46 ${y(i) + 22}C100 ${y(i) + 22} 104 104 158 104" fill="none" style="stroke:var(--gris);stroke-width:2"/>`).join("")}
      <path id="hilo4" d="M222 104H290" style="stroke:var(--rosa);stroke-width:2.5"/>
      ${mover ? redes.map((r, i) => `<circle r="4.500" fill="var(--rosa)"><animateMotion dur="2.600s" begin="-${i * 0.65}s" repeatCount="indefinite"><mpath href="#hilo${i}"/></animateMotion></circle>`).join("") + `<circle r="5.500" fill="var(--rosa)"><animateMotion dur="1.300s" repeatCount="indefinite"><mpath href="#hilo4"/></animateMotion></circle>` : ""}
      ${redes.map((r, i) => `<svg x="0" y="${y(i)}" width="46" height="46" viewBox="0 0 64 64">${RED[r]}</svg>`).join("")}
      <image href="img/apps/metricool_icono.svg" x="158" y="72" width="64" height="64" style="clip-path:inset(0 round 16px)"/><text x="190" y="160" text-anchor="middle">Metricool</text>
      <rect x="290" y="70" width="68" height="68" rx="18" fill="#fff" stroke="var(--linea)"/><image href="img/apps/claude.png" x="296" y="76" width="56" height="56"/><text x="324" y="160" text-anchor="middle">Claude</text></svg>`;
  },

  investigar(el) {
    const d = [["Lunes", 31], ["Martes", 34], ["Miércoles", 32], ["Jueves", 71], ["Viernes", 36], ["Sábado", 33], ["Domingo", 35]];
    el.innerHTML = `<p class="leer"></p><svg viewBox="0 0 360 190"><line x1="0" x2="360" y1="156" y2="156" stroke="var(--linea)"/>${d.map(([n, v], i) => `<g class="col${i === 3 ? " pico" : ""}" tabindex="0" role="button" aria-label="${n}, ${v} mil vistas"><rect class="toque" x="${i * 51.4}" y="0" width="51" height="186"/><path class="m" style="stroke:none" d="M${i * 51.4 + 14} 156V${160 - v * 2}q0-4 4-4h16q4 0 4 4V156z"/><text class="${i === 3 ? "" : "s"}" x="${i * 51.4 + 26}" y="178" text-anchor="middle">${"LMMJVSD"[i]}</text></g>`).join("")}</svg>`;
    const f = (i) => { el.querySelector(".leer").innerHTML = `${d[i][0]}, ${d[i][1]} mil vistas <span>${i === 3 ? "El doble de lo habitual, aquí hay algo que mirar" : "Dentro de lo normal"}</span>`; };
    activar(el.querySelectorAll(".col"), f); f(3);
  },

  retencion(el) {
    el.innerHTML = `<p class="leer" aria-live="polite"></p><svg viewBox="0 0 360 204" role="img" aria-label="Porcentaje de personas que sigue viendo en cada segundo. Cae del 80 al 46 por ciento en el segundo tres"><rect x="${px(2)}" y="${py(100)}" width="${px(3) - px(2)}" height="160" fill="var(--rosa)" opacity=".16"/>${ejes}
      <path d="${linea(ANTES)}" style="stroke:var(--ciruela);stroke-width:2.500" class="curva"/><line class="guia" y1="${py(100)}" y2="178" stroke="var(--suave)"/><circle class="punto" r="7" fill="var(--rosa)" stroke="var(--panel)" stroke-width="2.500"/></svg>
      <input type="range" id="seg-retencion" min="0" max="30" value="3" aria-label="Segundo del video">`;
    if (document.documentElement.dataset.modo === "noche") el.querySelector(".curva").style.stroke = "var(--lila)";
    const r = el.querySelector("input"), g = el.querySelector(".guia"), c = el.querySelector(".punto");
    const f = () => { const s = +r.value; g.setAttribute("x1", px(s)); g.setAttribute("x2", px(s)); c.setAttribute("cx", px(s)); c.setAttribute("cy", py(ANTES[s]));
      el.querySelector(".leer").innerHTML = `Segundo ${s}, sigue el ${ANTES[s]} % <span>${s === 3 ? "Aquí se va la gente, hay que revisar el gancho" : s < 3 ? "El video recién empieza" : "Los que quedan, se quedan"}</span>`; };
    r.addEventListener("input", f); f();
    el.querySelector("svg").addEventListener("pointermove", (e) => { const b = e.currentTarget.getBoundingClientRect(); r.value = Math.round(((e.clientX - b.left) / b.width * 360 - 34) / (322 / 30)); f(); });
  },

  otros(el) {
    const d = [31, 42, 36, 28, 163, 39, 25, 38, 30];
    el.innerHTML = `<p class="leer"></p><svg viewBox="0 0 360 206">${d.map((v, i) => `<g class="col${v > 48 ? " pico" : ""}" tabindex="0" role="button" aria-label="Video ${i + 1}, ${v} mil vistas"><rect class="toque" x="${i * 40}" y="0" width="40" height="204"/><path class="m" style="stroke:none" d="M${i * 40 + 9} 176V${180 - v}q0-4 4-4h14q4 0 4 4V176z"/><text class="${v > 48 ? "" : "s"}" x="${i * 40 + 20}" y="197" text-anchor="middle">${v}</text></g>`).join("")}
      <line x1="0" x2="360" y1="176" y2="176" stroke="var(--linea)"/><line x1="0" x2="360" y1="128" y2="128" stroke="var(--suave)" stroke-width="1.500" stroke-dasharray="6 4"/><text class="s" x="0" y="118">Promedio, 48 mil vistas</text></svg>`;
    const f = (i) => { el.querySelector(".leer").innerHTML = `Video ${i + 1}, ${d[i]} mil vistas <span>${d[i] > 48 ? "3,4 veces el promedio de su cuenta" : "Por debajo del promedio"}</span>`; };
    activar(el.querySelectorAll(".col"), f); f(4);
  },

  porque(el) {
    el.innerHTML = `<div class="duelo"><figure><img src="img/reloj.jpg" alt=""><figcaption>Tu video</figcaption></figure><figure><img src="img/motion-3.jpg" alt=""><figcaption>El que funcionó</figcaption></figure>
      ${[["Gancho", "Una pregunta", "Un conflicto"], ["Tema", "Un producto", "Dos marcas en crisis"], ["Duración", "0:30", "0:47"], ["Formato", "Un anuncio", "Una historia real"]].map(([a, b, c]) => `<div class="r"><small>${a}</small><b>${b}</b><b>${c}</b></div>`).join("")}</div>`;
  },

  balance(el) {
    el.innerHTML = [["", "si", "Repetir", "Abrir con un conflicto"], ["r", "flecha", "Cambiar", "Los primeros tres segundos"], ["n", "no", "Dejar", "El producto sin contexto"]]
      .map(([k, i, t, s]) => `<div class="regla ${k}">${ICONO[i]}<div><b>${t}</b><span>${s}</span></div></div>`).join("");
  },

  crear(el) {
    el.innerHTML = `<p class="leer">En el segundo tres ahora sigue el 73 % <span>Antes seguía el 46 %</span></p><svg viewBox="0 0 360 204" role="img" aria-label="Comparación de las dos curvas. En el segundo tres sigue el 46 por ciento antes y el 73 por ciento después">${ejes}
      <line x1="${px(3)}" x2="${px(3)}" y1="${py(100)}" y2="178" stroke="var(--linea)"/><path d="${linea(ANTES)}" style="stroke:var(--gris);stroke-width:2.500"/><path d="${linea(DESPUES)}" class="nueva" style="stroke:var(--rosa);stroke-width:3" pathLength="1"/>
      <circle cx="${px(3)}" cy="${py(46)}" r="5.500" fill="var(--gris)" stroke="var(--panel)" stroke-width="2"/><circle cx="${px(3)}" cy="${py(73)}" r="6.500" fill="var(--rosa)" stroke="var(--panel)" stroke-width="2"/>
      <text x="356" y="${py(56)}" text-anchor="end">Video nuevo</text><text class="s" x="356" y="${py(29)}" text-anchor="end">Video anterior</text></svg>`;
    if (mover) el.querySelector(".nueva").animate([{ strokeDasharray: "1 1", strokeDashoffset: 1 }, { strokeDasharray: "1 1", strokeDashoffset: 0 }], { duration: 1100, easing: "ease-out" });
  },
};
