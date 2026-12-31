import type { Project } from "@/content/types";

export const laSala: Project = {
  slug: "la-sala",
  title: "La Sala",
  label: "La Sala",
  cable: { color: "#ff5341", ink: "#141617" },
  tagline:
    "Un buscador de películas y series que te dice en qué plataforma puedes verlas en España. Usa la API de TMDB.",
  status: "live",
  featured: false,
  tags: ["Herramientas"],
  repos: [{ label: "Repositorio", url: "https://github.com/pablo-redondo/la-sala" }],
  demoUrl: "https://la-sala.pablo-redondo.dev",
  frase: "Dónde ver películas y series en España.",
  ficha: {
    base: "/proyectos/la-sala-ficha",
    alt: "Logotipo de La Sala: una pantalla de cine curva y sus filas de butacas",
    widths: [800, 1600],
    width: 1600,
    height: 1000,
  },
  images: [
    {
      base: "/proyectos/la-sala-1",
      alt: "Portada de La Sala con los estrenos destacados",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
    {
      base: "/proyectos/la-sala-2",
      alt: "Buscador de La Sala con filtros por género, año, nota y plataforma",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
    {
      base: "/proyectos/la-sala-3",
      alt: "Ficha de una película en La Sala: título a toda pantalla, nota, duración y tráiler",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
  ],
  flow: {
    title: "Qué pasa al abrir una ficha",
    steps: [
      {
        name: "Tu navegador",
        where: "La Sala",
        detail: "Pide la página de una película.",
      },
      {
        name: "Caché",
        where: "Workers Cache",
        detail: "Si la ficha tiene menos de un día, sale de aquí y no hace falta seguir.",
      },
      {
        name: "Servidor",
        where: "Next.js, en Cloudflare Workers",
        detail: "Si no está guardada, la pinta. La clave de la API no sale de aquí.",
      },
      {
        name: "TMDB",
        where: "API externa",
        detail: "Da la ficha, el reparto y las plataformas de España.",
      },
    ],
  },
  stack: [
    {
      name: "Next.js 16 (App Router) + React 19",
      category: "frontend",
      why: "Los server components llaman a TMDB desde el servidor, y la clave de la API no sale de ahí.",
    },
    {
      name: "CSS propio (oklch)",
      category: "frontend",
      why: "Toda la paleta sale de dos números, el tono y la intensidad. Al abrir una ficha se cambian por los del póster y la página entera se tiñe con él.",
    },
    {
      name: "localStorage + useSyncExternalStore",
      category: "frontend",
      why: "La lista de pendientes se guarda en el navegador y todos los botones se enteran a la vez. No hay cuentas ni backend, así que no hizo falta una librería de estado.",
    },
    {
      name: "TMDB API",
      category: "backend",
      why: "Películas, series, personas, temporadas y plataformas (con datos de JustWatch) en un solo proveedor, y con textos en español de España. Las fichas antiguas, que van por código de IMDb, todavía usan OMDb.",
    },
    {
      name: "Cloudflare Workers + OpenNext",
      category: "infra",
      why: "OpenNext adapta la web al runtime de Workers. Por delante hay un Worker propio que decide qué páginas se guardan y cuánto tiempo.",
    },
    {
      name: "TypeScript",
      category: "tooling",
      why: "Las respuestas de TMDB tienen sus propios tipos (TmdbMovieResult, TmdbCollection, TmdbTVSeason...).",
    },
    {
      name: "node:test + GitHub Actions",
      category: "tooling",
      why: "Prueban en cada push cuánto se guarda cada página, el reparto de los títulos y que un identificador raro no cambie la dirección a la que se llama. Es el ejecutor que trae Node, sin instalar nada.",
    },
  ],
  caseStudy: {
    problem:
      "Saber si una película es buena es fácil. Lo pesado es averiguar dónde verla. Muchos buscadores se quedan en la ficha y la nota, sin decirte en qué plataforma está ahora en España ni si va incluida en la suscripción o hay que alquilarla o comprarla.",
    decisions: [
      {
        title: "La clave de TMDB no llega al navegador",
        swap: { from: "Llamar desde el navegador", to: "Llamar desde el servidor" },
        detail:
          "Todas las peticiones salen de funciones de servidor (lib/tmdb.ts y services/tmdb.ts) que usan los server components. La clave está en una variable de entorno sin el prefijo NEXT_PUBLIC_, así que no acaba en el bundle.",
      },
      {
        title: "Guardar la página entera, no cada petición",
        swap: { from: "Caché por petición", to: "Caché de la página" },
        detail:
          "Un Worker delante de Next.js guarda la página ya hecha: un día las fichas, que cambian poco, y una hora las listas. Mientras se renueva por detrás sigue sirviendo la copia. Si TMDB ha fallado y la página está a medias, no se guarda: una caída de un minuto no se queda un día en la caché.",
      },
      {
        title: "Los filtros van en la URL",
        swap: { from: "Filtros en el estado", to: "Filtros en la URL" },
        detail:
          "Tipo, género, orden, nota mínima, año y plataforma son parámetros de la URL. Puedes compartir una búsqueda con un enlace, y no tengo que sincronizar a mano el estado de React con la dirección.",
      },
    ],
    challenge:
      "Que cupiera en el plan gratuito de Cloudflare. Da 10 ms de CPU por petición, y pintar una página gasta bastante más. La salida fue que casi nunca haya que pintarla: el Worker de delante sirve la copia guardada y solo se trabaja cuando caduca. El otro quebradero de cabeza fueron los títulos, que llenan el ancho como en un cartel de cine. El servidor calcula con las medidas de cada letra cuánto hay que estirar cada línea, así que la página llega compuesta y nada salta al cargar.",
    result: {
      cifra: { numero: 3, despues: " maneras" },
      cubos: { total: 3, columnas: 3 },
      pie: "de verlo: con la suscripción, en alquiler o en venta. Cada ficha dice cuáles hay en España y en qué plataformas.",
      datos: [
        {
          title: "Para explorar",
          text: "Películas, series, temporadas, colecciones y personas, con filtros.",
        },
        {
          title: "En cada ficha",
          text: "Reparto, tráilers y reseñas. Y puedes guardarla en pendientes.",
        },
        {
          title: "Si aquí no hay datos",
          text: "Enseña los de Estados Unidos, y lo avisa.",
        },
      ],
    },
  },
};
