import type { Project } from "@/content/types";

export const monitorPrecios: Project = {
  slug: "monitor-precios",
  title: "Monitor de precios",
  label: "Precios",
  // Su rojo es casi el de La Sala. Este azul es el de sus pegatinas cuando ya se han decolorado.
  cable: { color: "#b5cdec", ink: "#17148c" },
  tagline:
    "¿De verdad está rebajado? Guarda lo que cuesta un producto día a día y dice si la rebaja es real o si antes subieron el precio.",
  status: "live",
  featured: false,
  tags: ["Full-stack", "Herramientas"],
  repos: [{ label: "Repositorio", url: "https://github.com/pablo-redondo/monitor-precios" }],
  demoUrl: "https://precios.pablo-redondo.dev",
  seDuerme: true,
  probar: [
    {
      title: "La primera visita",
      text: "El hosting gratuito apaga la web cuando nadie la usa. La portada carga igual, pero entrar en la cuenta puede tardar alrededor de un minuto.",
    },
    {
      title: "La cuenta de prueba",
      text: "Con «Probar sin registro» entras directamente. La comparte todo el mundo y cada día vuelve a como estaba.",
    },
    {
      title: "Los productos sin veredicto",
      text: "El histórico empieza cuando alguien añade el producto. Con menos de siete días no aconseja, salvo que la tienda diga desde cuándo tiene ese precio, como hace IKEA.",
    },
  ],
  frase: "Te dice si una rebaja es real.",
  ficha: {
    base: "/proyectos/monitor-precios-ficha",
    alt: "Logotipo de Monitor de precios: un signo de porcentaje cuyos círculos son dos ojos, uno abierto y otro medio cerrado",
    widths: [800, 1600],
    width: 1600,
    height: 1000,
  },
  images: [
    {
      base: "/proyectos/monitor-precios-1",
      alt: "Portada de Monitor de precios: una pegatina de rebaja a medio despegar junto a una cama de 184 €",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
    {
      base: "/proyectos/monitor-precios-2",
      alt: "Panel de Monitor de precios: cada producto lleva una tira de tiempo con sus rebajas, rojas las recientes y azules las que llevan meses",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
    {
      base: "/proyectos/monitor-precios-3",
      alt: "Gráfica del precio de un producto en 90 días, con una etiqueta amarilla que se arrastra hasta el precio que quieres pagar",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
  ],
  flow: {
    title: "Qué pasa cuando pegas un enlace",
    steps: [
      {
        name: "Lectura",
        where: "FastAPI, en Render",
        detail: "Comprueba que la dirección es segura y lee el precio, el «antes» y la foto.",
      },
      {
        name: "Veredicto",
        where: "Python",
        detail: "Compara la rebaja con el precio más bajo de los 30 días anteriores.",
      },
      {
        name: "Vigilancia",
        where: "GitHub Actions, cada hora",
        detail: "Vuelve a mirar los productos a los que les toca: cada 2, 6 o 12 horas, según lo que varíen.",
      },
      {
        name: "Aviso",
        where: "Web, correo o Discord",
        detail: "Avisa si el producto llega a tu precio, marca un mínimo, cae de golpe o la rebaja es real.",
      },
    ],
  },
  stack: [
    {
      name: "HTMX + Jinja",
      category: "frontend",
      why: "El HTML sale del servidor y HTMX cambia solo el trozo que toca. Sin una SPA no se duplica lógica ni hay nada que compilar, y los formularios funcionan también sin JavaScript.",
    },
    {
      name: "CSS, SVG y JavaScript propios",
      category: "frontend",
      why: "La pegatina que se despega y la gráfica con la etiqueta que se arrastra están hechas a mano, sin librerías.",
    },
    {
      name: "Python + FastAPI",
      category: "backend",
      why: "Los mismos tipos validan lo que entra y generan la documentación de la API. El análisis de precios son funciones puras, sin base de datos ni HTTP, así que se prueban solas.",
    },
    {
      name: "PostgreSQL + SQLAlchemy",
      category: "backend",
      why: "Guarda el histórico y además hace de cola para los workers. Las migraciones las lleva Alembic.",
    },
    {
      name: "Render",
      category: "infra",
      why: "Sirve la web desde un contenedor en su plan gratuito. A cambio, se apaga cuando no hay visitas.",
    },
    {
      name: "Cloudflare Workers",
      category: "infra",
      why: "Va delante de Render: mientras la web despierta, enseña una copia de la portada y, en el resto de páginas, una espera que continúa sola.",
    },
    {
      name: "Neon",
      category: "infra",
      why: "Es el PostgreSQL de la demo. Al estar fuera de Render, el histórico no depende de que la web esté encendida.",
    },
    {
      name: "Docker",
      category: "infra",
      why: "La web y el worker salen de la misma imagen. En local, Docker Compose levanta los dos con su PostgreSQL.",
    },
    {
      name: "GitHub Actions",
      category: "tooling",
      why: "En cada push pasa tests, linter y tipado, aplica las migraciones y arranca todo con Docker Compose. También hace de worker de la demo, porque el plan gratuito de Render no incluye uno.",
    },
    {
      name: "pytest, mypy y Ruff",
      category: "tooling",
      why: "Los tests no salen a internet: las respuestas de las tiendas están simuladas. mypy va en modo estricto.",
    },
  ],
  caseStudy: {
    problem:
      "Un «antes 204 €, ahora 184 €» no dice nada si no sabes cuánto costaba el mes pasado. La directiva europea Ómnibus pide que ese «antes» sea el precio más bajo de los 30 días anteriores, pero desde fuera no hay forma de comprobarlo sin haberlo apuntado. Quería una aplicación que respondiera a una sola pregunta, si una rebaja es real, y que lo hiciera con productos de tiendas de verdad.",
    decisions: [
      {
        title: "Un lector para todas las tiendas",
        swap: { from: "Un scraper por tienda", to: "Los datos de schema.org" },
        detail:
          "Un scraper por tienda se rompe cada vez que una cambia de diseño. La mayoría publica sus productos con el vocabulario de schema.org para salir en Google, y eso cambia mucho menos. Con un solo lector funcionan IKEA o Casa del Libro sin código propio. Solo hay dos casos especiales: Steam, que tiene una API, y Shopify, cuyo JSON trae el precio anterior.",
      },
      {
        title: "PostgreSQL hace de cola",
        swap: { from: "Celery y Redis", to: "Una cola en PostgreSQL" },
        detail:
          "Los workers reservan los productos pendientes con FOR UPDATE SKIP LOCKED: cada uno se salta las filas que otro está cogiendo, así que puede haber varios sin repetir trabajo. La reserva caduca a los diez minutos, por si uno muere a medias. Para este volumen, Celery y Redis serían dos servicios más que mantener.",
      },
      {
        title: "Cualquier enlace, pero no a cualquier sitio",
        swap: { from: "Abrir la dirección", to: "Comprobar antes la IP" },
        detail:
          "Si el servidor abre la dirección que le den, alguien puede usarlo para llegar a una red interna. Solo acepta HTTPS y dominios públicos. Resuelve el DNS una vez, comprueba la IP y se conecta a esa misma, para que una segunda respuesta no pueda cambiarla. Cada redirección vuelve a pasar los mismos controles.",
      },
      {
        title: "El aviso se guarda antes de enviarse",
        swap: { from: "Enviar al momento", to: "Guardar y luego enviar" },
        detail:
          "El aviso y sus envíos se escriben en la misma transacción que el precio que los provoca. Si el correo falla o el proceso se cae, siguen en la base de datos y se reintentan hasta cinco veces. A cambio, en un caso raro uno podría llegar repetido.",
      },
      {
        title: "Si una tienda no quiere robots, no se insiste",
        swap: { from: "Esquivar el bloqueo", to: "Aceptar el no" },
        detail:
          "Se identifica con su nombre, respeta el robots.txt y espera entre dos peticiones a la misma web. PcComponentes, Decathlon o MediaMarkt rechazan las consultas automáticas, y ahí la aplicación lo dice y no sigue.",
      },
    ],
    challenge:
      "Lo difícil no es leer un precio, es no acusar a una tienda sin motivo. Una rebaja puede ser real, exagerada o inflada, y también puede llevar tanto tiempo puesta que ya es el precio normal: a partir de 60 días la trata así. La comparación usa el precio más bajo de los 30 días anteriores a la rebaja, incluido el que ya estaba vigente al empezar ese plazo. Si falta historia, no opina. Y como muchas tiendas eligen el país según la IP y el worker corre en otro continente, pide el precio de España y descarta cualquier respuesta en otra moneda, porque un solo precio en dólares estropearía el histórico.",
    challengeCode: {
      file: "app/analytics.py",
      code: `window_start = started_at - timedelta(days=REFERENCE_DAYS)
window = [p.cents for p in before if p.checked_at >= window_start]
# El precio que ya estaba vigente al empezar la ventana también cuenta.
window += [p.cents for p in before if p.checked_at < window_start][-1:]
reference = min(window)
real = discount(reference, current.cents)

if days >= PERMANENT_DAYS:
    kind = "permanente"
elif real <= 1:
    kind = "inflada"
elif claimed - real <= 3:
    kind = "real"
else:
    kind = "exagerada"`,
    },
    result: {
      cifra: { numero: 12, despues: " productos" },
      cubos: { total: 12, columnas: 4 },
      pie: "reales, de seis tiendas, en la cuenta de prueba. Cualquiera puede crear la suya y pegar otros enlaces.",
      datos: [
        {
          title: "Los datos salen",
          text: "Tiene API REST con tokens y exportación a CSV.",
        },
        {
          title: "Con tests",
          text: "Cubren el veredicto de cada tipo de rebaja, los controles de las descargas, los reintentos y que nadie pueda tocar los productos de otra persona.",
        },
        {
          title: "Le falta",
          text: "Limitar los intentos al iniciar sesión y poder recuperar la contraseña.",
        },
      ],
    },
  },
};
