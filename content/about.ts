/**
 * La avería de la portada: una web no responde, y cada respuesta posible acaba en una costumbre
 * con el proyecto o el trabajo que la explica. `sale` es lo que pasa al elegirla, en los dos
 * renglones en que se parte en el móvil.
 *
 * `anchos` es la anchura de letra con la que cada texto llena el renglón, medida con la fuente: en
 * uno solo y, en el móvil, cada uno de los dos. Si cambia un texto, hay que volver a medirla.
 */
export const AVERIA = {
  antes: { sale: ["No", "responde"], anchos: [124, 125, 125] },
  opciones: [
    {
      tecla: "Reiniciar",
      sale: ["Sigue sin", "responder"],
      anchos: [79.5, 125, 115],
      title: "Primero la causa, luego el parche",
      body: "En soporte 24×7, «no responde» es donde empieza el trabajo: puede ser el DNS, la conexión o un certificado caducado. Por eso NetPulse comprueba cada cosa por separado.",
      slug: "netpulse",
      href: "/proyectos/netpulse",
      link: "Ver NetPulse",
    },
    {
      tecla: "Cambiarlo todo",
      sale: ["Ahora fallan", "tres cosas"],
      anchos: [68, 98, 112],
      title: "Por fases, sin romper nada por el camino",
      body: "CodeQuest RPG era una prueba de concepto a medias. Lo reconstruí por fases, comprobando cada vez que compilaba y que se podía jugar. Tardas más, pero sabes qué cambio rompió algo.",
      slug: "codequest-rpg",
      href: "/proyectos/codequest-rpg",
      link: "Ver CodeQuest RPG",
    },
    {
      tecla: "Mirar primero",
      sale: ["Certificado", "caducado"],
      anchos: [72.5, 106.5, 117],
      title: "Leer antes de tocar",
      body: "Ahora sí se puede arreglar. En las prácticas en Indra trabajé sobre microservicios que ya estaban en producción: primero intento entender por qué algo está hecho así, y después lo cambio.",
      slug: undefined,
      href: "/sobre-mi#experiencia",
      link: "Ver dónde he trabajado",
    },
  ],
} as const;

/** Carencias de verdad frente a lo que pide un primer puesto, no virtudes disfrazadas. */
export const GAPS = [
  {
    title: "Equipo de producto",
    tengo: "Las prácticas en Indra, con el flujo de revisión del equipo.",
    falta: "Un equipo grande, con prioridades que marcan otros. Es lo que busco ahora.",
  },
  {
    title: "Contenedores a escala",
    tengo: "Docker y varios PaaS para desplegar lo mío.",
    falta: "Operarlos a escala, con métricas, trazas y alertas en serio.",
  },
  {
    title: "NoSQL y brokers",
    tengo: "Cloudflare KV en esta web y una cola sobre PostgreSQL en Monitor de precios.",
    falta: "Un broker como RabbitMQ o Kafka en producción.",
  },
] as const;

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
