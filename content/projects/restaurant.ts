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
  probar: [
    {
      title: "El panel de administración",
      text: "Reservas, mesas y reseñas, desde dentro. Se entra con esta cuenta de prueba.",
      cuenta: { usuario: "admin@restaurant.com", clave: "password" },
    },
    {
      title: "La primera carga",
      text: "La API se duerme cuando nadie la usa y puede tardar unos segundos en arrancar.",
    },
    {
      title: "Los datos",
      text: "Todo es ficticio y puedes tocar lo que quieras. No dejes datos tuyos: los vería cualquiera que entre.",
    },
  ],
  frase: "Reservas para un restaurante.",
  ficha: {
    base: "/proyectos/restaurant-ficha",
    alt: "Logotipo de Marqués: una M que es una corona, con su perla",
    widths: [800, 1600],
    width: 1600,
    height: 1000,
  },
  images: [
    {
      base: "/proyectos/restaurant-1",
      alt: "Portada de la web del restaurante Marqués con la foto de la sala",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
    {
      base: "/proyectos/restaurant-2",
      alt: "Reserva de mesa: calendario, horas de comida y cena, comensales y resumen",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
    {
      base: "/proyectos/restaurant-3",
      alt: "Carta de Marqués, con los platos agrupados por secciones",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
  ],
  flow: {
    title: "Qué pasa al reservar una mesa",
    steps: [
      {
        name: "Web",
        where: "Next.js, en Cloudflare Workers",
        detail: "Eliges día, hora y comensales. El token de tu sesión va en la petición.",
      },
      {
        name: "API",
        where: "Express, en Fly.io",
        detail: "Comprueba quién eres, cuánta gente cabe en la mesa y si está libre.",
      },
      {
        name: "Base de datos",
        where: "PostgreSQL",
        detail: "Guarda la reserva. Si otra se ha adelantado, un índice único la rechaza.",
      },
    ],
  },
  stack: [
    {
      name: "Next.js 16 (App Router) + React 19",
      category: "frontend",
      why: "Casi todo el sitio es contenido, con unas pocas rutas que piden iniciar sesión: las reservas y el panel. Empezó en Next.js 14 y lo subí para poder publicarlo en Cloudflare Workers.",
    },
    {
      name: "Tailwind CSS",
      category: "frontend",
      why: "Hay bastante que maquetar entre portada, carta y panel. Lo que se repite (botones, campos, tarjetas) se define una sola vez.",
    },
    {
      name: "Node.js + Express 5",
      category: "backend",
      why: "Una API REST de las de siempre. La web ya es un proyecto Next.js aparte, así que un framework full-stack sobraba.",
    },
    {
      name: "PostgreSQL",
      category: "backend",
      why: "Reservas, mesas y reseñas están relacionadas entre sí. Las claves foráneas y los índices únicos hacen aquí buena parte del trabajo. Las consultas son SQL escrito a mano, sin ORM.",
    },
    {
      name: "JWT + bcryptjs",
      category: "backend",
      why: "La web y la API viven en sitios distintos. Con un token no necesitan compartir sesión.",
    },
    {
      name: "helmet, rate limiting y express-validator",
      category: "backend",
      why: "Cabeceras de seguridad, un límite de peticiones más estricto en el login y validación de todo lo que entra.",
    },
    {
      name: "Cloudflare Workers + OpenNext",
      category: "infra",
      why: "Sirve la web. OpenNext adapta la salida de Next.js al runtime de Workers.",
    },
    {
      name: "Fly.io",
      category: "infra",
      why: "Apaga la máquina de la API cuando no se usa y sale barato. A cambio, la primera petición es lenta.",
    },
    {
      name: "Docker",
      category: "infra",
      why: "Fly.io construye la API con su Dockerfile, en dos etapas, para que la imagen final solo lleve lo compilado y las dependencias de producción. Con Docker Compose, la API y su PostgreSQL arrancan en local con un comando.",
    },
    {
      name: "TypeScript",
      category: "tooling",
      why: "En la web y en la API. En la web, los mismos tipos (User, Reservation, Table, Review) sirven para las llamadas y para la interfaz.",
    },
    {
      name: "Jest, Supertest y Testing Library",
      category: "tooling",
      why: "Supertest prueba la API por sus rutas, con la base de datos simulada y también contra un PostgreSQL real. Testing Library prueba en la web el inicio de sesión y el flujo de reserva.",
    },
    {
      name: "OpenAPI (Swagger)",
      category: "tooling",
      why: "La API está documentada en /api-docs, y desde ahí se puede probar cada ruta.",
    },
    {
      name: "GitHub Actions",
      category: "tooling",
      why: "Pasa lint, tipos y tests de la API y de la web en cada push.",
    },
  ],
  caseStudy: {
    problem:
      "Una reserva parece simple hasta que dos personas piden la misma mesa a la misma hora. El sistema tenía que impedir eso, llevar cada reserva de pendiente a confirmada o cancelada, y dejar que solo opine quien tuvo una reserva confirmada.",
    decisions: [
      {
        title: "Las dobles reservas las impide la base de datos",
        swap: { from: "Comprobarlo solo antes", to: "Índice único en PostgreSQL" },
        detail:
          "La aplicación comprueba si la mesa está libre antes de reservar, pero entre la comprobación y la escritura se puede colar otra petición. Por eso hay un índice único sobre mesa, fecha y hora en PostgreSQL: un test lanza ocho reservas a la vez y solo entra una. Al principio contaba también las canceladas, y esa mesa ya no se podía volver a reservar. Ahora solo cuenta las activas.",
      },
      {
        title: "Los permisos se ven en las rutas",
        swap: { from: "Roles en cada controlador", to: "Middleware en la ruta" },
        detail:
          "Qué pide sesión y qué es solo del administrador se declara con un middleware en la definición de cada ruta, y basta con leer las rutas para saberlo. Lo que depende de los datos, como que un cliente solo pueda cancelar sus propias reservas, se comprueba en el controlador.",
      },
      {
        title: "La web no decide nada",
        swap: { from: "Un proxy por medio", to: "fetch directo a la API" },
        detail:
          "restaurant-web no tiene base de datos: habla con la API con un cliente fetch, sin proxy ni API routes por medio. La dirección de la API sale de una variable de entorno y, si falta, del dominio en el que se está sirviendo la web. Eso último lo añadí después de publicar una versión que buscaba la API en localhost.",
      },
    ],
    challenge:
      "Lo que más se nota desde fuera es que la API se duerme. Fly.io apaga la máquina cuando no hay tráfico y la primera petición después puede tardar varios segundos. Probé a mantenerla despierta con un workflow programado cada cinco minutos, pero GitHub lo ejecutaba unas cinco veces al día y acabó desactivándolo. Ahora la despierta la propia web en cuanto entras, para que esté lista cuando vayas a reservar. Si vas muy rápido, la espera sigue ahí. Por dentro, los errores pasan por un único middleware (errorHandler) que convierte los de negocio (AppError) y los códigos de Postgres (23505 si hay duplicado, 23503 si falla una clave foránea) en respuestas HTTP coherentes. Así ningún controlador repite su try/catch.",
    result: {
      cifra: { antes: "Entra ", numero: 1, desde: 8, despues: " de 8" },
      cubos: { total: 8, llenos: 1, columnas: 4 },
      pie: "Un test lanza ocho reservas a la vez contra un PostgreSQL de verdad y solo una se queda con la mesa.",
      datos: [
        {
          title: "En producción",
          text: "La web está en Cloudflare Workers y la API, en Fly.io.",
        },
        {
          title: "Lo que puede salir mal",
          text: "Los tests de la API van a eso: la disponibilidad, quién es dueño de cada reserva y quién puede dejar una reseña.",
        },
        {
          title: "También la web",
          text: "Prueba el inicio de sesión, el flujo de reserva y el horario.",
        },
      ],
    },
  },
};
