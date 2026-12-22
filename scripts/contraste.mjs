/**
 * Comprueba el contraste WCAG 2 de las parejas de texto y fondo del sitio:
 * la tinta de cada cable y los grises de globals.css. Sale con error si
 * alguna baja de 4,5, que es el mínimo AA para texto normal.
 *
 * Los colores se leen de donde se usan, no se copian aquí: una lista aparte
 * se quedaría vieja al primer cambio de paleta.
 */
import { readFileSync, readdirSync } from "node:fs";

const MINIMO = 4.5;

const luz = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contraste = (a, b) => {
  const [alto, bajo] = [luz(a), luz(b)].sort((x, y) => y - x);
  return (alto + 0.05) / (bajo + 0.05);
};

const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
const token = (nombre) => {
  const m = css.match(new RegExp(`--${nombre}:\\s*(#[0-9a-f]{6})`, "i"));
  if (!m) throw new Error(`No encuentro --${nombre} en globals.css`);
  return m[1];
};

const parejas = [
  ["ink", "rack"],
  ["ink-2", "rack"],
  ["ink", "paper"],
  ["paper", "ink"],
  ["on-chassis", "chassis"],
  ["on-chassis-2", "chassis"],
].map(([texto, fondo]) => [`${texto} sobre ${fondo}`, token(texto), token(fondo)]);

const carpeta = new URL("../content/projects/", import.meta.url);
for (const archivo of readdirSync(carpeta).filter((f) => f !== "index.ts")) {
  const m = readFileSync(new URL(archivo, carpeta), "utf8").match(
    /cable: \{ color: "(#[0-9a-f]{6})", ink: "(#[0-9a-f]{6})" \}/i,
  );
  if (!m) throw new Error(`${archivo} no declara su cable`);
  parejas.push([`cable de ${archivo.replace(".ts", "")}`, m[2], m[1]]);
}

let fallos = 0;
for (const [nombre, texto, fondo] of parejas) {
  const c = contraste(texto, fondo);
  if (c < MINIMO) fallos++;
  console.log(`${c < MINIMO ? "MAL" : "ok "}  ${c.toFixed(2).padStart(5)}  ${nombre}`);
}
process.exit(fallos ? 1 : 0);
