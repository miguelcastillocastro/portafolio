/* ------------------------------------------------------------------
   TEXTOS Y DATOS DEL PORTAFOLIO
   Todo lo que se puede cambiar sin tocar el diseño está en este archivo.
   ------------------------------------------------------------------ */

const CONTACTO = {
  correo: "Jm9863924@gmail.com",
  whatsapp: "+54 9 11 2374-6923",
  /* Escribe aquí tu usuario de Instagram, sin la arroba. Mientras esté vacío, el botón no aparece. */
  instagram: "",
  linkedin: "jose-miguel-castillo-castro-979426216",
};

const CATEGORIAS = {
  motion: "Motion graphics",
  edit: "Edición",
  animacion: "Animación",
};

/* El orden de esta lista es el orden en que aparecen mezclados en el círculo. Los tres primeros son los destacados.
   tipo: para quién fue. hice: qué parte es mía. Los programas salen de proceso.js */
const REELS = [
  {
    id: "motion-2", cat: "motion", dur: "0:30",
    titulo: "Un reloj gris estalla en oro",
    texto: "Un reloj aburrido pasa por el feed y nadie se detiene a mirarlo. Entonces estalla, y de los pedazos sale ALTIUS Pulse, todo de oro y con los engranajes en marcha. El reloj no existe: lo inventé para mostrar cuánto cambia un producto cuando cambia la forma de anunciarlo.",
    tipo: "Proyecto propio, marca ficticia",
    hice: "Guion, reloj modelado en 3D, animación, música y efectos.",
  },
  {
    id: "edit-2", cat: "edit", dur: "0:25",
    titulo: "Es hasta acá",
    texto: "Respetar a los demás nos sale solo, y respetarnos a nosotros mismos cuesta bastante más. Franco Pisso habla de poner límites, y cuando dice que te quedas «en el molde», la imagen lo encierra en un cuadro. Lo suelta cuando decide poner un freno, y en esa palabra también se corta la música.",
    tipo: "Edición propia, sin relación con Franco Pisso",
    hice: "Recorte de pausas, ajuste de la voz, escenas de apoyo y textos.",
    original: { archivo: "edit-2-original", formato: "3 / 4", seg: 32 }, seg: 25,
  },
  {
    id: "animacion-2", cat: "animacion", dur: "0:39",
    titulo: "¿Quién mató a este reel?",
    texto: "Un reel aparece muerto en el segundo tres y un detective toma el caso. Encuentra tres pistas: un saludo larguísimo, un texto que nadie alcanzó a leer y un tema que nadie buscaba. El culpable no era el algoritmo, era publicar a ciegas. Cuando corrige las tres cosas, el reel vuelve a respirar.",
    tipo: "Proyecto propio",
    hice: "Guion, personajes en pixel art, animación, música y efectos.",
  },
  {
    id: "motion-3", cat: "motion", dur: "0:47",
    titulo: "El que apagó la luz",
    texto: "Plena Gran Depresión y dos marcas de cereal toman decisiones opuestas. Post le baja la perilla a su publicidad y Kellogg sube la palanca y la duplica. Cuando pasa la crisis, una domina el mercado. Aquí la publicidad es luz, así que se ve quién se apaga y quién sigue encendido.",
    tipo: "Proyecto propio, basado en un caso real",
    hice: "Guion, letreros en 3D, anuncios y fotos de la época, y mezcla de sonido.",
  },
  {
    id: "edit-4", cat: "edit", dur: "0:44",
    titulo: "¿La infancia es destino?",
    texto: "¿Hasta qué punto nos define de por vida lo que vivimos de niños? Farid Dieck responde que la infancia no es destino, aunque para cambiar hace falta una condición. El reel se corta justo antes de que la diga, y esa es la razón para ir a buscar el episodio completo.",
    tipo: "Edición propia, sin relación con Tengo un Plan",
    hice: "Recorte de pausas, archivo real, color, textos y un final abierto.",
    original: { archivo: "edit-4-original", formato: "16 / 9", seg: 57 }, seg: 44,
  },
  {
    id: "animacion-3", cat: "animacion", dur: "0:48",
    titulo: "El pan que detuvo el scroll",
    texto: "Lola pasa reels en la cama y todos le muestran lo mismo: un personaje hecho con IA y la misma sonrisa. Cuando ya está harta, aparece un panadero que comparte su último pan con un perro bajo la lluvia, y se queda a mirar. Que no conozcan tu marca por lo mismo de siempre.",
    tipo: "Proyecto propio, marca ficticia",
    hice: "Historia, personajes, animación 2D y montaje al ritmo de la música.",
  },
  {
    id: "motion-1", cat: "motion", dur: "0:36",
    titulo: "Treinta minutos o treinta segundos",
    texto: "Una reunión eterna y una propuesta de veinte páginas compiten con un video corto, y ya sabes cuál se termina de ver. El reel les habla a las empresas que pierden clientes mientras intentan explicarse y lo demuestra con su propio ejemplo, porque toda la propuesta cabe en 35 segundos.",
    tipo: "Proyecto propio",
    hice: "Guion, animación, cámara continua y 32 efectos de sonido.",
  },
  {
    id: "edit-1", cat: "edit", dur: "0:31",
    titulo: "Davos en blanco, negro y rojo",
    texto: "El 20 de enero de 2026, Mark Carney, primer ministro de Canadá, anuncia en Davos el fin de «una historia cómoda». Lo dice en francés, pero aquí se escucha en español y su voz original queda de fondo, como en un documental. Las palabras que más pesan crecen en rojo detrás de él.",
    tipo: "Edición propia, sin relación con el Foro de Davos",
    hice: "Doblaje del francés al español con voz generada, recorte de la figura, titulares y fotos de archivo.",
    original: { archivo: "edit-1-original", formato: "9 / 16", seg: 30 }, seg: 31,
  },
  {
    id: "animacion-1", cat: "animacion", dur: "0:50",
    titulo: "En el acta, nadie apostó",
    texto: "En Japón apostar está prohibido, pero hay un salón de pachinko en casi cada calle. Un turista gana, va a cobrar y le dan galletas, champú o unas fichitas de plástico. A la vuelta hay una ventanita sin letrero que, por pura casualidad, compra justo esas fichas. Oficialmente, nadie apostó.",
    tipo: "Proyecto propio, recreación de un video de referencia",
    hice: "Personajes 2D, decorados en 3D, posproducción, montaje y efectos de sonido.",
  },
  {
    id: "motion-4", cat: "motion", dur: "1:54",
    titulo: "Cinco promesas en noventa días",
    texto: "Abelardo de la Espriella anunció cinco «milagros» de salud y seguridad para arrancar su gobierno en Colombia. El reel los repasa uno por uno y enfrenta dos versiones de los primeros cien días: el Milagrómetro de La Silla Vacía, que no da ninguno por cumplido, y el informe oficial, que anota 251 logros.",
    tipo: "Trabajo para Tendencia Política",
    hice: "Investigación, guion, montaje, gráficos y subtítulos.",
  },
  {
    id: "edit-3", cat: "edit", dur: "0:58",
    titulo: "El Salvador, antes y después",
    texto: "Jordi Wild le pregunta a Lethal Crysis si lo que vio en la calle coincide con el 85 % de los votos que sacó Bukele. Una línea celeste separa la conversación del archivo real, donde el pasado entra en azul y el presente a color. Así se entiende de qué época se habla sin tener que explicarlo.",
    tipo: "Edición propia, sin relación con Jordi Wild",
    hice: "De horizontal a vertical y de 2:02 a 0:58, con archivo real, textos y música.",
    original: { archivo: "edit-3-original", formato: "16 / 9", seg: 122 }, seg: 58,
  },
];

/* Seguidores, diciembre de 2026 */
const MEDIOS = [
  { nombre: "Tendencia Política", logo: "img/logo_tp.png", url: "https://www.instagram.com/politendencia/", cargo: "Editor general", total: 306751, desde: 1400,
    redes: [["Facebook", 125000, 400], ["Instagram", 117851, 1000], ["TikTok", 52200, 0], ["YouTube", 11700, 0]] },
  { nombre: "Musicalify", logo: "img/logo_mu.png", url: "https://www.tiktok.com/@musicalifyco", cargo: "Editor de contenido audiovisual y de redacción", total: 178030,
    redes: [["TikTok", 99900], ["Instagram", 65000], ["YouTube", 8130], ["Facebook", 5000]] },
];

/* seg = segundo del reel en el que empieza ese paso */
const SERVICIOS = {
  analisis: {
    centro: "El ciclo se repite con cada video",
    pasos: [
      { nombre: "Conectar", seg: 9.6, grafica: "conectar",
        titulo: "Conecto tus cuentas",
        texto: "Instagram, Facebook, TikTok y YouTube quedan reunidas en Metricool, y Metricool le pasa los datos a Claude. Así dejamos de abrir cuatro aplicaciones para responder una sola pregunta.",
        apps: ["metricool", "claude"], recibes: "Todas tus redes en un mismo lugar." },
      { nombre: "Investigar", seg: 16.8, grafica: "investigar",
        titulo: "Claude investiga todos los días",
        texto: "Le dejo programada la tarea y, mientras yo edito, junta los números de cada día y marca lo que se sale de lo normal. Esa señal nos dice dónde mirar primero.",
        apps: ["claude"], recibes: "Un aviso cuando algo sube o cae más de lo habitual." },
      { nombre: "Medir", seg: 26.7, grafica: "retencion",
        titulo: "Busco el segundo en que se van",
        texto: "Miro qué videos rinden más, cuánto tiempo los ven y en qué momento los abandonan. Si la gente se va en el segundo tres, lo que hay que revisar es el gancho.",
        apps: ["meta", "tiktok", "youtube"], recibes: "El punto exacto que hay que corregir." },
      { nombre: "Comparar", seg: 36.2, grafica: "otros",
        titulo: "Miro qué les funciona a otros",
        texto: "Reviso cuentas parecidas a la tuya y busco los videos que superan el promedio de su propia cuenta. Un video con muchas vistas dice poco; uno que rinde el triple de lo habitual dice mucho.",
        apps: ["vidiq", "metricool"], recibes: "Ideas que ya funcionaron con un público como el tuyo." },
      { nombre: "Entender", seg: 44.7, grafica: "porque",
        titulo: "Averiguo por qué funcionó",
        texto: "Pongo los dos videos lado a lado y comparo el gancho, el tema, la duración y el formato. Aquí Claude ordena la información y yo saco las conclusiones.",
        apps: ["claude"], recibes: "Una explicación clara de la diferencia." },
      { nombre: "Decidir", seg: 53.2, grafica: "balance",
        titulo: "Armamos el balance",
        texto: "Todo lo anterior queda en una página que puedes abrir cuando quieras. Tiene tres respuestas: qué repetir, qué cambiar y qué dejar de hacer.",
        apps: ["datastudio", "sheets"], recibes: "Un balance en Looker Studio, sin tecnicismos." },
      { nombre: "Crear", seg: 59.7, grafica: "crear",
        titulo: "Hago el video y lo volvemos a medir",
        texto: "El video nuevo nace del dato que encontramos. Lo publicamos, comparamos su curva con la anterior y el ciclo empieza otra vez con más información.",
        apps: ["capcut", "davinci", "ae", "remotion"], recibes: "Videos con una razón detrás de cada decisión." },
    ],
  },
};

/* Comentarios de ejemplo del servicio de opinión: persona, red, comentario y grupo */
const OPINION = {
  comentarios: [
    ["Laura", "X", "Me encanta el diseño", "elogio"], ["Sofía", "Instagram", "¿Cuánto sale el envío?", "duda"], ["Martín", "YouTube", "No encuentro el precio", "queja"],
    ["Eva", "TikTok", "Muy buena calidad", "elogio"], ["Jorge", "Facebook", "¿Tienen garantía?", "duda"], ["Paula", "Google", "Buen reloj, lenta la atención", "queja"],
    ["Camila", "Instagram", "Lo quiero", "elogio"], ["Raúl", "X", "¿Hay más colores?", "duda"], ["Andrés", "X", "Tardan mucho en responder", "queja"],
    ["Rita", "Facebook", "¿Hacen envíos a Córdoba?", "duda"], ["Tomás", "TikTok", "Qué lindo", "elogio"], ["Nadia", "Instagram", "¿El envío es gratis?", "duda"],
  ],
  hallazgo: ["A la gente le gusta, pero nadie le dice cuánto sale el envío", "Lo comparo con Google Analytics: muchos se van justo cuando aparece ese precio."],
  mejoras: [["Mostrar el precio del envío", "Es la duda que más se repite"], ["Responder antes", "La queja más frecuente es la demora"], ["Sumar colores", "Hay quien los busca y no los encuentra"]],
};
