/**
 * El logotipo de la web, sin su cuadrado: hereda la tinta de donde se ponga. Es el mismo
 * dibujo que `app/icon.svg` y `content/marcas.ts`; aquí va en trazos sueltos y en orden,
 * del primer commit a la flecha, para que la cabecera pueda irlo dibujando.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg className={`logo ${className}`} viewBox="4 9.5 57 47" aria-hidden>
      <circle cx="11.5" cy="48.7" r="4.6" />
      <path pathLength={1} d="M11.5 43V13.5H18A8.8 8.8 0 0 1 18 31H11.5" />
      <path pathLength={1} d="M36 55.6V13.5H45A8.8 8.8 0 0 1 45 31" />
      <path pathLength={1} d="M46 31Q53.5 33 53.5 43" />
      <circle cx="53.5" cy="48.7" r="4.6" />
      <polygon points="48,22.8 48,39.2 38.5,31" />
    </svg>
  );
}
