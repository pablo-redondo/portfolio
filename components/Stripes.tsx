import { projects } from "@/content/projects";

/** Los siete cables, tendidos de lado a lado. */
export function Stripes() {
  return (
    <div className="stripes" aria-hidden>
      {projects.map((p) => (
        <i key={p.slug} style={{ "--c": p.cable.color } as React.CSSProperties} />
      ))}
    </div>
  );
}
