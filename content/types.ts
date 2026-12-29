export type ProjectStatus = "live" | "in-progress" | "archived";

export const PROJECT_TAGS = ["Full-stack", "Educación", "Redes/Infra", "Herramientas", "Juegos"] as const;

export type TechCategory = "frontend" | "backend" | "infra" | "tooling";

export interface TechChoice {
  name: string;
  category: TechCategory;
  /** Por qué se eligió esta tecnología en este proyecto, no una descripción genérica. */
  why: string;
}

export interface TimelinePhase {
  order: number;
  label: string;
  summary: string;
  detail: string;
  commitRange?: string;
}

export interface CaseStudyCodeChange {
  file?: string;
  before: string;
  after: string;
}

export interface CaseStudyDecision {
  title: string;
  /** La decisión en dos tomas: lo que había o tocaba hacer, y lo que se hizo. */
  swap: { from: string; to: string };
  detail: string;
  /** Solo cuando la propia `detail` ya describe un cambio a nivel de código. */
  code?: CaseStudyCodeChange;
}

/**
 * Qué se salvó y qué se tiró al retomar un proyecto abandonado a medias.
 * No es contenido nuevo: reformatea en lista lo que `problem` ya cuenta en
 * prosa, para poder mostrarlo como el propio audit que fue.
 */
export interface CaseStudyAudit {
  keep: string[];
  cut: string[];
}

export interface CaseStudy {
  problem: string;
  /** Presente solo si el proyecto se retomó de un estado previo real. */
  audit?: CaseStudyAudit;
  decisions: CaseStudyDecision[];
  challenge: string;
  /** Fragmento real que ilustra la solución que describe `challenge`. */
  challengeCode?: { file: string; code: string };
  result: string;
  /** Una cifra suelta que `result` ya menciona en prosa (p. ej. «15 retos»). */
  stat?: { label: string; value: string };
}

/**
 * Captura real del proyecto. Cada una existe en dos anchos
 * (`<base>-<ancho>.webp`) y se sirve con `srcset` a mano: así no pasa por
 * el optimizador de imágenes en cada visita.
 */
export interface ProjectImage {
  base: string;
  alt: string;
  widths: [number, number];
  /** Tamaño de la versión grande, para reservar el hueco. */
  width: number;
  height: number;
}

/** Un equipo del recorrido: qué es, dónde corre y qué hace cuando le llega el turno. */
export interface FlowStep {
  name: string;
  where: string;
  detail: string;
}

/** El cable del proyecto: tiñe su puerto, su ficha y su página. */
export interface ProjectCable {
  color: string;
  /** Tinta que se lee encima de `color` (contraste AA comprobado). */
  ink: string;
}

/**
 * Un antes/después medido del proyecto, para destacarlo como dato suelto
 * fuera del cuerpo del caso de estudio. No es contenido nuevo: los dos
 * números salen del propio `caseStudy` y solo se sacan aquí para poder
 * pintarlos como dato y no como párrafo.
 */
export interface ProjectMetric {
  label: string;
  before: { value: string; note: string };
  after: { value: string; note: string };
  note: string;
}

export interface ProjectRepo {
  label: string;
  url: string;
}

export interface DemoNote {
  title: string;
  text: string;
  /** La cuenta de prueba, si hace falta una. */
  cuenta?: { usuario: string; clave: string };
}

export interface Project {
  slug: string;
  title: string;
  /** Nombre corto: el que cabe en la etiqueta de un puerto. */
  label: string;
  cable: ProjectCable;
  tagline: string;
  status: ProjectStatus;
  /** Solo true para el proyecto insignia (codequest-rpg). */
  featured: boolean;
  tags: string[];
  stack: TechChoice[];
  repos: ProjectRepo[];
  demoUrl?: string;
  /** Su hosting apaga la web entera sin visitas: si no contesta a tiempo, está arrancando, no caída. */
  seDuerme?: boolean;
  /**
   * Lo que conviene saber antes de abrir la demo: que la API se duerme, con qué
   * cuenta se entra. Va en su sección y no en la portada, que era un párrafo de letra pequeña.
   */
  probar?: DemoNote[];
  images: ProjectImage[];
  /**
   * Imagen de la ficha de /proyectos y de las miniaturas de /sobre-mi: su
   * logotipo a sangre (el de content/marcas.ts). A ese tamaño una captura es ruido.
   */
  ficha: ProjectImage;
  /** Qué es, en una línea corta. Lo demás ya lo cuenta su página. */
  frase: string;
  /** Qué pasa por dentro, en orden: tres o cuatro pasos comprobables en el código. */
  flow: { title: string; steps: FlowStep[] };
  caseStudy: CaseStudy;
  /** Solo presente en codequest-rpg. */
  timeline?: TimelinePhase[];
  /** Antes/después medido, si el proyecto tiene uno que destacar. */
  metric?: ProjectMetric;
}
