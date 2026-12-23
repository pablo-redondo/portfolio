import Link from "next/link";
import { Plug } from "@/components/Plug";

type Props = {
  /** Sin `href` es solo la tira: va dentro de algo que ya es un enlace entero. */
  href?: string;
  children: React.ReactNode;
  detalle?: React.ReactNode;
  /** El del proyecto al que lleva. Lo que no es de un proyecto va en gris. */
  color?: string;
  fuera?: boolean;
};

/**
 * La forma de pasar de un sitio a otro en toda la web: una toma con su cable a
 * medio meter, pegada a la pieza de la que sale. Al señalarla, se enchufa.
 */
export function Toma({ href, children, detalle, color, fuera }: Props) {
  const style = (color ? { "--cable": color } : undefined) as React.CSSProperties | undefined;

  const dentro = (
    <>
      <span className="port-led" aria-hidden />
      <span className="toma-letra">
        <span className="toma-texto">{children}</span>
        {detalle && <span className="toma-detalle">{detalle}</span>}
      </span>
      <span className="toma-boca" aria-hidden>
        <i className="port-hole" />
        <span className="toma-cable">
          <Plug color="var(--cable, #8b938e)" />
        </span>
      </span>
    </>
  );

  if (!href) {
    return (
      <span className="toma" style={style}>
        {dentro}
      </span>
    );
  }
  if (fuera) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="toma" style={style}>
        {dentro}
      </a>
    );
  }
  return (
    <Link href={href} className="toma" style={style}>
      {dentro}
    </Link>
  );
}
