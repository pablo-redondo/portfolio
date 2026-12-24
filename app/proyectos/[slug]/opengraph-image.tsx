import { OG_SIZE, ogImage } from "@/components/og";
import { marca } from "@/content/marcas";
import { projects } from "@/content/projects";

export const alt = "Caso de estudio de un proyecto de Pablo Redondo";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return ogImage({
    title: project?.title ?? "Pablo Redondo",
    text: project?.tagline ?? "",
    logo: project && marca(project.slug),
    background: "#17191a",
    // Los cables que piden tinta blanca son oscuros: sobre el chasis no se leen.
    ink: project && project.cable.ink !== "#ffffff" ? project.cable.color : "#ffffff",
  });
}
