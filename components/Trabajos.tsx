import { EXPERIENCE } from "@/content/experience";

/**
 * Donde trabajo ahora, a todo lo ancho; lo de antes, en tres columnas debajo. Fueron equipos de un
 * armario y luego barras a escala: había que descifrar el dibujo para leer cuatro nombres.
 */
export function Trabajos() {
  const [ahora, ...antes] = EXPERIENCE;

  return (
    <>
      <div className="ahora">
        <h3>
          <span>{ahora.company}</span>
        </h3>
        <p className="ahora-que sigue">
          <b className="d3">{ahora.role}</b>
          {ahora.dates}
        </p>
        <p className="ahora-detalle lead sigue">{ahora.detail}</p>
      </div>
      <ul className="antes">
        {antes.map((j) => (
          <li key={j.company} className="sigue">
            <h3 className="d3">{j.company}</h3>
            <p>
              <b>{j.role}</b>
              {j.dates}
            </p>
            <p>{j.detail}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
