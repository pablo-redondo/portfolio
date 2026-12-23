import type { Project } from "@/content/types";

export const pabloRedondoDev: Project = {
  slug: "pablo-redondo-dev",
  title: "pablo-redondo.dev",
  label: "Esta web",
  cable: { color: "#ffc917", ink: "#141617" },
  tagline:
    "Esta misma web. Un panel de parcheo con un cable por proyecto y LEDs que dicen si cada uno responde ahora mismo.",
  status: "live",
  featured: false,
  tags: ["Full-stack"],
  repos: [{ label: "Repositorio", url: "https://github.com/pablo-redondo/portfolio" }],
  demoUrl: "https://pablo-redondo.dev",
  frase: "Esta misma web: un panel de red con un cable por proyecto.",
  ficha: {
    base: "/proyectos/pablo-redondo-dev-ficha",
    alt: "Titular de la portada: «Construyo los sistemas que antes sostenía»",
    widths: [800, 1600],
    width: 1600,
    height: 1000,
  },
  images: [
    {
      base: "/proyectos/pablo-redondo-dev-1",
      alt: "Portada de este portfolio",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
    {
      base: "/proyectos/pablo-redondo-dev-2",
      alt: "Página Sobre mí: del frontal de un equipo de red salen siete cables, uno a cada aplicación",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
  ],
  flow: {
    title: "Qué pasa al abrir la portada",
    steps: [
      {
        name: "Tu navegador",
        where: "pablo-redondo.dev",
        detail: "Recibe la página ya hecha y pide el estado de los proyectos.",
      },
      {
        name: "Servidor",
        where: "/api/status, en Cloudflare Workers",
        detail: "Llama a cada proyecto y mide cuánto tarda.",
      },
      {
        name: "Los proyectos",
        where: "Siete despliegues",
        detail: "Contestan, o no. Las dos cosas se enseñan.",
      },
      {
        name: "Historial",
        where: "Cloudflare KV",
        detail: "Guarda las medidas de 30 días. De ahí sale el porcentaje.",
      },
    ],
  },
  stack: [
    {
      name: "Next.js 16 (App Router)",
      category: "frontend",
      why: "El contenido se genera en el servidor. Solo llevan JavaScript las partes que lo necesitan, como el panel de parcheo o la tabla de estado.",
    },
    {
      name: "React 19 + TypeScript estricto",
      category: "frontend",
      why: "Los proyectos están tipados en content/types.ts. Si a un caso de estudio le falta el reto o un estado no existe, no compila.",
    },
    {
      name: "Tailwind CSS v4 (CSS-first, @theme)",
      category: "frontend",
      why: "Los colores, la letra y las piezas que se repiten se definen una vez en globals.css. Tailwind lo uso para colocar cosas. No hay tailwind.config.js.",
    },
    {
      name: "next/font (Archivo variable)",
      category: "frontend",
      why: "Una sola familia con eje de anchura: ensanchada en los titulares y estrecha en las etiquetas de los puertos. Next la sirve desde el propio sitio, sin pedir nada a Google.",
    },
    {
      name: "OpenNext + Cloudflare Workers",
      category: "infra",
      why: "OpenNext adapta la salida de Next.js al runtime de Workers. Tengo aquí también otros proyectos, y así están todos en el mismo sitio.",
    },
    {
      name: "Cloudflare KV",
      category: "infra",
      why: "Guarda 30 días de comprobaciones. El porcentaje de disponibilidad de la portada se calcula con eso.",
    },
    {
      name: "GitHub Actions",
      category: "tooling",
      why: "Pasa lint, tipos, contraste y build en cada push. Del despliegue se encarga Cloudflare.",
    },
  ],
  caseStudy: {
    problem:
      "La versión anterior parecía una terminal: fondo oscuro, letra monoespaciada y comandos. Funcionaba, pero se parecía a muchos otros portfolios de desarrollador. Tiré el diseño entero y busqué algo que saliera de mi trabajo. Llevo años delante de armarios de red, así que la portada es un panel de parcheo.",
    decisions: [
      {
        title: "Un color por proyecto, y ninguno de adorno",
        swap: { from: "Color de adorno", to: "Un color por proyecto" },
        detail:
          "Cada proyecto tiene su cable, y ese color tiñe su puerto, su ficha y su página. Vive en los datos del proyecto, así que al añadir uno nuevo la web entera ya sabe de qué color pintarlo. Lo demás es gris de armario y negro.",
      },
      {
        title: "La web funciona sin los cables",
        swap: { from: "Botones con JavaScript", to: "Enlaces normales" },
        detail:
          "Los puertos son enlaces normales: funcionan con teclado, en móvil y sin JavaScript. Los cables se dibujan encima en un SVG que no captura clics. La física escribe directamente en el SVG, sin pasar por React en cada fotograma, y el bucle se para cuando los cables se quedan quietos.",
      },
      {
        title: "El contraste se calcula",
        swap: { from: "A ojo", to: "Un script en el CI" },
        detail:
          "Un script aplica la fórmula de WCAG 2 a la tinta de cada cable y a los grises de la web. Si alguna pareja baja de 4,5, el CI falla. Así no dependo de si a mí me parece que se lee bien.",
      },
    ],
    challenge:
      "Un LED verde no vale nada si nadie comprueba lo que hay detrás. El servidor de la web hace una petición HTTP a cada proyecto y enseña lo que responde, también cuando es un error. Guardo el resultado 5 minutos en memoria para no bombardear esos servicios cada vez que alguien abre la página, y el historial de 30 días en Cloudflare KV.",
    result:
      "Está en Cloudflare Workers con dominio propio. En Lighthouse, el rendimiento en móvil pasa de 90 y la accesibilidad es de 100. Lo sigo cambiando a menudo, por fases, para poder revisar cada una antes de empezar la siguiente.",
  },
};
