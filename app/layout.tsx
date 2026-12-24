import type { Metadata } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { Header, type HeaderProject } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ImageRetry } from "@/components/ImageRetry";
import { Pagina } from "@/components/Pagina";
import { projects } from "@/content/projects";
import { SITE } from "@/content/site";
import "./globals.css";

// Variable y con el eje de anchura: es lo que deja que titulares
// ensanchados y etiquetas estrechas salgan del mismo archivo.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

// Solo para bloques de código, que nunca están en la primera pantalla.
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

// Lo justo para la cabecera, que es de cliente.
const PROYECTOS: HeaderProject[] = projects.map((p) => ({
  slug: p.slug,
  color: p.cable.color,
  ink: p.cable.ink,
}));

const SHARE_TITLE = "Pablo Redondo — Desarrollador full-stack";
const DEFAULT_DESCRIPTION =
  "Portfolio de Pablo Redondo, desarrollador full-stack. Cada proyecto con su caso de estudio: React, Next.js, Node.js y TypeScript, con pruebas automatizadas y despliegue real.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  // La de pruebas sirve lo mismo que producción: así Google sabe cuál es la buena.
  alternates: { canonical: "./" },
  title: {
    // En la pestaña, solo el nombre: el oficio se cortaba. Al compartir sí va entero.
    default: "Pablo Redondo",
    template: "%s · Pablo Redondo",
  },
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Pablo Redondo",
    title: SHARE_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${archivo.variable} ${jetbrainsMono.variable} antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="relative flex min-h-svh flex-col">
        <a href="#contenido" className="skip">
          Saltar al contenido
        </a>
        <Header projects={PROYECTOS} />
        <Pagina>{children}</Pagina>
        <Footer />
        <ImageRetry />
      </body>
    </html>
  );
}
