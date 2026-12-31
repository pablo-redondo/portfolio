import type { Project } from "@/content/types";

export const carreraVolei: Project = {
  slug: "carrera-volei",
  title: "Carrera de Voleibol",
  label: "Volei",
  cable: { color: "#1f5cff", ink: "#ffffff" },
  tagline:
    "Un juego en el que llevas la carrera de un jugador de voleibol: lo creas, lo entrenas, ficha por clubes de 12 países y decides cuándo se retira. HTML, CSS y JavaScript a secas.",
  status: "live",
  featured: false,
  tags: ["Juegos"],
  repos: [{ label: "Repositorio", url: "https://github.com/pablo-redondo/carrera-volei" }],
  demoUrl: "https://voley.pablo-redondo.dev",
  frase: "Un juego sobre la carrera de un jugador.",
  ficha: {
    base: "/proyectos/carrera-volei-ficha",
    alt: "Logotipo de Carrera de Voleibol: un balón con forma de escudo",
    widths: [800, 1600],
    width: 1600,
    height: 1000,
  },
  images: [
    {
      base: "/proyectos/carrera-volei-1",
      alt: "Portada de Carrera de Voleibol: el título asoma por encima de la red",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
    {
      base: "/proyectos/carrera-volei-2",
      alt: "Creación del jugador: el nombre se escribe directamente en la camiseta",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
    {
      base: "/proyectos/carrera-volei-3",
      alt: "La final de liga: eliges por dónde bloquear mientras cambian los porcentajes",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
  ],
  flow: {
    title: "Qué pasa al jugar una temporada",
    steps: [
      {
        name: "Datos",
        where: "data.js y eventos.js",
        detail: "Clubes, ligas y todo lo que te puede pasar.",
      },
      {
        name: "Reglas",
        where: "engine.js",
        detail: "Hace las cuentas sin tocar la pantalla.",
      },
      {
        name: "Orden",
        where: "main.js",
        detail: "Guarda la partida y decide qué pantalla viene después.",
      },
      {
        name: "Pantalla",
        where: "ui.js y graficos.js",
        detail: "Pinta lo que recibe, con los escudos dibujados en SVG.",
      },
    ],
  },
  stack: [
    {
      name: "JavaScript (módulos ES nativos)",
      category: "frontend",
      why: "index.html carga js/main.js como módulo y el resto son imports nativos. El juego son unas pantallas y un objeto de estado, y para eso no me compensaba un framework.",
    },
    {
      name: "CSS escrito a mano",
      category: "frontend",
      why: "Casi todo está en style.css: el marco fijo, la ficha del jugador, la tabla de trayectoria y, en móvil, las capas que ocupan la pantalla.",
    },
    {
      name: "SVG generado por código",
      category: "frontend",
      why: "Los escudos, banderas, camisetas y trofeos son funciones que devuelven SVG. No hay imágenes que cargar ni logos reales.",
    },
    {
      name: "localStorage",
      category: "frontend",
      why: "La partida y los logros se guardan en el navegador, cada uno con su clave. No hay cuentas ni servidor.",
    },
    {
      name: "Fuentes autoalojadas (Barlow Condensed + Inter)",
      category: "tooling",
      why: "Los .woff2 están en el repo y se declaran en fuentes.css, así que el juego no pide nada a Google Fonts ni a ningún CDN.",
    },
    {
      name: "Cloudflare Workers (static assets)",
      category: "infra",
      why: "Como no hay build, se sube la carpeta tal cual. wrangler.jsonc solo dice el nombre, la fecha de compatibilidad y qué directorio servir.",
    },
  ],
  caseStudy: {
    problem:
      "Simular una carrera obliga a recordar muchas cosas a la vez: los ocho atributos del jugador, su club y su liga, las temporadas que lleva, los fichajes, la selección y los logros. Quería manejar todo eso sin framework y con las reglas separadas de la pantalla, para que añadir un país o un club fuera tocar solo datos.",
    decisions: [
      {
        title: "Cuatro capas con dirección única",
        swap: { from: "Reglas y pantalla juntas", to: "Cuatro capas" },
        detail:
          "data.js y eventos.js guardan los datos, engine.js hace los cálculos sin tocar el DOM, graficos.js devuelve SVG y ui.js pinta. ui.js no importa nada de main.js, solo llama a las funciones que recibe. Puedo cambiar una regla sin tocar la interfaz, y al revés.",
      },
      {
        title: "El orden de las pantallas está en main.js",
        swap: { from: "Estado repartido", to: "Un solo objeto" },
        detail:
          "Cada paso del juego es una función pantallaX(): creación, entrenamiento, eventos, partidos decisivos, simulación de la temporada, fichajes, retiro. Todas comparten un objeto estado. Cuando eliges algo, se modifica ese objeto y se llama a la siguiente.",
      },
      {
        title: "Escudos generados en vez de logos reales",
        swap: { from: "Logos reales", to: "Un escudo por hash" },
        detail:
          "No quería usar marcas registradas. El escudo sale de un hash FNV-1a del nombre del club, que elige colores y patrón. Así el mismo club se ve igual en la ficha, en los fichajes y en el palmarés sin guardar nada.",
      },
      {
        title: "Los logros se guardan aparte",
        swap: { from: "Junto a la partida", to: "En su propia clave" },
        detail:
          "Hay 33, repartidos en siete categorías, y tienen su propia clave en localStorage. Si empiezas una carrera nueva siguen ahí.",
      },
      {
        title: "Partidas guardadas con versión",
        swap: { from: "Abrir lo que haya", to: "Validar la versión" },
        detail:
          "Cada guardado lleva un número de versión (ahora el 6). Antes de cargarlo, esGuardadoValido() comprueba que la versión coincide y que el país, la división y la posición siguen existiendo. Si no, se descarta, que es mejor que abrir una pantalla rota.",
      },
    ],
    challenge:
      "Quería que durante la carrera el juego ocupara justo la ventana, sin scroll. El problema es que las pantallas no miden lo mismo: un resumen de temporada con estadísticas es mucho más alto que otras. encajar() mira si el contenido se sale y baja el zoom de cuatro en cuatro puntos hasta que cabe o llega a un mínimo. Va poco a poco porque, al encoger, los textos ocupan menos líneas, y calcular el zoom de una vez reducía de más. Si ni así cabe, deja hacer scroll dentro del panel, porque peor sería cortar contenido. A cambio, cada pantalla tiene que colgar de un único panel raíz.",
    challengeCode: {
      file: "js/ui.js",
      code: `function encajar(raiz) {
  if (!raiz || !raiz.isConnected) return;
  raiz.style.zoom = "";
  raiz.classList.remove("desborda");
  if (!document.body.classList.contains("marco-fijo")) return;
  // Las que recortan a propósito (la camiseta que se sale) no cuentan.
  if (getComputedStyle(raiz).overflowY !== "visible") return;
  // El último bloque puede comerse el margen de abajo sin llegar a desbordar:
  // también cuenta, porque se queda pegado al borde.
  const ultimo = raiz.lastElementChild;
  const corta = () => raiz.scrollHeight - raiz.clientHeight > 1;
  const sobra = () => corta()
    || ultimo.getBoundingClientRect().bottom > raiz.getBoundingClientRect().bottom - parseFloat(getComputedStyle(raiz).paddingBottom) * (raiz.style.zoom || 1) + 2;
  // Se baja poco a poco: al reducir, los textos se reparten en menos líneas
  // y una regla de tres directa encogería más de la cuenta.
  for (let z = .96; sobra() && z >= ZOOM_MINIMO; z -= .04) raiz.style.zoom = z.toFixed(2);
  // Último recurso: si ni al mínimo cabe, mejor desplazar dentro que cortar.
  if (corta()) raiz.classList.add("desborda");
}`,
    },
    result: {
      cifra: { numero: 143, despues: " clubes" },
      cubos: { total: 143, columnas: 13 },
      pie: "en 24 ligas de 12 países. Se puede jugar una carrera entera y empezar otra.",
      datos: [
        {
          title: "En cada carrera",
          text: "Cinco posiciones, 61 eventos, cuatro torneos de selección y 33 logros.",
        },
        {
          title: "Lo gordo lo juegas tú",
          text: "Los partidos que deciden algo, como una final o un ascenso, van al mejor de tres jugadas.",
        },
        {
          title: "Nada que compilar",
          text: "No tiene dependencias ni build, y está publicado en Cloudflare Workers.",
        },
      ],
    },
  },
};
