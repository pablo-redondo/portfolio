import type { Project } from "@/content/types";

export const carreraVolei: Project = {
  slug: "carrera-volei",
  title: "Carrera Vóley",
  label: "Vóley",
  cable: { color: "#ff8a1f", ink: "#141617" },
  tagline:
    "Un juego en el que llevas la carrera de un jugador de voleibol: lo creas, lo entrenas, ficha por clubes de 12 países y decides cuándo se retira. HTML, CSS y JavaScript a secas.",
  status: "live",
  featured: false,
  tags: ["Herramientas"],
  repos: [{ label: "Repositorio", url: "https://github.com/pablo-redondo/carrera-volei" }],
  demoUrl: "https://voley.pablo-redondo.dev",
  images: [
    {
      base: "/proyectos/carrera-volei-1",
      alt: "Creación del jugador en Carrera Vóley, con su camiseta y su selección",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
    {
      base: "/proyectos/carrera-volei-2",
      alt: "Elección de posición sobre la pista",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
  ],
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
      why: "Los escudos, banderas, emblemas y trofeos son funciones que devuelven SVG. No hay imágenes que cargar ni logos reales.",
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
        detail:
          "data.js guarda los datos, engine.js hace los cálculos sin tocar el DOM, graficos.js devuelve SVG y ui.js pinta. ui.js no importa nada de main.js, solo llama a las funciones que recibe. Puedo cambiar una regla sin tocar la interfaz, y al revés.",
      },
      {
        title: "El orden de las pantallas está en main.js",
        detail:
          "Cada paso del juego es una función pantallaX(): creación, entrenamiento, eventos, simulación de la temporada, fichajes, retiro. Todas comparten un objeto estado. Cuando eliges algo, se modifica ese objeto y se llama a la siguiente.",
      },
      {
        title: "Escudos generados en vez de logos reales",
        detail:
          "No quería usar marcas registradas. El escudo sale de un hash FNV-1a del nombre del club, que elige colores y patrón. Así el mismo club se ve igual en la ficha, en los fichajes y en el palmarés sin guardar nada.",
      },
      {
        title: "Los logros se guardan aparte",
        detail:
          "Hay 29, repartidos en seis categorías, y tienen su propia clave en localStorage. Si empiezas una carrera nueva siguen ahí.",
      },
      {
        title: "Partidas guardadas con versión",
        detail:
          "Cada guardado lleva un número de versión (ahora el 6). Antes de cargarlo, esGuardadoValido() comprueba que la versión coincide y que el país, la división y la posición siguen existiendo. Si no, se descarta, que es mejor que abrir una pantalla rota.",
      },
    ],
    challenge:
      "Quería que durante la carrera el juego ocupara justo la ventana, sin scroll. El problema es que las pantallas no miden lo mismo: un resumen de temporada con estadísticas es mucho más alto que otras. encajar() compara lo que ocupa el contenido con lo que hay disponible y va reduciendo el zoom hasta un mínimo. Si ni así cabe, deja hacer scroll dentro del panel, porque peor sería cortar contenido. A cambio, cada pantalla tiene que colgar de un único panel raíz.",
    challengeCode: {
      file: "js/ui.js",
      code: `function encajar(raiz, medir = altoNecesario) {
  if (!raiz || !raiz.isConnected) return;
  raiz.style.zoom = "";
  raiz.classList.remove("desborda");
  if (!document.body.classList.contains("marco-fijo")) return;
  let z = 1;
  for (let i = 0; i < 6; i++) {
    const disponible = raiz.clientHeight;
    const necesario = medir(raiz);
    if (!disponible || necesario <= disponible + 1) return;
    z = Math.max(ZOOM_MINIMO, Math.floor((z * disponible / necesario) * 1000) / 1000);
    raiz.style.zoom = String(z);
    if (z === ZOOM_MINIMO) break;
  }
  // Último recurso: si ni al mínimo cabe, mejor desplazar dentro que cortar.
  if (medir(raiz) > raiz.clientHeight + 1) raiz.classList.add("desborda");
}`,
    },
    result:
      "Se puede jugar una carrera entera y empezar otra. Hay cinco posiciones, 143 clubes en 24 ligas de 12 países, 26 eventos, cuatro torneos de selección y 29 logros. No tiene dependencias ni build y está publicado en Cloudflare Workers.",
    stat: { label: "clubes", value: "143" },
  },
};
