import { Teclado } from "@/components/Teclado";
import { marca } from "@/content/marcas";
import { projects } from "@/content/projects";
import { aboutStack } from "@/content/stack";
import { buildStackUsage } from "@/content/stack-usage";

const uso = buildStackUsage(
  aboutStack.map((t) => t.name),
  projects,
);

/**
 * Dónde va cada tecla. En escritorio cada una ocupa tantas columnas como proyectos la usan, y las
 * cuatro filas suman 14: si cambia un número, hay que recolocarlas para que no quede un hueco.
 * El segundo dato es su puesto en el móvil, donde las filas son de 12 y las pequeñas miden 3.
 */
const TECLAS: [nombre: string, movil: number][] = [
  ["Zustand", 3],
  ["NestJS", 5],
  ["Node.js + Express", 7],
  ["Python + FastAPI", 13],
  ["Prisma", 14],
  ["Tailwind CSS", 11],
  ["TypeScript", 6],
  ["Next.js (App Router)", 9],
  ["React", 4],
  ["pnpm", 10],
  ["Vitest, Jest y Playwright", 8],
  ["GitHub Actions", 2],
  ["PostgreSQL", 12],
  ["Docker", 15],
  ["Cloudflare Workers", 1],
  ["Fly.io / Render", 16],
];

const ancho = (n: number) => (n >= 8 ? 12 : n >= 5 ? 9 : n >= 4 ? 6 : 3);

const TECNOLOGIAS = TECLAS.map(([nombre, movil]) => {
  const t = aboutStack.find((x) => x.name === nombre)!;
  const en = uso.get(nombre) ?? [];
  // En la tecla sobra la aclaración entre paréntesis; la pantalla sí la da.
  return { name: t.name, corto: t.name.replace(/ \(.*\)/, ""), why: t.why, en, movil, ancho: ancho(en.length) };
});

const PROYECTOS = projects.map((p) => ({
  slug: p.slug,
  title: p.title,
  frase: p.frase,
  color: p.cable.color,
  ink: p.cable.ink,
  logo: marca(p.slug),
}));

/** Al navegador van solo los campos que pinta el teclado, no los proyectos enteros. */
export function StackTeclado() {
  return <Teclado tecnologias={TECNOLOGIAS} proyectos={PROYECTOS} />;
}
