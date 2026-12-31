/** Medio ancho, medio fondo y alto de un cubo de lado 1 en la misma isométrica que `<Capas>`. */
const X = 0.7071;
const Y = 0.3536;
const Z = 0.866;

/** Un cubo de lado `l` y alto `h`, con el centro de su base en 0,0. */
function Cubo({ id, l, h }: { id: string; l: number; h: number }) {
  const [x, y, z] = [X * l, Y * l, Z * h];
  const n = (v: number) => +v.toFixed(3);
  return (
    <g id={id}>
      <path className="cubo-tapa" d={`M0 ${n(-y - z)}L${n(x)} ${n(-z)}L0 ${n(y - z)}L${n(-x)} ${n(-z)}Z`} />
      <path className="cubo-izq" d={`M${n(-x)} ${n(-z)}L0 ${n(y - z)}V${n(y)}L${n(-x)} 0Z`} />
      <path className="cubo-der" d={`M${n(x)} ${n(-z)}L0 ${n(y - z)}V${n(y)}L${n(x)} 0Z`} />
    </g>
  );
}

/**
 * La cifra de un proyecto, dibujada: un cubo por cada cosa que se cuenta. Los que no cuentan se
 * quedan en el suelo.
 */
export function Cubos({ total, llenos = total, columnas }: { total: number; llenos?: number; columnas: number }) {
  const filas = Math.ceil(total / columnas);
  // Por diagonales, de atrás adelante: así cada cubo tapa al de detrás, y entran de una en una.
  const diagonales: { x: number; y: number; lleno: boolean }[][] = [];
  for (let i = 0; i < total; i++) {
    const c = i % columnas;
    const f = Math.floor(i / columnas);
    (diagonales[c + f] ??= []).push({
      x: +((c - f) * X).toFixed(3),
      y: +((c + f) * Y).toFixed(3),
      lleno: i >= total - llenos,
    });
  }
  const [izq, arriba] = [-filas * X, -Y - 0.75];
  const ancho = (columnas + filas) * X;
  const alto = (columnas + filas) * Y + 0.8;

  return (
    <svg
      className="cubos"
      viewBox={`${izq.toFixed(2)} ${arriba.toFixed(2)} ${ancho.toFixed(2)} ${alto.toFixed(2)}`}
      aria-hidden
    >
      <defs>
        <Cubo id="cubo" l={0.8} h={0.8} />
        <Cubo id="hueco" l={0.8} h={0.1} />
      </defs>
      {diagonales.map((d, i) => (
        <g key={i} className="cubos-tanda" style={{ "--i": i / diagonales.length } as React.CSSProperties}>
          {d.map((q) => (
            <use key={`${q.x} ${q.y}`} href={q.lleno ? "#cubo" : "#hueco"} x={q.x} y={q.y} data-hueco={!q.lleno || undefined} />
          ))}
        </g>
      ))}
    </svg>
  );
}
