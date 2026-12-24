/** Clavija RJ45 mirando hacia arriba. El cable sale por debajo, del color que toque. */
export function Plug({ color }: { color: string }) {
  return (
    <svg className="rj45" viewBox="-15 -27 30 58" aria-hidden>
      <rect x="-13" y="-26" width="26" height="30" rx="2" fill="#e9ece8" />
      <path
        d="M-9 -25V-14M-5.4 -25V-14M-1.8 -25V-14M1.8 -25V-14M5.4 -25V-14M9 -25V-14"
        stroke="#c79a2a"
        strokeWidth="1.7"
      />
      <path
        d="M-8 30h16l6 -28v-5h-28v5z"
        fill={color}
        stroke={`color-mix(in oklab, ${color}, black 26%)`}
        strokeWidth="1.5"
      />
    </svg>
  );
}
