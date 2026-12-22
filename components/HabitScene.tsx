import type { HabitSceneId } from "@/content/about";

/**
 * Lo que cuenta cada costumbre, en pequeño y en bucle. Sin animación se ve el
 * último fotograma: los keyframes solo dicen cómo se llega hasta él.
 */
export function HabitScene({ id }: { id: HabitSceneId }) {
  return (
    <div className="scene" data-scene={id} aria-hidden>
      {id === "causa" && <Causa />}
      {id === "fases" && <Fases />}
      {id === "leer" && <Leer />}
    </div>
  );
}

function Causa() {
  return (
    <>
      <span className="causa-via">
        <i />
      </span>
      {["DNS", "Conexión", "Certificado"].map((t) => (
        <span key={t} className="causa-toma">
          <span className="port-led" />
          {t}
        </span>
      ))}
      <b>Caducado</b>
    </>
  );
}

const ARCHIVOS = ["jsx", "js", "jsx", "jsx", "js", "js", "jsx", "js", "jsx", "js", "jsx", "js"];

function Fases() {
  return (
    <>
      <span className="fases-red">
        {ARCHIVOS.map((ext, i) => (
          <span key={i} style={{ "--n": i } as React.CSSProperties}>
            .{ext}
            <i>.{ext.replace("js", "ts")}</i>
          </span>
        ))}
      </span>
      <b>
        <span className="port-led" data-led="up" />
        Se puede jugar
      </b>
    </>
  );
}

// Sangría y largo de cada línea, en tantos por ciento.
const LINEAS = [
  [0, 58],
  [8, 44],
  [8, 66],
  [16, 38],
  [16, 52],
  [8, 30],
  [8, 48],
  [0, 12],
] as const;

function Leer() {
  return (
    <>
      <span className="leer-foco" />
      {LINEAS.map(([x, w], i) => (
        <span
          key={i}
          className="leer-linea"
          data-cambia={i === 4 || undefined}
          style={{ marginLeft: `${x}%`, width: `${w}%` }}
        />
      ))}
    </>
  );
}
