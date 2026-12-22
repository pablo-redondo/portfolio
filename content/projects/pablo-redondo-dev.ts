import type { Project } from "@/content/types";

export const pabloRedondoDev: Project = {
  slug: "pablo-redondo-dev",
  title: "pablo-redondo.dev",
  cardTitle: "pablo-redondo.dev",
  tagline:
    "Esta misma web: Next.js, un sistema de diseño propio y un único tema oscuro, en Cloudflare Workers.",
  status: "live",
  featured: false,
  tags: ["Full-stack"],
  repos: [{ label: "Repositorio", url: "https://github.com/pablo-redondo/portfolio" }],
  demoUrl: "https://pablo-redondo.dev",
  images: [],
  stack: [
    {
      name: "Next.js 16 (App Router)",
      category: "frontend",
      why: "El contenido se genera en el servidor. Solo llevan JavaScript las partes que lo necesitan, como el filtro del stack o el panel de estado.",
    },
    {
      name: "React 19 + TypeScript estricto",
      category: "frontend",
      why: "Los proyectos están tipados en content/types.ts. Si a un caso de estudio le falta el reto o un estado no existe, no compila.",
    },
    {
      name: "Tailwind CSS v4 (CSS-first, @theme)",
      category: "frontend",
      why: "Los colores, las superficies y la escala tipográfica se definen una vez en globals.css, y @theme inline los convierte en utilidades. No hay tailwind.config.js.",
    },
    {
      name: "next/font (Manrope + JetBrains Mono)",
      category: "frontend",
      why: "Next sirve las fuentes desde el propio sitio. El navegador no pide nada a Google y el texto no salta mientras cargan.",
    },
    {
      name: "OpenNext + Cloudflare Workers",
      category: "infra",
      why: "OpenNext adapta la salida de Next.js al runtime de Workers. Tengo aquí también otros proyectos, y así están todos en el mismo sitio.",
    },
    {
      name: "Playwright",
      category: "tooling",
      why: "Un script en CI abre cada demo publicada, incluida esta web, y guarda una captura. No tengo que hacerlas a mano.",
    },
    {
      name: "GitHub Actions",
      category: "tooling",
      why: "Pasa lint, tipos y build en cada push, y una vez por semana lanza el script de capturas. Del despliegue se encarga Cloudflare.",
    },
  ],
  caseStudy: {
    problem:
      "Una lista de tecnologías no demuestra gran cosa, así que quise que la propia web sirviera de ejemplo. El panel de la portada comprueba si mis proyectos responden, este incluido. Los colores y los tamaños salen de un sistema de diseño documentado en el CSS. Y la página de contacto tiene forma de terminal en vez de formulario.",
    decisions: [
      {
        title: "Solo tema oscuro",
        detail:
          "Lo diseñé para un tema oscuro y ahí se queda. Un modo claro decente es otro diseño, con sus propios contrastes que comprobar, y preferí hacer bien uno. Quien prefiera el claro se queda sin él.",
      },
      {
        title: "El contraste se calcula",
        detail:
          "Un script aplica la fórmula de WCAG 2 a cada par de texto y fondo, por ejemplo --ink-meta sobre --bg-raised. Así no dependo de si a mí me parece que se lee bien.",
      },
      {
        title: "Cambiar la paleta sin tocar las páginas",
        detail:
          "Al rediseñar los colores mantuve los nombres que ya usaban los componentes (bg-surface, text-ink-soft, border-line...) como alias de los nuevos. Cambió el color de toda la web sin editar una sola página, y voy pasando los componentes a los nombres nuevos según los toco.",
      },
    ],
    challenge:
      "Un badge que pone «operativo» no vale nada si nadie lo comprueba. El panel de estado hace una petición HTTP desde el servidor a cada proyecto y enseña lo que responde, también cuando es un error. Guardo el resultado 5 minutos en memoria para no bombardear esos servicios cada vez que alguien abre la página.",
    result:
      "Está en Cloudflare Workers con dominio propio. En Lighthouse, el rendimiento queda entre 94 y 100. Lo sigo cambiando a menudo, por fases, para poder revisar cada una antes de empezar la siguiente.",
  },
};
