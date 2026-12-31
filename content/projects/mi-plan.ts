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
  frase: "Comidas y gimnasio para quien trabaja a turnos.",
  ficha: {
    base: "/proyectos/mi-plan-ficha",
    alt: "Logotipo de Mi Plan: un reloj partido en tres turnos, uno en grueso",
    widths: [800, 1600],
    width: 1600,
    height: 1000,
  },
  images: [
    {
      base: "/proyectos/mi-plan-1",
      alt: "Reloj de 24 horas con las comidas, el gimnasio y el trabajo del turno de tarde",
      widths: [390, 780],
      width: 780,
      height: 1492,
    },
    {
      base: "/proyectos/mi-plan-2",
      alt: "Lista de la compra en forma de ticket, con productos tachados",
      widths: [390, 780],
      width: 780,
      height: 1492,
    },
    {
      base: "/proyectos/mi-plan-3",
      alt: "Próximo entreno, con la rutina de empuje, tirón y pierna debajo",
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
      why: "El tema se define con @theme, sin tailwind.config.js. Los layouts de móvil, tablet y escritorio son variantes propias en el mismo CSS.",
    },
    {
      name: "vite-plugin-pwa",
      category: "tooling",
      why: "Se instala en el móvil y funciona sin conexión. La consulto en el gimnasio y haciendo la compra, donde no siempre hay cobertura. La tipografía va dentro, así que se ve igual sin red.",
    },
    {
      name: "localStorage + export/import JSON",
      category: "frontend",
      why: "No hay backend. Como el diario guarda meses de progresión y vive solo en el navegador, se puede exportar e importar por si acaso.",
    },
    {
      name: "Vitest + Testing Library",
      category: "tooling",
      why: "Cubre la lógica de src/lib y src/hooks, sobre todo la conversión a envases, la validación al importar y qué comida toca a cada hora.",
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
        title: "El día no empieza a medianoche",
        swap: { from: "Una lista de horas", to: "Un reloj de 24 horas" },
        detail:
          "La app abre con una esfera de 24 horas: las comidas, el trabajo, el gimnasio, la hora actual y cuánto falta para la próxima comida. El día empieza en la primera comida y no a las 00:00. En turno de noche esa primera comida es a las 15:30, así que a las 23:00 el tupper de las 00:30 es el siguiente y no uno que ya pasó. Está en src/lib/clock.ts, con tests.",
      },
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
        title: "Navegar con lo que trae el navegador",
        swap: { from: "Una librería de rutas", to: "Enlaces y view transitions" },
        detail:
          "Cada pantalla tiene su dirección, así que el botón atrás y los enlaces compartidos funcionan. Son enlaces normales y un hook que escucha el cambio de hash, en src/hooks/useRoute.ts. Al pasar de una sección a otra, el panel lima se estira de una forma a la siguiente con la View Transitions API. Si el navegador no la tiene, o has pedido menos movimiento, cambia al instante.",
      },
      {
        title: "Un solo color de acento",
        swap: { from: "Un color por categoría", to: "Un solo acento" },
        detail:
          "La primera versión tenía un color de fondo por categoría (turnos, tipos de comida, PUSH/PULL/LEGS) y quedó recargadísima. Ahora las categorías se distinguen por la tipografía y los iconos, y el lima queda para lo activo y para el panel grande de cada sección. De 22:00 a 07:00 ese panel pasa a fondo oscuro, para que no deslumbre en el turno de noche.",
      },
    ],
    challenge:
      "La primera lista de la compra sumaba ingredientes y daba el total en gramos. Era correcto y no servía para nada: «Queso cottage 2400g» no te dice cuántos botes coger. Me di cuenta en el supermercado. Ahora src/lib/shoppingList.ts sabe en qué formato se vende cada cosa (tarrina de 250 g, cartón de 1 L, docena de huevos) y redondea al envase siguiente. El peso exacto sigue ahí, en segundo plano.",
    result: {
      cifra: { numero: 24, despues: " horas" },
      cubos: { total: 24, columnas: 6 },
      pie: "en una esfera, con las comidas, el trabajo y el gimnasio de cada turno. La llevo instalada en el móvil y la uso desde que la reescribí.",
      datos: [
        {
          title: "Entrenos de verdad",
          text: "El diario acumula sesiones de entrenamiento reales.",
        },
        {
          title: "Con copia",
          text: "Si un día se borran los datos del navegador, tengo la exportación.",
        },
        {
          title: "Sin backend",
          text: "Está en Cloudflare Workers y no hay ningún servidor detrás.",
        },
      ],
    },
  },
};
