import type { Project } from "@/content/types";

export const miPlan: Project = {
  slug: "mi-plan",
  title: "Mi Plan",
  label: "Mi Plan",
  cable: { color: "#c9ec2c", ink: "#141617" },
  tagline:
    "Mi app de comidas, gimnasio y diario de entrenos, pensada para trabajar a turnos.",
  status: "live",
  featured: false,
  tags: ["Herramientas"],
  repos: [{ label: "Repositorio", url: "https://github.com/pablo-redondo/mi-plan" }],
  demoUrl: "https://mi-plan.pablo-redondo.dev",
  images: [
    {
      base: "/proyectos/mi-plan-1",
      alt: "Mi Plan en el móvil: macros y turno de la semana",
      widths: [390, 780],
      width: 780,
      height: 1492,
    },
    {
      base: "/proyectos/mi-plan-2",
      alt: "Lista de la compra según el turno",
      widths: [390, 780],
      width: 780,
      height: 1492,
    },
    {
      base: "/proyectos/mi-plan-3",
      alt: "Rutina de gimnasio según el turno",
      widths: [390, 780],
      width: 780,
      height: 1492,
    },
  ],
  flow: {
    title: "Qué pasa al hacer la compra",
    steps: [
      {
        name: "El plan",
        where: "plan.json, con tipos",
        detail: "Comidas, macros y rutina de cada turno. Aquí no hay código.",
      },
      {
        name: "Tu turno",
        where: "React",
        detail: "Eliges el turno de la semana y se queda con las comidas que tocan.",
      },
      {
        name: "La lista",
        where: "shoppingList.ts",
        detail: "Suma los ingredientes y los pasa a envases de los que hay en el súper.",
      },
    ],
  },
  stack: [
    {
      name: "Vite + React 19",
      category: "frontend",
      why: "Es una SPA personal y no necesita SSR. Vite arranca al instante.",
    },
    {
      name: "TypeScript",
      category: "tooling",
      why: "El plan está tipado en src/types/plan.ts. Si el JSON y los componentes dejan de cuadrar, no compila.",
    },
    {
      name: "Tailwind CSS v4 (CSS-first)",
      category: "frontend",
      why: "El tema se define con @theme, sin tailwind.config.js. Hay un solo color de acento para no recargar la interfaz.",
    },
    {
      name: "vite-plugin-pwa",
      category: "tooling",
      why: "Se instala en el móvil y funciona sin conexión. La consulto en el gimnasio y haciendo la compra, donde no siempre hay cobertura.",
    },
    {
      name: "localStorage + export/import JSON",
      category: "frontend",
      why: "No hay backend. Como el diario guarda meses de progresión y vive solo en el navegador, se puede exportar e importar por si acaso.",
    },
    {
      name: "Vitest + Testing Library",
      category: "tooling",
      why: "Cubre la lógica de src/lib y src/hooks, sobre todo la conversión a envases y la validación al importar.",
    },
    {
      name: "GitHub Actions",
      category: "tooling",
      why: "Lint, tests y build en cada push y pull request.",
    },
    {
      name: "Cloudflare Workers",
      category: "infra",
      why: "Sirve la app como archivos estáticos. Para un único usuario no quería un servidor que mantener.",
    },
  ],
  caseStudy: {
    problem:
      "Los planes de comidas y gimnasio dan por hecho que desayunas, comes y entrenas a la misma hora todos los días. Si trabajas a turnos rotativos, no sirven: el turno de la semana decide qué comidas tocan y cuándo. Empecé con un HTML de una sola página y lo reescribí en React y TypeScript cuando se volvió difícil de mantener.",
    decisions: [
      {
        title: "El plan es un JSON tipado",
        swap: { from: "Textos dentro del JSX", to: "Un JSON con tipos" },
        detail:
          "Las comidas, los macros, la rutina y las reglas están en src/data/plan.json, y los componentes solo los pintan. Cambiar lo que como esta semana es editar el JSON. El plan cambia bastante más a menudo que el código, así que me interesaba tenerlos separados.",
      },
      {
        title: "Sin backend, pero con copia de seguridad",
        swap: { from: "Montar un backend", to: "localStorage y exportar" },
        detail:
          "El diario de entrenos vive en localStorage y es el único sitio donde están meses de progresión. Montar un backend solo para eso me parecía demasiado, así que se exporta y se importa en JSON. parseSessionsExport valida el archivo antes de tocar nada: si está mal, avisa y el historial se queda como estaba.",
      },
      {
        title: "Un solo color de acento",
        swap: { from: "Un color por categoría", to: "Un solo acento" },
        detail:
          "La primera versión tenía un color de fondo por categoría (turnos, tipos de comida, PUSH/PULL/LEGS) y quedó recargadísima. Ahora las categorías se distinguen por la tipografía y los iconos, y el color marca solo lo que se puede tocar.",
      },
    ],
    challenge:
      "La primera lista de la compra sumaba ingredientes y daba el total en gramos. Era correcto y no servía para nada: «Queso cottage 2400g» no te dice cuántos botes coger. Me di cuenta en el supermercado. Ahora src/lib/shoppingList.ts sabe en qué formato se vende cada cosa (tarrina de 250 g, cartón de 1 L, docena de huevos) y redondea al envase siguiente. El peso exacto sigue ahí, en segundo plano.",
    result:
      "La uso desde que la reescribí. Está en Cloudflare Workers, la tengo instalada en el móvil como PWA y el diario acumula sesiones de entrenamiento reales. Si un día se borran los datos del navegador, tengo la exportación.",
  },
};
