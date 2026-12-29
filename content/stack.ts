import type { TechChoice } from "@/content/types";

/**
 * Stack general para /sobre-mi, curado a partir del criterio ya escrito en
 * content/projects/*.ts (mismo "por qué", generalizado fuera de un proyecto
 * concreto) — no una justificación nueva por tecnología.
 */
export const aboutStack: TechChoice[] = [
  {
    name: "React",
    category: "frontend",
    why: "Lo uso en interfaces con pantallas que se montan y desmontan mucho.",
  },
  {
    name: "Next.js (App Router)",
    category: "frontend",
    why: "Con server components las claves de API se quedan en el servidor, y al navegador solo llega el JavaScript que hace falta.",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    why: "Coloco y ajusto sin salir del componente. Lo que se repite, como un botón o una tarjeta, lo defino una sola vez en CSS.",
  },
  {
    name: "Zustand",
    category: "frontend",
    why: "Un store dividido por dominios, con mucho menos código que Redux, para el estado que de verdad es global.",
  },
  {
    name: "Node.js + Express",
    category: "backend",
    why: "Para una API REST cuando la web ya es un proyecto aparte. No necesito más.",
  },
  {
    name: "NestJS",
    category: "backend",
    why: "Sus módulos y servicios ordenan bien un backend con piezas intercambiables, como un tipo de check por clase, y trae scheduler.",
  },
  {
    name: "Python + FastAPI",
    category: "backend",
    why: "Cuando lo importante es analizar datos y no la interfaz. Los mismos tipos validan lo que entra y documentan la API.",
  },
  {
    name: "PostgreSQL",
    category: "backend",
    why: "Mis datos suelen estar relacionados. Las claves foráneas, las restricciones UNIQUE y los índices compuestos evitan muchos errores antes de llegar al código.",
  },
  {
    name: "Prisma",
    category: "backend",
    why: "Migraciones versionadas y un modelo tipado, sin escribir SQL a mano en cada cambio de esquema.",
  },
  {
    name: "Docker",
    category: "infra",
    why: "Build en varias etapas: la imagen final lleva solo el compilado y las dependencias de producción, y pesa menos.",
  },
  {
    name: "Fly.io / Render",
    category: "infra",
    why: "Sirven para tener un backend en marcha por poco dinero. A cambio se duermen, y hay que contar con ello.",
  },
  {
    name: "Cloudflare Workers",
    category: "infra",
    why: "Publica cada push a la rama principal, no hay arranque en frío que se note y no mantengo ningún servidor.",
  },
  {
    name: "TypeScript",
    category: "tooling",
    why: "En cliente y en servidor. Con strict desde el principio si el proyecto es nuevo, y poco a poco si vengo de JavaScript.",
  },
  {
    name: "Vitest, Jest y Playwright",
    category: "tooling",
    why: "Vitest o Jest para la lógica, sin abrir un navegador. Playwright cuando quiero probar el recorrido entero.",
  },
  {
    name: "pnpm",
    category: "tooling",
    why: "Instala rápido y, con workspaces, la API y la web comparten tipos dentro del mismo repositorio.",
  },
  {
    name: "GitHub Actions",
    category: "tooling",
    why: "Pasa lint, tipos y tests en cada push. Para proyectos personales es gratis.",
  },
];
