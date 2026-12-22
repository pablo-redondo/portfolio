import type { Project } from "@/content/types";

export const carreraVolei: Project = {
  slug: "carrera-volei",
  title: "Carrera Vóley",
  tagline:
    "Simulador narrativo de una carrera de voleibol: creas al jugador, entrenas, fichas por clubes de 12 países y decides cuándo retirarte. HTML, CSS y JavaScript vainilla, sin build ni dependencias.",
  status: "live",
  featured: false,
  tags: ["Herramientas"],
  repos: [{ label: "Repositorio", url: "https://github.com/pablo-redondo/carrera-volei" }],
  demoUrl: "https://voley.pablo-redondo.dev",
  images: [],
  stack: [
    {
      name: "JavaScript (módulos ES nativos)",
      category: "frontend",
      why: "Sin framework ni bundler: index.html carga js/main.js como módulo y el resto son imports nativos. Para un juego de pantallas y estado propio, la capa de abstracción de un framework no compensaba su peso.",
    },
    {
      name: "CSS escrito a mano",
      category: "frontend",
      why: "Una hoja principal (style.css) con el sistema visual del juego: marco fijo a pantalla completa, fichas de jugador, tabla de trayectoria y capas a pantalla completa en móvil.",
    },
    {
      name: "SVG generado por código",
      category: "frontend",
      why: "Escudos de club, banderas, emblemas de liga y trofeos salen de funciones puras que devuelven marcado SVG: cero imágenes que cargar y cero logos reales.",
    },
    {
      name: "localStorage",
      category: "frontend",
      why: "La partida y los logros se guardan en el navegador, cada uno bajo su propia clave, sin cuentas ni backend.",
    },
    {
      name: "Fuentes autoalojadas (Barlow Condensed + Inter)",
      category: "tooling",
      why: "Declaradas en fuentes.css como .woff2 propios: ninguna petición a CDN ni a Google Fonts, y la tipografía se ve igual sin conexión.",
    },
    {
      name: "Cloudflare Workers (static assets)",
      category: "infra",
      why: "Al no haber build, el despliegue es servir la carpeta tal cual como assets estáticos; wrangler.jsonc no tiene más que el nombre y el directorio.",
    },
  ],
  caseStudy: {
    problem:
      "Una carrera deportiva simulada arrastra mucho estado cruzado: el jugador, sus ocho atributos, el club y la liga, el historial de temporadas, los fichajes, la selección nacional y los logros. El reto era llevar todo eso sin framework ni dependencias, con el juego (las reglas) separado de lo que se pinta, para poder añadir un país, un club o un evento tocando solo datos.",
    decisions: [
      {
        title: "Cuatro capas con dirección única",
        detail:
          "data.js solo guarda datos; engine.js es lógica pura sin acceso al DOM; graficos.js devuelve SVG como cadenas; ui.js pinta. Y ui.js nunca importa de main.js ni toca el motor: solo llama a los callbacks que recibe. Así cambiar una regla del juego o un botón no obliga a tocar la otra mitad.",
      },
      {
        title: "Una máquina de estados explícita en main.js",
        detail:
          "El flujo del juego es una cadena de funciones pantallaX() (inicio, creación, entrenamiento, evento de pretemporada, simulación, selección, fichajes, retiro) que comparten un único objeto estado. Cada pantalla llama a su render*, y el callback de cada acción muta el estado y pasa a la siguiente.",
      },
      {
        title: "Escudos procedurales en vez de logos reales",
        detail:
          "Los clubes tienen nombres y colores propios, no marcas registradas. El escudo de cada club sale de un hash FNV-1a de su nombre, que decide paleta y patrón: el mismo club se ve igual en la ficha, en el mercado de fichajes y en el palmarés, sin guardar nada.",
      },
      {
        title: "Los logros viven aparte de la partida",
        detail:
          "Son 29 en seis categorías (carrera, títulos, selección, rendimiento, economía, legado) y se guardan bajo su propia clave de localStorage. Al empezar una carrera nueva se conservan: son progreso de la cuenta, no de una partida.",
      },
      {
        title: "Partidas guardadas con versión",
        detail:
          "El guardado lleva VERSION_GUARDADO (hoy la 6) y esGuardadoValido() comprueba que país, club, división y posición guardados siguen existiendo en los datos actuales. Una partida vieja contra datos nuevos no llega a pintar una pantalla rota: se descarta.",
      },
    ],
    challenge:
      "Durante la carrera el juego ocupa exactamente la ventana, sin scroll de página ni de columnas, pero el contenido de cada pantalla (un evento con varias opciones, un resumen de temporada con estadísticas) varía de alto y no siempre cabe. encajar() mide cuánto hace falta frente al alto disponible y reduce la pantalla con zoom en pasos, hasta un mínimo; solo si ni así cabe, deja desplazar dentro del panel en lugar de cortar contenido. Por eso cada pantalla del juego tiene que mantener un único panel raíz.",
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
      "Una carrera completa y rejugable: cinco posiciones, ocho atributos por jugador, 143 clubes en 24 ligas de 12 países, 26 eventos entre pretemporada, temporada y economía, cuatro torneos de selección y 29 logros. Cero dependencias, sin paso de build, y desplegado como carpeta estática en Cloudflare Workers.",
    stat: { label: "clubes", value: "143" },
  },
};
