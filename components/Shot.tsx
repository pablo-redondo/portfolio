import type { ProjectImage } from "@/content/types";

/**
 * Captura de un proyecto. `<img>` y no `next/image`: las dos medidas ya
 * están generadas y pesan menos de 90 kB, así que pasar por el optimizador
 * solo añadiría una transformación por visita en el Worker.
 */
export function Shot({
  image,
  sizes,
  priority = false,
  decorative = false,
}: {
  image: ProjectImage;
  sizes: string;
  priority?: boolean;
  /** Dentro de un enlace que ya nombra el proyecto, el alt sobra. */
  decorative?: boolean;
}) {
  const [small, large] = image.widths;
  const url = (ancho: number) => `${image.base}-${ancho}.webp?v=${process.env.VERSION_CAPTURAS}`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="shot"
      src={url(small)}
      srcSet={`${url(small)} ${small}w, ${url(large)} ${large}w`}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={decorative ? "" : image.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

/** Capturas de móvil: van en fila, no a lo ancho. */
export function esMovil(image: ProjectImage): boolean {
  return image.height > image.width;
}
