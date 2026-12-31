import type { Project } from "@/content/types";

export const netpulse: Project = {
  slug: "netpulse",
  title: "NetPulse",
  label: "NetPulse",
  cable: { color: "#1cc8d6", ink: "#141617" },
  tagline:
    "Un panel que vigila 21 servicios públicos con checks de HTTP, DNS, TCP, TLS y NTP. Registra incidentes y tiene una vista de segmentación de red.",
  status: "live",
  featured: false,
  tags: ["Redes/Infra", "Full-stack"],
  repos: [{ label: "Repositorio", url: "https://github.com/pablo-redondo/netpulse" }],
  demoUrl: "https://netpulse.pablo-redondo.dev",
  probar: [
    {
      title: "La primera carga",
      text: "La API se duerme tras 15 minutos sin tráfico y puede tardar en arrancar.",
    },
    {
      title: "Los huecos del histórico",
      text: "Son los ratos en los que estuvo dormida y no comprobó nada.",
    },
  ],
  frase: "Vigila 21 servicios públicos.",
  ficha: {
    base: "/proyectos/netpulse-ficha",
    alt: "Logotipo de NetPulse: un puerto de red partido por un pulso",
    widths: [800, 1600],
    width: 1600,
    height: 1000,
  },
  images: [
    {
      base: "/proyectos/netpulse-1",
      alt: "Panel de NetPulse: un switch con un puerto por cada servicio vigilado",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
    {
      base: "/proyectos/netpulse-2",
      alt: "Topología de NetPulse dibujada como un armario de red cableado",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
    {
      base: "/proyectos/netpulse-3",
      alt: "Detalle de un servicio en NetPulse: su latencia de las últimas 24 horas frente a la normal",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
  ],
  flow: {
    title: "Qué pasa cada cinco minutos",
    steps: [
      {
        name: "Sonda",
        where: "Render, en Oregón",
        detail: "Lanza los 21 checks a la vez.",
      },
      {
        name: "Votación",
        where: "NestJS",
        detail: "Se queda con lo que ve la mayoría de las sondas y abre o cierra incidentes.",
      },
      {
        name: "Historial",
        where: "PostgreSQL",
        detail: "Guarda cada medida y actualiza el resumen de esa hora.",
      },
      {
        name: "Panel",
        where: "Next.js, en Cloudflare Workers",
        detail: "Lee la API desde el servidor y dibuja un switch con un puerto por servicio.",
      },
    ],
  },
  stack: [
    {
      name: "Next.js 16 (App Router) + React 19",
      category: "frontend",
      why: "Los server components llaman a la API desde el servidor, así que no hay CORS que configurar.",
    },
    {
      name: "CSS y SVG propios",
      category: "frontend",
      why: "El switch, el armario y las gráficas están dibujados a mano, sin librería de componentes ni de gráficas.",
    },
    {
      name: "NestJS",
      category: "backend",
      why: "Sus módulos separan bien sondas, votación, incidentes e historial, y @nestjs/schedule resuelve el scheduler.",
    },
    {
      name: "Prisma + PostgreSQL",
      category: "backend",
      why: "Migraciones versionadas y una tabla de resúmenes por hora (HourlyStat) con índices compuestos. Así calculo la disponibilidad de varias semanas sin recorrer todas las filas.",
    },
    {
      name: "node:dgram (cliente NTP propio)",
      category: "backend",
      why: "El check de NTP habla el protocolo directamente sobre un socket UDP. Al descartar el ping quería otro check de red de bajo nivel que no dependiera de ningún binario del sistema.",
    },
    {
      name: "Render",
      category: "infra",
      why: "El scheduler tiene que seguir vivo entre peticiones, y para eso hace falta un proceso persistente.",
    },
    {
      name: "Cloudflare Workers + OpenNext",
      category: "infra",
      why: "Sirve la web, que no necesita un proceso siempre encendido.",
    },
    {
      name: "Docker",
      category: "infra",
      why: "Empaqueta el agente, la sonda que se puede instalar en otro sitio. GitHub Actions construye la imagen y la arranca en cada push. Todavía no la tengo puesta en ninguna máquina: la API y la web van sin contenedor.",
    },
    {
      name: "TypeScript + pnpm workspaces",
      category: "tooling",
      why: "La API, la web y el agente viven en un monorepo y comparten los tipos y el código de los checks. Si estuvieran duplicados, tarde o temprano dejarían de coincidir.",
    },
    {
      name: "Jest + Supertest",
      category: "tooling",
      why: "Prueban cada check y la votación. Aparte, otra batería lanza la API contra un PostgreSQL de verdad.",
    },
    {
      name: "GitHub Actions",
      category: "tooling",
      why: "En cada push pasa lint y tests, construye la web y la imagen del agente, y prueba la API contra un PostgreSQL con las migraciones aplicadas desde cero.",
    },
  ],
  caseStudy: {
    problem:
      "Un HTTP GET no basta para saber si un servicio sigue en pie. Un DNS que no resuelve, un socket que no conecta y un certificado a punto de caducar son problemas distintos y se arreglan de forma distinta. Quería un panel que los distinguiera y que, de paso, juntara las dos cosas que he estudiado: redes (ASIR) y desarrollo web (DAW).",
    decisions: [
      {
        title: "Por qué no hay ping",
        swap: { from: "Ping ICMP", to: "Conexión TCP" },
        detail:
          "Un ping ICMP necesita CAP_NET_RAW o llamar al binario del sistema, y en un contenedor de un PaaS no tienes garantizada ninguna de las dos cosas. Un check TCP con net.Socket me dice lo mismo (si llego y cuánto tardo) y además mide lo que cuesta abrir la conexión.",
      },
      {
        title: "Lento se compara consigo mismo",
        swap: { from: "Un límite fijo", to: "Su propio histórico" },
        detail:
          "200 ms es normal para una página y muchísimo para un servidor de hora. Por eso cada servicio se compara con sus dos últimas semanas, con la mediana en vez de la media para que un pico suelto no cambie lo que es normal. Un test simula 21 servicios durante 30 días y exige cero falsas alarmas.",
      },
      {
        title: "Los tipos, en un paquete compartido",
        swap: { from: "Tipos duplicados", to: "Un paquete compartido" },
        detail:
          "La API y la web manejan los mismos datos. Con los tipos en un paquete del monorepo, si cambio uno y me olvido de la otra parte, no compila. Con copias me habría enterado en producción.",
      },
      {
        title: "Uptime calculado sobre agregados por hora",
        swap: { from: "Contar 8.600 filas", to: "Leer 720" },
        detail:
          "Sacar el uptime de un mes contando filas de CheckResult son unas 8.600 filas por servicio cada vez que se abre el panel. Con el agregado por hora son unas 720, sobre un índice compuesto. La latencia media se divide entre latencyChecks y no entre totalChecks, porque un timeout no tiene latencia y tiraría la media hacia abajo. Las medidas sueltas se borran a los 90 días, menos las de alrededor de cada caída. Los resúmenes se quedan.",
      },
      {
        title: "Una sola sonda no basta para dar algo por caído",
        swap: { from: "Fiarse de una sonda", to: "Que vote la mayoría" },
        detail:
          "Si solo mides desde un sitio, no sabes si se ha caído el servicio o tu propia conexión. Por eso los checks están en un paquete que ejecutan tanto el servidor como un agente que se instala donde quieras, y decide la mayoría. Si hay empate, no se toca nada. Y si a una sonda le falla casi todo a la vez, lo más probable es que se haya quedado sin red, así que no vota.",
      },
    ],
    challenge:
      "Lo difícil de un monitor es que no acuse a quien funciona. El correo de Gmail salía caído siempre, y era Render, que bloquea ese puerto en el plan gratuito. La API de GitHub caía a ratos, y era su límite de peticiones. Ahora vigila otro puerto y distingue una caída de un «ve más despacio». Por debajo, los cinco tipos de check (HTTP, DNS, TCP, TLS y NTP) comparten una interfaz, CheckStrategy, así que añadir otro no obliga a tocar el scheduler. Este los lanza todos a la vez, y cada uno lleva su propio límite de tiempo para que un servicio colgado no retrase la ronda. El más laborioso fue el de NTP: monta a mano un paquete NTPv3 de 48 bytes sobre node:dgram y calcula el desfase del reloj con las cuatro marcas de tiempo del protocolo (T1 a T4).",
    result: {
      cifra: { numero: 21, despues: " servicios" },
      cubos: { total: 21, columnas: 7 },
      pie: "comprobados por la API, que está en Render. La web está en Cloudflare Workers.",
      datos: [
        {
          title: "Cada caída, con informe",
          text: "Lo que vio la sonda minuto a minuto y qué más falló a la vez.",
        },
        {
          title: "Con tests",
          text: "Cubren los checks, la votación entre sondas y el resumen por hora, incluido uno que reproduce un bug que tuve con la media.",
        },
        {
          title: "Le falta",
          text: "Otra sonda: solo mide la de Oregón, así que el voto todavía es suyo. Y un plan de pago, porque el gratuito de Render duerme la API y deja huecos en el histórico.",
        },
      ],
    },
  },
};
