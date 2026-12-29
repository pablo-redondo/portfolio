import type { Project } from "@/content/types";

/**
 * Palabra o palabras que identifican cada tecnología de content/stack.ts
 * dentro del nombre, tal como aparece escrito en el stack de un proyecto
 * real. Explícito y no adivinado por parecido de cadenas: dos o más
 * alternativas cuando el nombre general junta más de una cosa (p. ej.
 * "Fly.io / Render" cuenta si el proyecto usa cualquiera de las dos).
 */
const MATCHERS: Record<string, string[]> = {
  // Next.js trae React y Nest se escribe en TypeScript: hay proyectos que
  // solo nombran lo primero, y sin esto NetPulse salía sin ninguno de los dos.
  React: ["react", "next.js"],
  "Next.js (App Router)": ["next.js"],
  "Tailwind CSS": ["tailwind"],
  Zustand: ["zustand"],
  "Node.js + Express": ["express"],
  NestJS: ["nestjs"],
  "Python + FastAPI": ["fastapi"],
  PostgreSQL: ["postgresql", "postgres"],
  Prisma: ["prisma"],
  Docker: ["docker"],
  "Fly.io / Render": ["fly.io", "render"],
  "Cloudflare Workers": ["cloudflare"],
  TypeScript: ["typescript", "nestjs"],
  "Vitest, Jest y Playwright": ["vitest", "jest", "playwright"],
  pnpm: ["pnpm"],
  "GitHub Actions": ["github actions"],
};

/** Lo que un proyecto usa pero no cuenta en su página, porque allí no aporta nada. */
const ADEMAS: Record<string, string[]> = {
  pnpm: ["codequest-rpg", "mi-plan", "la-sala"],
};

/** Qué proyectos reales (por slug) usan cada tecnología del stack general. */
export function buildStackUsage(
  stackNames: string[],
  projects: Project[],
): Map<string, string[]> {
  return new Map(
    stackNames.map((name) => {
      const keywords = MATCHERS[name] ?? [name.toLowerCase()];
      const slugs = projects
        .filter(
          (p) =>
            ADEMAS[name]?.includes(p.slug) ||
            p.stack.some((t) => keywords.some((kw) => t.name.toLowerCase().includes(kw))),
        )
        .map((p) => p.slug);
      return [name, slugs];
    }),
  );
}
