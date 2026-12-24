/**
 * Los escudos de Carrera de Voleibol, con las mismas cuentas que su
 * js/graficos.js: si se toca aquí, el club deja de llevar el que lleva allí.
 */

/** Hash FNV-1a. */
function hash(cadena: string): number {
  let h = 2166136261;
  for (let i = 0; i < cadena.length; i++) {
    h ^= cadena.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export const PALETAS = [
  { base: "#b5101c", acento: "#ffd447" },
  { base: "#003049", acento: "#f77f00" },
  { base: "#005a6d", acento: "#a6e0cb" },
  { base: "#0a626a", acento: "#efdda9" },
  { base: "#264653", acento: "#6fd6c4" },
  { base: "#1d3557", acento: "#a8dadc" },
  { base: "#6a040f", acento: "#ffba08" },
  { base: "#3d348b", acento: "#f7b801" },
  { base: "#14213d", acento: "#fca311" },
  { base: "#2b2d42", acento: "#ff8098" },
  { base: "#1b5e3f", acento: "#b7e4c7" },
  { base: "#6b4423", acento: "#e6ccb2" },
  { base: "#41415e", acento: "#ffb59e" },
  { base: "#7d0633", acento: "#ff8fab" },
  { base: "#023e8a", acento: "#48cae4" },
  { base: "#3a2618", acento: "#ffd166" },
  { base: "#38040e", acento: "#d8a48f" },
  { base: "#10451d", acento: "#98d8a0" },
];

/** Los seis dibujos, con su nombre en heráldica. */
export const DIBUJOS = [
  {
    nombre: "Palos",
    d: "M16 0h13v112H16zM44 0h13v112H44zM72 0h13v112H72z",
    opacidad: 0.85,
  },
  { nombre: "Partido", d: "M0 0H100V112Z", opacidad: 0.8 },
  { nombre: "Banda", d: "M-12 66 L60 -12 L96 -12 L-12 100Z", opacidad: 0.85 },
  { nombre: "Cheurón", d: "M0 26 L50 62 L100 26 V54 L50 90 L0 54Z", opacidad: 0.82 },
  {
    nombre: "Fajas",
    d: "M0 4h100v17H0zM0 38h100v17H0zM0 72h100v17H0z",
    opacidad: 0.82,
  },
  { nombre: "Cuartelado", d: "M0 0H50V56H0Z M50 56H100V112H50Z", opacidad: 0.82 },
];

export const SILUETA = "M50 3 L95 17 V56 C95 83 75 99 50 108 C25 99 5 83 5 56 V17Z";

// Casi todos los clubes empiezan por «CV» o «Club Voleibol»: en unas iniciales no dicen nada.
const RUIDO = new Set([
  "cv", "vc", "cd", "sd", "ud", "ad", "ca", "as", "cs", "gs", "vk", "ok", "zaksa",
  "club", "voleibol", "volei", "vôlei", "volley", "volleyball", "pallavolo", "siatkarska",
  "de", "del", "la", "el", "los", "las", "di", "du", "da", "do", "y", "e",
]);

function iniciales(nombre: string): string {
  const palabras = nombre
    .split(/[\s.\-·/]+/)
    .map((p) => p.replace(/[^\p{L}\p{N}]/gu, ""))
    .filter(Boolean);
  const utiles = palabras.filter((p) => !RUIDO.has(p.toLowerCase()));
  const base = utiles.length ? utiles : palabras;
  if (!base.length) return "VC";
  if (base.length === 1) return base[0].slice(0, 3).toUpperCase();
  return base.slice(0, 3).map((p) => p[0]).join("").toUpperCase();
}

export function escudo(nombre: string) {
  const numero = hash(nombre || "club");
  const paleta = numero % PALETAS.length;
  return {
    numero,
    paleta,
    ...PALETAS[paleta],
    dibujo: DIBUJOS[(numero >>> 9) % DIBUJOS.length],
    iniciales: iniciales(nombre || "Club"),
  };
}
