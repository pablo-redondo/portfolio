import { OG_SIZE, ogImage } from "@/components/og";
import { HOME_HERO } from "@/content/home";
import { marca } from "@/content/marcas";

export const alt = "Pablo Redondo — Desarrollador full-stack";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    // El mismo titular que la portada: que lo que se comparte no pueda
    // desalinearse de lo que se ve al entrar.
    title: HOME_HERO.headline,
    text: "Pablo Redondo, desarrollador full-stack",
    background: "#dadeda",
    ink: "#141617",
    logo: marca("pablo-redondo-dev"),
  });
}
