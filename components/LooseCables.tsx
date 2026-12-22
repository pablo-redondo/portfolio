import { projects } from "@/content/projects";

/** Los cables de los proyectos, sueltos y con la clavija al aire: falta enchufarlos. */
export function LooseCables() {
  return (
    <div className="loose" aria-hidden>
      {projects.map((p, i) => (
        <i key={p.slug} style={{ "--c": p.cable.color, "--i": i } as React.CSSProperties}>
          <svg viewBox="-15 -27 30 58">
            <rect x="-13" y="-26" width="26" height="30" rx="2" fill="#e9ece8" />
            <path
              d="M-9 -25V-14M-5.4 -25V-14M-1.8 -25V-14M1.8 -25V-14M5.4 -25V-14M9 -25V-14"
              stroke="#c79a2a"
              strokeWidth="1.7"
            />
            <path
              d="M-8 30h16l6 -28v-5h-28v5z"
              fill={p.cable.color}
              stroke={`color-mix(in oklab, ${p.cable.color}, black 26%)`}
              strokeWidth="1.5"
            />
          </svg>
        </i>
      ))}
    </div>
  );
}
