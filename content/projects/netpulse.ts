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
  demoNote:
    "La API está en el plan gratuito de Render y se duerme tras 15 minutos sin tráfico. La primera carga puede tardar mientras arranca, y el histórico tiene huecos de esos ratos.",
  images: [
    {
      base: "/proyectos/netpulse-1",
      alt: "Panel de NetPulse con la disponibilidad de 21 servicios",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
    {
      base: "/proyectos/netpulse-2",
      alt: "Topología de NetPulse con tres redes y el estado de cada servicio",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
  ],
  stack: [
    {
      name: "NestJS",
      category: "backend",
      why: "Sus módulos y servicios encajan bien con tener una clase por tipo de check (CheckStrategy), y @nestjs/schedule resuelve el scheduler.",
    },
    {
      name: "Prisma + PostgreSQL",
      category: "backend",
      why: "Migraciones versionadas y una tabla de agregados por hora (HourlyStat) con índices compuestos. Así calculo el uptime de varias semanas sin recorrer todas las filas.",
    },
    {
      name: "Next.js (App Router) + Tailwind",
      category: "frontend",
      why: "Los server components llaman a la API desde el servidor, así que no hay CORS que configurar.",
    },
    {
      name: "pnpm workspaces (monorepo)",
      category: "tooling",
      why: "La API y la web usan los mismos tipos (CheckType, MonitoredService, CheckResult) desde packages/shared-types. Si estuvieran duplicados, tarde o temprano dejarían de coincidir.",
    },
    {
      name: "node:dgram (cliente NTP propio)",
      category: "backend",
      why: "El check de NTP habla el protocolo directamente sobre un socket UDP. Al descartar el ping quería otro check de red de bajo nivel que no dependiera de ningún binario del sistema.",
    },
    {
      name: "Render",
      category: "infra",
      why: "El scheduler tiene que seguir vivo entre peticiones, y para eso hace falta un proceso persistente. La web no lo necesita y va aparte, en Cloudflare Workers.",
    },
  ],
  caseStudy: {
    problem:
      "Un HTTP GET no basta para saber si un servicio sigue en pie. Un DNS que no resuelve, un socket que no conecta y un certificado a punto de caducar son problemas distintos y se arreglan de forma distinta. Quería un panel que los distinguiera y que, de paso, juntara las dos cosas que he estudiado: redes (ASIR) y desarrollo web (DAW).",
    decisions: [
      {
        title: "Por qué no hay ping",
        detail:
          "Un ping ICMP necesita CAP_NET_RAW o llamar al binario del sistema, y en un contenedor de un PaaS no tienes garantizada ninguna de las dos cosas. Un check TCP con net.Socket me dice lo mismo (si llego y cuánto tardo) y además mide lo que cuesta abrir la conexión.",
      },
      {
        title: "Los tipos, en un paquete compartido",
        detail:
          "La API y la web manejan los mismos datos. Con los tipos en un paquete del monorepo, si cambio uno y me olvido de la otra parte, no compila. Con copias me habría enterado en producción.",
      },
      {
        title: "Uptime calculado sobre agregados por hora",
        detail:
          "Sacar el uptime de un mes contando filas de CheckResult son unas 8.600 filas por servicio cada vez que se abre el panel. Con el agregado por hora son unas 720, sobre un índice compuesto. La latencia media se divide entre latencyChecks y no entre totalChecks, porque un timeout no tiene latencia y tiraría la media hacia abajo.",
      },
      {
        title: "Separar el verde de marca del verde de «OK»",
        detail:
          "El verde fósforo de la interfaz se confundía con el verde de estado correcto. Dejé el saturado para la identidad y el OK, uno apagado para el resto de la interfaz y el cian para los datos. Los valores están en OKLCH y los comprueba un script, que también exige que se distingan con protanopia y deuteranopia.",
      },
    ],
    challenge:
      "Los cinco tipos de check (HTTP, DNS, TCP, TLS y NTP) comparten una interfaz, CheckStrategy, así que añadir otro no obliga a tocar el scheduler. Este los lanza todos en paralelo con Promise.allSettled para que un timeout no retrase a los demás. El más laborioso fue el de NTP: monta a mano un paquete NTPv3 de 48 bytes sobre node:dgram y calcula el desfase del reloj con las cuatro marcas de tiempo del protocolo (T1 a T4).",
    result:
      "Está en marcha: la API en Render, con el scheduler comprobando los 21 servicios, y la web en Cloudflare Workers. Los tests cubren los checks (con fetch, dns y net simulados) y el cálculo del agregado por hora, incluido uno que reproduce un bug que tuve con la media. Queda una cosa pendiente: el plan gratuito de Render duerme la API y deja huecos en el histórico. Para que sea un monitor serio tiene que pasar a un plan de pago.",
  },
};
