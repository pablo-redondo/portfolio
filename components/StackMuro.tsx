import { Muro } from "@/components/Muro";
import { marca } from "@/content/marcas";
import { projects } from "@/content/projects";
import { aboutStack } from "@/content/stack";
import { buildStackUsage } from "@/content/stack-usage";

const uso = buildStackUsage(
  aboutStack.map((t) => t.name),
  projects,
);

// De lo que más uso a lo que menos: las letras van de anchas a estrechas y se entiende sin leyenda.
const TECNOLOGIAS = aboutStack
  .map((t) => ({
    name: t.name,
    // En el muro sobra la aclaración entre paréntesis; el panel sí la da.
    corto: t.name.replace(/ \(.*\)/, ""),
    why: t.why,
    en: uso.get(t.name) ?? [],
  }))
  .sort((a, b) => b.en.length - a.en.length);

const PROYECTOS = projects.map((p) => ({
  slug: p.slug,
  title: p.title,
  frase: p.frase,
  color: p.cable.color,
  ink: p.cable.ink,
  logo: marca(p.slug),
}));

/** Al navegador van solo los campos que pinta el muro, no los proyectos enteros. */
export function StackMuro() {
  return <Muro tecnologias={TECNOLOGIAS} proyectos={PROYECTOS} />;
}
