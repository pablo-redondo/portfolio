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
      alt: "Buscador de La Sala con filtros por género",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
  ],
  stack: [
    {
      name: "Next.js (App Router) + React 19",
      category: "frontend",
      why: "Los server components llaman a TMDB desde el servidor, y la clave de la API no sale de ahí.",
    },
    {
      name: "TypeScript",
      category: "tooling",
      why: "Las respuestas de TMDB tienen sus propios tipos (TmdbMovieResult, TmdbCollection, TmdbTVSeason...).",
    },
    {
      name: "TanStack Query",
      category: "frontend",
      why: "Para lo que sí pasa en el navegador, como la lista de pendientes y los filtros. Lo demás ya lo cachea Next en el servidor.",
    },
    {
      name: "Tailwind CSS v4",
      category: "frontend",
      why: "Casi toda la maquetación: catálogo, fichas y descubrimiento.",
    },
    {
      name: "TMDB API",
      category: "infra",
      why: "Películas, series, personas, temporadas y plataformas (con datos de JustWatch) en un solo proveedor, y con textos en español de España.",
    },
    {
      name: "localStorage",
      category: "frontend",
      why: "La lista de pendientes se guarda en el navegador. No hay cuentas ni backend.",
    },
  ],
  caseStudy: {
    problem:
      "Saber si una película es buena es fácil. Lo pesado es averiguar dónde verla. Muchos buscadores se quedan en la ficha y la nota, sin decirte en qué plataforma está ahora en España ni si va incluida en la suscripción o hay que alquilarla o comprarla.",
    decisions: [
      {
        title: "La clave de TMDB no llega al navegador",
        detail:
          "Todas las peticiones salen de funciones de servidor (lib/tmdb.ts y services/tmdb.ts) que usan los server components. La clave está en una variable de entorno sin el prefijo NEXT_PUBLIC_, así que no acaba en el bundle.",
      },
      {
        title: "Usar la caché de Next",
        detail:
          "Cada petición lleva next: { revalidate: 3600 }. La ficha de una película o la lista de géneros cambian muy poco, y una hora de caché me ahorra montar una capa propia.",
      },
      {
        title: "Los filtros van en la URL",
        detail:
          "Tipo, género, orden, nota mínima y año son parámetros de la URL. Puedes compartir una búsqueda con un enlace, y no tengo que sincronizar a mano el estado de React con la dirección.",
      },
    ],
    challenge:
      "Lo que da sentido a la app es la disponibilidad por plataforma. TMDB la incluye en su API con datos de JustWatch, separada en suscripción, alquiler y compra, y yo pido la de España. La consulta se hace en el servidor, igual que el resto del catálogo.",
    result:
      "Puedes explorar con filtros, ver fichas de películas, series, temporadas, colecciones y personas, con reparto, tráilers y reseñas, y guardar pendientes. Cada título indica en qué plataformas está en España. Los datos salen de TMDB y, en algunas pantallas, de OMDb.",
  },
};
