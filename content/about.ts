export type HabitSceneId = "causa" | "fases" | "leer";

/** Cada costumbre lleva detrás un proyecto o un trabajo que la explica. */
export const HABITS: {
  title: string;
  body: string;
  href: string;
  /** Proyecto que la explica, si lo hay: pone el color de la escena y del cable. */
  slug?: string;
  link: string;
  scene: HabitSceneId;
}[] = [
  {
    title: "Primero la causa, luego el parche",
    body: "En soporte 24×7, «no responde» es donde empieza el trabajo: puede ser el DNS, la conexión o un certificado caducado. NetPulse sale de ahí, y por eso comprueba cada cosa por separado.",
    slug: "netpulse",
    href: "/proyectos/netpulse",
    link: "Ver NetPulse",
    scene: "causa",
  },
  {
    title: "Por fases, sin romper nada por el camino",
    body: "CodeQuest RPG era una prueba de concepto a medias. Lo reconstruí por fases y pasé a TypeScript archivo por archivo, comprobando cada vez que compilaba y que se podía jugar. Tardas más, pero siempre sabes qué cambio rompió algo.",
    slug: "codequest-rpg",
    href: "/proyectos/codequest-rpg",
    link: "Ver CodeQuest RPG",
    scene: "fases",
  },
  {
    title: "Leer antes de tocar",
    body: "En las prácticas en Indra trabajé sobre microservicios que ya estaban en producción, con el flujo de revisión del equipo. Primero intento entender por qué algo está hecho así, y después lo cambio.",
    href: "/sobre-mi#experiencia",
    link: "Ver dónde he trabajado",
    scene: "leer",
  },
];

/** Carencias de verdad frente a lo que pide un primer puesto, no virtudes disfrazadas. */
export const GAPS = [
  {
    title: "Equipo de producto",
    body: "Todavía no he trabajado en un equipo de producto grande, con prioridades que marcan otros. Es lo que busco ahora.",
  },
  {
    title: "Contenedores a escala",
    body: "Uso Docker y varios PaaS para desplegar lo mío, pero no he operado contenedores a escala ni he montado métricas, trazas y alertas en serio.",
  },
  {
    title: "NoSQL y colas",
    body: "Con datos, lo mío es lo relacional. De NoSQL solo he usado Cloudflare KV, para el historial de esta web. Sobre colas y procesamiento asíncrono he leído, pero no he puesto nada en producción.",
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

/** El reparto, en corto, para la portada. Los controles van en AI_RULES. */
export const AI_DEAL = {
  ia: ["Propone soluciones", "Escribe el código"],
  yo: ["Decido la arquitectura y los datos", "Digo qué se queda fuera", "Reviso cada diff"],
};

/** El ejemplo de la portada. Las cifras son las de src/lib/shoppingList.ts de Mi Plan. */
export const AI_CASE = {
  slug: "mi-plan",
  title: ["El código estaba bien.", "La lista no servía."],
  body: "La primera lista de la compra de Mi Plan sumaba los ingredientes sin fallar y daba el total en gramos. Me di cuenta en el supermercado: así no sabes cuántos botes coger. Ahora sabe en qué envase se vende cada cosa.",
  producto: "Queso cottage",
  antes: "2400g",
  ahora: "10 tarrinas",
  envases: 10,
};
