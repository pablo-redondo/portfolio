import { OG_SIZE, ogImage } from "@/components/og";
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
    background: "#17191a",
    ink: project?.cable.color === "#6a3df5" ? "#ffffff" : (project?.cable.color ?? "#ffffff"),
  });
}
