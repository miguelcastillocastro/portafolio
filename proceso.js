/* «Por dentro»: la línea de tiempo de cada reel, sincronizada con el video, y grabaciones reales de los proyectos abiertos en su programa.
   Cada pieza es [archivo de la carpeta proceso, título, explicación, 1 si es un bucle en movimiento]. Los cortes están en cortes.js */
const CC = '<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>';
const PROCESO = {
  "motion-2": { con: "Remotion, Three.js y ElevenLabs", piezas: [
    ["motion-2-ed", "El editor, de punta a punta", "Veintiséis cortes en treinta segundos. Cada fila es una capa: anuncio, sombra, reloj.", 1],
    ["motion-2-3d", "El reloj por dentro", "Es un modelo 3D propio. En esta prueba la cámara entra entre los engranajes, que giran de verdad.", 1],
    ["motion-2-b", "Pieza por pieza", "Cada rueda se modeló con código, con sus dientes calculados para que encajen."]] },
  "motion-3": { con: "Remotion, Three.js y ElevenLabs", piezas: [
    ["motion-3-ed", "El editor, de punta a punta", "Veintinueve escenas 3D, cada una con su nombre y su tiempo, sobre la pista de voz, música y efectos.", 1],
    ["motion-3-b", "La luz cuenta la historia", "El mismo letrero apagado, a medio encender y encendido."]] },
  "motion-4": { con: "Remotion y ElevenLabs", piezas: [
    ["motion-4-ed", "El editor, de punta a punta", "Casi dos minutos de escenas, con su foto, su marcador y sus subtítulos.", 1],
    ["motion-4-b", "Las dos versiones que se contrastan", "A la izquierda, el Milagrómetro de La Silla Vacía. A la derecha, la portada del informe del Gobierno."]],
    creditos: `Música: «Crypto», Kevin MacLeod (incompetech.com), ${CC}. Fuentes: La Silla Vacía, Milagrómetro, y Gobierno de Colombia, informe de los 100 días. Efectos: Mixkit.` },
  "motion-1": { con: "HyperFrames y GSAP", piezas: [
    ["motion-1-ed", "El editor, de punta a punta", "Tres actos, los subtítulos y la mezcla de audio, cada uno en su pista.", 1],
    ["motion-1-b", "De una foto común a la marca", "Todas las fotos pasan por el mismo tratamiento de dos tonos para que parezcan de una sola familia."]],
    creditos: "Fotos: Pexels y Wikimedia Commons. Música y efectos: Mixkit. Datos: Potter y otros (2014), sobre los 13 milisegundos, y Wyzowl." },
  "edit-1": { con: "Remotion, ElevenLabs y Python", piezas: [
    ["edit-1-b", "Las letras pasan por detrás", "Fue lo más difícil. Hubo que reconstruir la pared del foro sin él para recortar el pelo sin bordes raros."],
    ["edit-1-a", "Del foro al reel", "El azul de Davos desaparece y queda un solo color, el rojo, para lo que más pesa."]],
    creditos: "Discurso: Foro Económico Mundial, Davos, 20 de enero de 2026. Las imágenes de archivo pertenecen a sus autores." },
  "edit-2": { con: "Remotion", piezas: [
    ["edit-2-ed", "El editor, de punta a punta", "La toma, las escenas que entran encima y la mezcla de sonido.", 1],
    ["edit-2-b", "El estilo que no fue", "A la izquierda, una versión anterior con fondo de papel. Se cambió por la toma directa y cálida."]],
    creditos: `Toma original: <a href="https://www.youtube.com/watch?v=yMtjtCiLDYA" target="_blank" rel="noopener">Franco Pisso</a>. Clips: cottonbro studio, Vlada Karpovich, Yan Krukau y Antoni Shkraba, en Pexels. Música: «Miss You», Eugenio Mininni, Mixkit. Efecto «Foot Stomping», AudioSea, Freesound, ${CC}, recortado y mezclado.` },
  "edit-3": { con: "Remotion", piezas: [
    ["edit-3-ed", "El editor, de punta a punta", "Cada plano de archivo entra y sale en el momento exacto en que se lo nombra.", 1],
    ["edit-3-c", "Un cambio de cámara con intención", "Su mano lanza la palabra, la imagen se barre y aterriza en quien responde."],
    ["edit-3-b", "Tres estilos sobre la mesa", "Ganó el primero, la línea que separa la conversación del archivo."]],
    creditos: `Entrevista: <a href="https://www.youtube.com/watch?v=Ce51yHhOJGg" target="_blank" rel="noopener">Jordi Wild y Lethal Crysis</a>. Archivo: Lethal Crysis, CNN en Español, AFP, Univision, DW Español y Secretaría de Prensa de El Salvador. Música: «Decisions», Kevin MacLeod (incompetech.com), ${CC}. Obturador: InspectorJ, Freesound, ${CC}.` },
  "edit-5": { con: "Remotion, Python y FFmpeg", piezas: [
    ["edit-5-ed", "El editor, de punta a punta", "La respuesta va de corrido, sin las pausas, y cada recurso entra cuando Trump nombra algo.", 1],
    ["edit-5-b", "El mismo segundo, antes y después", "A la izquierda, la toma horizontal. A la derecha, lo que se ve cuando dice «es amiga mía»."],
    ["edit-5-c", "Tres estilos sobre la mesa", "Ganó el primero, a pantalla completa, porque deja respirar la imagen y el texto."]],
    creditos: `Conferencia de Donald Trump: <a href="https://www.youtube.com/watch?v=_zXrsrb_Z1k" target="_blank" rel="noopener">Associated Press</a>. Toma original publicada por <a href="https://x.com/Juan_OrtizMX/status/2137572196738273718" target="_blank" rel="noopener">Juan Ortiz</a>. Conferencia de Claudia Sheinbaum: Gobierno de México, publicada por <a href="https://www.youtube.com/watch?v=3jkAR_kb5Ro" target="_blank" rel="noopener">Milenio</a>. Llegada a Mar-a-Lago: <a href="https://www.youtube.com/watch?v=PKKtQ7YsMBE" target="_blank" rel="noopener">Gobierno de México</a>. Malecón de La Habana: <a href="https://www.youtube.com/watch?v=algachYALuE" target="_blank" rel="noopener">Sky Cuba</a>. Fotos: Yamil Lage y Oli Scarff, AFP. Ciudad de México: Gael Beltrán, <a href="https://www.youtube.com/watch?v=dhRnVptuIjE" target="_blank" rel="noopener">AeroCaptura</a>. Lancha: Comando Sur de Estados Unidos, publicada por <a href="https://www.youtube.com/watch?v=Z4ZKsiMUAyY" target="_blank" rel="noopener">Associated Press</a>. Nogales: <a href="https://www.youtube.com/watch?v=GMbaQfEgDV8" target="_blank" rel="noopener">DW Stock</a>. Culiacán: <a href="https://www.youtube.com/watch?v=zyMp49yAIcg" target="_blank" rel="noopener">LINK Sinaloa</a>. Verificación de la cifra: <a href="https://www.factcheck.org/2026/06/trump-makes-unsupported-claims-about-drug-flows/" target="_blank" rel="noopener">FactCheck.org</a>. Las imágenes pertenecen a sus autores.` },
  "edit-6": { con: "Remotion, Python y FFmpeg", piezas: [
    ["edit-6-ed", "El editor, de punta a punta", "Cada época del edificio va en su propia capa, y las franjas se abren una debajo de otra mientras él habla.", 1],
    ["edit-6-b", "El mismo instante de la voz", "A la izquierda, una cámara fija y un fondo liso. A la derecha, tres épocas del mismo lugar."],
    ["edit-6-d", "El encuadre que lo sigue", "Al pasar a vertical, él se salía del cuadro. Ahora la imagen acompaña su cabeza con suavidad."],
    ["edit-6-c", "Cuatro estilos sobre la mesa", "Ganó el primero, porque el edificio cuenta la historia por sí solo."]],
    creditos: `Mensaje de Miguel Díaz-Canel: <a href="https://www.youtube.com/watch?v=GxkQnOGDAOc" target="_blank" rel="noopener">Presidencia Cuba</a>. Música: «Shadows and Dust», <a href="https://www.scottbuckley.com.au/library/shadows-and-dust/" target="_blank" rel="noopener">Scott Buckley</a>, ${CC}. Embajada en 1961: <a href="https://www.youtube.com/watch?v=cj4-ATQfT6M" target="_blank" rel="noopener">British Pathé</a>. Bandera en 2015: publicada por <a href="https://www.youtube.com/watch?v=UfgX2aN6VSE" target="_blank" rel="noopener">Interest News</a>. Marcha de 2026: publicada por <a href="https://www.univision.com/local/miami-wltv/miguel-diaz-canel-manifestacion-estados-unidos-la-habana" target="_blank" rel="noopener">Univision</a>. Marcha frente a la embajada: Norlys Perez, Reuters, publicada por <a href="https://www.pbs.org/newshour/world/what-we-know-about-the-u-s-military-strike-on-cuba" target="_blank" rel="noopener">PBS</a>. Orden ejecutiva 14380 y conferencia de Donald Trump: <a href="https://www.youtube.com/watch?v=hi01ITCt71A" target="_blank" rel="noopener">Casa Blanca</a>. Foto del dron, difundida por Donald Trump, y escombros del astillero, de Ramón Espinosa, AP: publicadas por <a href="https://www.nbcnews.com/world/cuba/live-blog/live-updates-us-launches-precision-strike-cuba-trump-rcna616709" target="_blank" rel="noopener">NBC News</a>. Canciller Bruno Rodríguez: <a href="https://www.youtube.com/watch?v=buDC392lNsU" target="_blank" rel="noopener">Telemundo 51</a>. Balcón con las dos banderas: <a href="https://www.youtube.com/watch?v=DraXXaEDyeo" target="_blank" rel="noopener">Departamento de Estado de Estados Unidos</a>. <a href="https://commons.wikimedia.org/wiki/File:U.S._Flag_Flaps_Outside_U.S._Embassy_in_Havana,_Cuba_(25998479275).jpg" target="_blank" rel="noopener">Embajada</a>, del Departamento de Estado, y <a href="https://commons.wikimedia.org/wiki/File:Press_conference,_Havana.jpg" target="_blank" rel="noopener">saludo de Obama y Raúl Castro</a>, de Chuck Kennedy: ambas de dominio público. Datos: <a href="https://text-message.blogs.archives.gov/2015/07/07/the-end-of-the-beginning-cuba/" target="_blank" rel="noopener">Archivo Nacional de Estados Unidos</a> y Reuters, en <a href="https://www.jpost.com/international/article-919626" target="_blank" rel="noopener">The Jerusalem Post</a>. Las imágenes pertenecen a sus autores.` },
  "edit-4": { con: "Python", piezas: [
    ["edit-4-ed", "Montado línea por línea", "Este reel no se armó en un editor, sino con código. Cada línea dice qué plano entra y hasta qué segundo. Abajo van la imagen, los textos, la voz y la música.", 1],
    ["edit-4-a", "La idea que quedó", "El archivo solo aparece cuando se lo menciona. El resto es la conversación."],
    ["edit-4-b", "Lo que se descartó", "Un eclipse, un horizonte, títulos de cine. Le quitaban peso a lo que se dice."]],
    creditos: `Entrevista: <a href="https://www.youtube.com/watch?v=EUO8torzUWo" target="_blank" rel="noopener">Tengo un Plan</a>, con Farid Dieck. Archivo: Reeling in The Past, The Ed Sullivan Show, Nanolive y PromoCell. Mapa del eclipse de 1715, Edmond Halley, Wikimedia Commons. Música: «Echoes Of Home», Scott Buckley, licencia Creative Commons con atribución.` },
  "animacion-1": { con: "Blender, Python, HyperFrames y ElevenLabs", piezas: [
    ["animacion-1-3d", "De la malla a la escena", "La misma calle en tres estados: las líneas, los volúmenes y el resultado. A la derecha, lo que ve la cámara.", 1],
    ["animacion-1-ed", "El montaje, de punta a punta", "Los trece planos, los subtítulos y la voz en la línea de tiempo.", 1],
    ["animacion-1-3d2", "Personajes con huesos", "Las líneas grises son el esqueleto que mueve a cada personaje 2D dentro del callejón 3D.", 1]],
    creditos: "Es un ejercicio de recreación. La historia visual, las cámaras y los colores se estudiaron a partir de un video de referencia, y cada escenario y personaje se volvió a dibujar y animar desde cero." },
  "animacion-2": { con: "Remotion y ElevenLabs", piezas: [
    ["animacion-2-ed", "El editor, de punta a punta", "Cada frase del detective es un audio propio, y la escena se mueve con ella.", 1],
    ["animacion-2-b", "De mi foto al detective", "El pelo, los lentes y la cara salieron de una foto mía. Después se puso el sombrero."],
    ["animacion-2-c", "El elenco", "Los personajes se arman con piezas dibujadas píxel por píxel."]] },
  "animacion-3": { con: "Remotion", piezas: [
    ["animacion-3-ed", "El editor, de punta a punta", "Las escenas de Lola y de Don Miga se superponen y siguen el ritmo de la música.", 1],
    ["animacion-3-b", "Mundos de prueba", "Antes de la historia final se probaron otros personajes y colores hasta encontrar el tono."]] },
};

{
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches, cine = document.getElementById("cine"), caja = document.getElementById("cine-proceso"), v = document.getElementById("cine-video");
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const medio = ([a, t, , bucle], extra = "") => bucle ? `<video src="proceso/${a}.mp4" poster="proceso/${a}.webp" muted loop playsinline disablepictureinpicture disableremoteplayback preload="none" aria-label="${t}" ${extra}></video>` : `<img src="proceso/${a}.webp" alt="${t}" loading="lazy">`;

  /* ---------- Imagen o bucle en grande ---------- */
  const visor = document.createElement("div"); visor.className = "visor"; visor.hidden = true; visor.setAttribute("role", "group"); visor.setAttribute("aria-label", "Vista ampliada");
  visor.innerHTML = `<div class="visor-barra"><span></span><button class="redondo" type="button" aria-label="Anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button class="redondo" type="button" aria-label="Siguiente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button><button class="redondo" type="button" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="visor-lienzo" tabindex="0"></div><p><b></b><span></span></p>`;
  cine.append(visor);
  const [ant, sig, cerrar] = visor.querySelectorAll("button"), lienzo = visor.querySelector(".visor-lienzo");
  let piezas = [], n = 0, origen = null;
  const centra = () => { lienzo.scrollLeft = (lienzo.scrollWidth - lienzo.clientWidth) / 2; };
  const muestra = (i) => {
    n = (i + piezas.length) % piezas.length; const p = piezas[n]; lienzo.innerHTML = medio(p); const m = lienzo.firstElementChild;
    if (m.tagName === "VIDEO") { m.muted = true; if (quieto) m.controls = false; else m.play().catch(() => {}); m.addEventListener("loadedmetadata", centra); } else m.addEventListener("load", centra);
    visor.querySelector("p b").textContent = p[1]; visor.querySelector("p span").textContent = p[2]; visor.querySelector(".visor-barra span").textContent = `${n + 1} de ${piezas.length}`;
  };
  const abre = (i, b) => { origen = b; v.pause(); visor.hidden = false; muestra(i); cine.style.overflow = "hidden"; cerrar.focus({ preventScroll: true }); try { history.pushState({ reel: 1, foto: 1 }, "", location.href); } catch {} };
  const oculta = () => { if (visor.hidden) return; visor.hidden = true; lienzo.replaceChildren(); cine.style.overflow = ""; origen?.focus({ preventScroll: true }); };
  const salir = () => { if (history.state?.foto) history.back(); else oculta(); };
  ant.addEventListener("click", () => muestra(n - 1)); sig.addEventListener("click", () => muestra(n + 1)); cerrar.addEventListener("click", salir);
  lienzo.addEventListener("click", (e) => { if (e.target === lienzo) salir(); }); visor.addEventListener("contextmenu", (e) => e.preventDefault());
  addEventListener("popstate", () => { if (!history.state?.foto) oculta(); });
  cine.addEventListener("cancel", (e) => { if (!visor.hidden) { e.preventDefault(); salir(); } });
  cine.addEventListener("close", () => { oculta(); caja.replaceChildren(); tl = null; });
  visor.addEventListener("keydown", (e) => { e.stopPropagation(); if (e.key === "ArrowLeft") muestra(n - 1); if (e.key === "ArrowRight") muestra(n + 1); });

  /* Los bucles solo corren cuando se ven */
  const ojo = new IntersectionObserver((es) => es.forEach((e) => { e.isIntersecting && !quieto ? e.target.play().catch(() => {}) : e.target.pause(); }), { root: cine, threshold: 0.35 });

  /* ---------- Línea de tiempo: cada bloque es un corte real ---------- */
  let tl = null, id = null, tocada = 0;
  const editado = () => v.currentSrc.includes(`videos/${id}.mp4`);
  const linea = () => {
    const { dur, cortes, onda } = CORTES[id], m = cortes.length, alto = 64, foto = 36;
    /* Escala: cabe entera si hay lugar; si no, el corte más corto conserva un ancho que se pueda tocar */
    const libre = caja.clientWidth || 340, corto = Math.min(...cortes.map((c, i) => (cortes[i + 1] ?? dur) - c)), ancho = Math.round(Math.min(Math.max(libre, (26 / corto) * dur, m * 44), libre * 6)), px = ancho / dur;
    const paso = [1, 2, 5, 10, 20].find((s) => s * px > 52) || 30, marcas = Array.from({ length: Math.floor(dur / paso) + 1 }, (_, i) => `<i style="left:${i * paso * px}px">${mmss(i * paso)}</i>`).join("");
    const bloques = cortes.map((c, i) => { const w = ((cortes[i + 1] ?? dur) - c) * px; return `<button type="button" data-t="${c}" style="left:${(c * px).toFixed(1)}px;width:${(w - 2).toFixed(1)}px" aria-label="Corte ${i + 1}, segundo ${mmss(c)}">${`<i style="background-position:${-i * foto}px 0"></i>`.repeat(Math.max(1, Math.ceil(w / foto)))}</button>`; }).join("");
    const nb = Math.round(ancho / 5), son = Array.from({ length: nb }, (_, i) => { const h = Math.max(2, (onda[Math.min(onda.length - 1, Math.floor((i / nb) * onda.length))] / 99) * 36); return `<rect x="${i * 5 + 1}" y="${((38 - h) / 2).toFixed(1)}" width="3" height="${h.toFixed(1)}" rx="1.500"/>`; }).join("");
    return `<div class="tl" style="--tira:url(proceso/${id}-tira.webp);--fotos:${m * foto}px"><div class="tl-cab"><b>${m} cortes en ${mmss(Math.round(dur))}</b><span></span></div><div class="tl-caja" tabindex="0" role="group" aria-label="Línea de tiempo"><div class="tl-pista" style="width:${ancho}px"><div class="tl-regla">${marcas}</div><div class="tl-video" style="height:${alto}px">${bloques}</div><svg class="tl-audio" width="${ancho}" height="38" aria-hidden="true">${son}</svg><div class="tl-cabezal"></div></div></div><p>Toca cualquier corte para saltar a esa escena.</p></div>`;
  };
  /* La línea de tiempo solo se actualiza mientras está a la vista */
  const mira = new IntersectionObserver((es) => es.forEach((e) => { if (!tl || e.target !== tl.nodo) return; tl.ve = e.isIntersecting; if (tl.ve) marca(); }), { root: cine, rootMargin: "160px 0px" });
  const marca = () => {
    if (!tl || !tl.ve) return; const t = editado() ? v.currentTime : 0, x = t * tl.px; tl.nodo.classList.toggle("fuera", !editado());
    tl.cabezal.style.transform = `translateX(${x.toFixed(1)}px)`;
    let k = 0; tl.cortes.forEach((c, i) => { if (t >= c - 0.03) k = i; });
    if (k !== tl.k) { tl.bloques[tl.k]?.classList.remove("ya"); tl.bloques[k].classList.add("ya"); tl.k = k; tl.texto.textContent = `Corte ${k + 1}`; }
    /* La vista sigue al cabezal, salvo que la persona la esté moviendo */
    if (!v.paused && performance.now() - tocada > 2500 && tl.pista.scrollWidth > tl.pista.clientWidth) tl.pista.scrollLeft = x - tl.pista.clientWidth * 0.4;
  };
  const salta = (t) => {
    const ir = () => { v.currentTime = t + 0.04; v.play().catch(() => {}); marca(); };
    if (editado()) return ir();
    v.addEventListener("emptied", () => v.addEventListener("loadedmetadata", ir, { once: true }), { once: true }); document.querySelector("#original .tocar")?.click();
  };
  ["timeupdate", "seeked", "play", "loadedmetadata"].forEach((e) => v.addEventListener(e, marca));

  window.pintarProceso = (nuevo) => {
    id = nuevo; const p = PROCESO[id]; oculta(); ojo.disconnect(); tl = null; caja.hidden = !p; if (!p) return; piezas = p.piezas;
    caja.innerHTML = `<h3>Por dentro</h3><div class="tl-lugar"></div><div class="proceso">${piezas.map((q, i) => `<figure${q[0] === "motion-2-3d" ? ' class="alta"' : ""}><button type="button" data-i="${i}" aria-label="Ampliar: ${q[1]}">${medio(q)}</button><figcaption><b>${q[1]}</b>${q[2]}</figcaption></figure>`).join("")}</div>${p.creditos ? `<details class="creditos"><summary>Créditos y fuentes</summary><p>${p.creditos}</p></details>` : ""}`;
    caja.querySelectorAll("button[data-i]").forEach((b) => b.addEventListener("click", () => abre(+b.dataset.i, b)));
    caja.querySelectorAll(".proceso video").forEach((x) => { x.muted = true; ojo.observe(x); });
    dibuja();
  };
  const dibuja = () => {
    const lugar = caja.querySelector(".tl-lugar"); if (!lugar || !cine.open) { if (lugar) requestAnimationFrame(() => cine.open && dibuja()); return; }
    lugar.innerHTML = linea(); const nodo = lugar.firstElementChild, pista = nodo.querySelector(".tl-caja");
    tl = { nodo, pista, cabezal: nodo.querySelector(".tl-cabezal"), texto: nodo.querySelector(".tl-cab span"), bloques: [...nodo.querySelectorAll(".tl-video button")], cortes: CORTES[id].cortes, px: parseFloat(nodo.querySelector(".tl-pista").style.width) / CORTES[id].dur, k: -1, ve: true };
    mira.disconnect(); mira.observe(nodo);
    nodo.querySelector(".tl-video").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { tocada = 0; salta(+b.dataset.t); } });
    ["pointerdown", "wheel", "touchmove"].forEach((e) => pista.addEventListener(e, () => (tocada = performance.now()), { passive: true }));
    pista.addEventListener("keydown", (e) => e.stopPropagation()); marca();
  };
  let ancho = innerWidth; addEventListener("resize", () => { if (innerWidth !== ancho) { ancho = innerWidth; if (cine.open) dibuja(); } });
}
