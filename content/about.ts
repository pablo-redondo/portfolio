/** Cada costumbre lleva detrás un proyecto o un trabajo que la explica. */
export const HABITS = [
  {
    title: "Primero la causa, luego el parche",
    body: "En soporte 24×7, «no responde» es donde empieza el trabajo: puede ser el DNS, la conexión o un certificado caducado. NetPulse sale de ahí, y por eso comprueba cada cosa por separado.",
    href: "/proyectos/netpulse",
    link: "Ver NetPulse",
  },
  {
    title: "Por fases, sin romper nada por el camino",
    body: "CodeQuest RPG era una prueba de concepto a medias. Lo reconstruí por fases y pasé a TypeScript archivo por archivo, comprobando cada vez que compilaba y que se podía jugar. Tardas más, pero siempre sabes qué cambio rompió algo.",
    href: "/proyectos/codequest-rpg",
    link: "Ver CodeQuest RPG",
  },
  {
    title: "Leer antes de tocar",
    body: "En las prácticas en Indra trabajé sobre microservicios que ya estaban en producción, con el flujo de revisión del equipo. Primero intento entender por qué algo está hecho así, y después lo cambio.",
    href: "/proyectos/restaurant",
    link: "Ver Marqués",
  },
];

/** Carencias de verdad frente a lo que pide un primer puesto, no virtudes disfrazadas. */
export const GAPS = [
  "Todavía no he trabajado en un equipo de producto grande, con prioridades que marcan otros. Es lo que busco ahora.",
  "Uso Docker y varios PaaS para desplegar lo mío, pero no he operado contenedores a escala ni he montado métricas, trazas y alertas en serio.",
  "Con datos, lo mío es lo relacional. Sobre NoSQL, colas y procesamiento asíncrono he leído, pero no he puesto nada en producción.",
];

export const AI_RULES = [
  "Antes de pedirle nada decido la arquitectura, el modelo de datos y qué se queda fuera.",
  "Reviso cada diff como si fuera de un compañero. Si no entiendo por qué está ahí una línea, no se sube.",
  "Que compile no basta: tengo que poder explicarlo en una entrevista.",
];
