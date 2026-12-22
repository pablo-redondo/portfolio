import { ImageResponse } from "next/og";
import { ARCHIVO_OG } from "@/assets/archivo-og";
import { projects } from "@/content/projects";

export const OG_SIZE = { width: 1200, height: 630 };

const FUENTE = Uint8Array.from(atob(ARCHIVO_OG), (c) => c.charCodeAt(0)).buffer;

/**
 * Lienzo común de las imágenes para compartir: fondo plano, titular
 * ensanchado y los siete cables al pie.
 *
 * La fuente no puede salir de `next/font`: `ImageResponse` necesita el TTF
 * en crudo y no entiende fuentes variables (ver assets/archivo-og.ts).
 */
export function ogImage({
  title,
  text,
  background,
  ink,
}: {
  title: string;
  text: string;
  background: string;
  ink: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background,
          color: ink,
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 72px 0" }}>
          <div
            style={{
              display: "flex",
              fontSize: title.length > 24 ? 84 : 116,
              lineHeight: 1,
              letterSpacing: "-0.045em",
              maxWidth: 1040,
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", fontSize: 30, lineHeight: 1.3, marginTop: 32, maxWidth: 940 }}>
            {text}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {projects.map((p) => (
            <div
              key={p.slug}
              style={{ display: "flex", height: 14, marginTop: 6, background: p.cable.color }}
            />
          ))}
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [{ name: "Archivo", data: FUENTE, weight: 800, style: "normal" }],
    },
  );
}
