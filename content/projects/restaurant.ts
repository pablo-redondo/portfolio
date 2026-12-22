import type { Project } from "@/content/types";

export const restaurant: Project = {
  slug: "restaurant",
  title: "Marqués",
  label: "Marqués",
  cable: { color: "#19b36b", ink: "#141617" },
  tagline:
    "Reservas para un restaurante, con una API REST en Node, Express y PostgreSQL y una web en Next.js que se despliega por separado.",
  status: "live",
  featured: false,
  tags: ["Full-stack"],
  repos: [
    { label: "API", url: "https://github.com/pablo-redondo/restaurant-api" },
    { label: "Web", url: "https://github.com/pablo-redondo/restaurant-web" },
  ],
  demoUrl: "https://marques.pablo-redondo.dev",
  demoNote:
    "La API está en Fly.io y se duerme cuando nadie la usa. La primera petición puede tardar unos segundos mientras arranca la máquina.",
  images: [
    {
      base: "/proyectos/restaurant-1",
      alt: "Portada de la web del restaurante Marqués",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
    {
      base: "/proyectos/restaurant-2",
      alt: "Reserva de mesa con calendario, horas y comensales",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
  ],
  stack: [
    {
      name: "Next.js 14 (App Router) + React 18",
      category: "frontend",
      why: "Casi todo el sitio es contenido (portada y carta), con unas pocas rutas que piden iniciar sesión: las reservas y el panel de administración.",
    },
    {
      name: "TypeScript",
      category: "tooling",
      why: "Los mismos tipos (User, Reservation, Table, Review) en las llamadas a la API y en la interfaz.",
    },
    {
      name: "Tailwind CSS",
      category: "frontend",
      why: "Hay bastante que maquetar entre portada, carta y panel, y así no mantengo una hoja de estilos aparte.",
    },
    {
      name: "Node.js + Express 5",
      category: "backend",
      why: "Una API REST de las de siempre. La web ya es un proyecto Next.js aparte, así que un framework full-stack sobraba.",
    },
    {
      name: "PostgreSQL",
      category: "backend",
      why: "Reservas, mesas y reseñas están relacionadas entre sí. Las claves foráneas y las restricciones UNIQUE hacen aquí buena parte del trabajo.",
    },
    {
      name: "JWT + bcryptjs",
      category: "backend",
      why: "La web y la API viven en sitios distintos. Con un token no necesitan compartir sesión.",
    },
    {
      name: "Fly.io",
      category: "infra",
      why: "Apaga las máquinas cuando no se usan y sale barato. A cambio, la primera petición es lenta.",
    },
    {
      name: "Cloudflare Workers",
      category: "infra",
      why: "Sirve la web. Se despliega desde main con Wrangler y GitHub Actions.",
    },
    {
      name: "GitHub Actions",
      category: "tooling",
      why: "Lint, tipos y tests en la API, más un workflow que llama a /health cada cierto tiempo para que Fly.io no la duerma.",
    },
  ],
  caseStudy: {
    problem:
      "Una reserva parece simple hasta que dos personas piden la misma mesa a la misma hora. El sistema tenía que impedir eso, llevar cada reserva de pendiente a confirmada o cancelada, y dejar que solo opine quien tuvo una reserva confirmada.",
    decisions: [
      {
        title: "Las dobles reservas las impide la base de datos",
        detail:
          "La aplicación comprueba si la mesa está libre antes de reservar, pero entre la comprobación y la escritura se puede colar otra petición. Por eso hay una restricción UNIQUE(table_id, date, time) en PostgreSQL: si las dos llegan a la vez, la segunda falla.",
      },
      {
        title: "Los permisos se ven en las rutas",
        detail:
          "Quién puede hacer qué (customer o admin) se declara con un middleware en la definición de cada ruta. Para saber qué está protegido basta con leer las rutas, sin entrar en cada controlador.",
      },
      {
        title: "La web no decide nada",
        detail:
          "restaurant-web no tiene base de datos ni reglas propias. Habla con la API con un cliente fetch y una sola variable de entorno, NEXT_PUBLIC_API_URL, sin proxy ni API routes por medio.",
      },
    ],
    challenge:
      "Lo que más se nota desde fuera es que la API se duerme. Fly.io apaga la máquina cuando no hay tráfico y la primera petición después puede tardar varios segundos. Lo mitigo con keepalive.yml, un workflow de GitHub Actions que llama cada cierto tiempo a /health, un endpoint que en principio era para las comprobaciones de un orquestador. Por dentro, los errores pasan por un único middleware (errorHandler) que convierte los de negocio (AppError) y los códigos de Postgres (23505 si hay duplicado, 23503 si falla una clave foránea) en respuestas HTTP coherentes. Así ningún controlador repite su try/catch.",
    result:
      "Las dos partes están en producción: la web en Cloudflare Workers y la API en Fly.io. La API tiene tests con Jest y Supertest, con Postgres simulado, centrados en lo que puede salir mal: la disponibilidad, quién es dueño de cada reserva y quién puede dejar una reseña. Lint, tipos y tests se pasan en cada push y pull request.",
  },
};
