export type HabitSceneId = "causa" | "fases" | "leer";

/** Cada costumbre lleva detrás un proyecto o un trabajo que la explica. */
export const HABITS: {
  /** Un renglón por elemento: abierto va en grande y no puede partirse por cualquier sitio. */
  title: readonly string[];
  /** Cómo se llama con el panel cerrado. */
  corto: string;
  body: string;
  href: string;
  /** Proyecto que la explica, si lo hay: pone el color del panel. */
  slug?: string;
  link: string;
  scene: HabitSceneId;
}[] = [
  {
    title: ["Primero la causa,", "luego el parche"],
    corto: "Primero la causa",
    body: "En soporte 24×7, «no responde» es donde empieza el trabajo: puede ser el DNS, la conexión o un certificado caducado. NetPulse sale de ahí, y por eso comprueba cada cosa por separado.",
    slug: "netpulse",
    href: "/proyectos/netpulse",
    link: "Ver NetPulse",
    scene: "causa",
  },
  {
    title: ["Por fases, sin romper", "nada por el camino"],
    corto: "Por fases",
    body: "CodeQuest RPG era una prueba de concepto a medias. Lo reconstruí por fases y pasé a TypeScript archivo por archivo, comprobando cada vez que compilaba y que se podía jugar. Tardas más, pero siempre sabes qué cambio rompió algo.",
    slug: "codequest-rpg",
    href: "/proyectos/codequest-rpg",
    link: "Ver CodeQuest RPG",
    scene: "fases",
  },
  {
    title: ["Leer antes", "de tocar"],
    corto: "Leer antes de tocar",
    body: "En las prácticas en Indra trabajé sobre microservicios que ya estaban en producción, con el flujo de revisión del equipo. Primero intento entender por qué algo está hecho así, y después lo cambio.",
    href: "/sobre-mi#experiencia",
    link: "Ver dónde he trabajado",
    scene: "leer",
  },
];

/** Carencias de verdad frente a lo que pide un primer puesto, no virtudes disfrazadas. */
/** `tengo` va en letra rellena y `falta` en hueca: tiene que ser verdad palabra por palabra. */
export const GAPS: { tengo?: string; falta: string; body: string }[] = [
  {
    tengo: "Equipo",
    falta: "de producto",
    body: "Todavía no he trabajado en un equipo de producto grande, con prioridades que marcan otros. Es lo que busco ahora.",
  },
  {
    tengo: "Contenedores",
    falta: "a escala",
    body: "Uso Docker y varios PaaS para desplegar lo mío, pero no he operado contenedores a escala ni he montado métricas, trazas y alertas en serio.",
  },
  {
    falta: "NoSQL y brokers",
    body: "Con datos, lo mío es lo relacional. De NoSQL solo he usado Cloudflare KV, para el historial de esta web. La única cola que tengo funcionando, la de Monitor de precios, va sobre PostgreSQL: un broker como RabbitMQ o Kafka no lo he puesto en producción.",
  },
];

/** En orden: cada una es un control que el código pasa antes de llegar a main. */
export const AI_RULES = [
  {
    title: "Decidir",
    body: "Antes de pedirle nada decido la arquitectura, el modelo de datos y qué se queda fuera.",
  },
  {
    title: "Revisar",
    body: "Reviso cada diff como si fuera de un compañero. Si no entiendo por qué está ahí una línea, no se sube.",
  },
  {
    title: "Explicar",
    body: "Que compile no basta: tengo que poder explicarlo en una entrevista.",
  },
];
