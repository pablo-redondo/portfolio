import { projects } from "@/content/projects";

/** Un cable por proyecto, tendidos de lado a lado. */
export function Stripes() {
  return (
    <div className="stripes" aria-hidden>
      {projects.map((p) => (
        <i key={p.slug} style={{ "--c": p.cable.color } as React.CSSProperties} />
      ))}
    </div>
  );
}
