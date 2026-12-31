export type Job = {
  role: string;
  company: string;
  dates: string;
  detail: string;
  /** Lo que va escrito encima de su peldaño. */
  pisa: string;
  /** Solo el que falta. */
  enlace?: { href: string; texto: string };
};

/** Tal como constan en el CV, del primero al actual. El último es el que busco. */
export const EXPERIENCE: Job[] = [
  {
    role: "Técnico de redes y sistemas, en prácticas",
    company: "Tecnologías Plexus",
    dates: "Abr. a dic. 2018",
    detail: "Redes con equipos MikroTik (RouterOS y WinBox) y sistemas Linux y Windows.",
    pisa: "2018",
  },
  {
    role: "Técnico de sistemas, a jornada parcial",
    company: "Doezos Consultoría IT",
    dates: "Feb. 2019 a sept. 2020",
    detail:
      "Webs de clientes en PrestaShop y WordPress. También llevaba el hosting, los dominios y los servidores.",
    pisa: "2019",
  },
  {
    role: "Desarrollador web, en prácticas",
    company: "Indra",
    dates: "Oct. a dic. 2023",
    detail:
      "Endpoints REST sobre una arquitectura de microservicios, mantenimiento de la interfaz en React y refactorización de servicios, dentro del flujo de revisión del equipo.",
    pisa: "2023",
  },
  {
    role: "Técnico de redes y soporte",
    company: "EDNON",
    dates: "De ago. 2022 a sept. 2023, y desde mar. 2024",
    detail:
      "Soporte y monitorización de una red corporativa 24×7: datos, voz, WiFi y seguridad. Resuelvo incidencias de primer nivel y llevo tickets, informes y copias de seguridad.",
    pisa: "Hoy",
  },
  {
    role: "Desarrollo web",
    company: "Tu equipo",
    dates: "En Galicia o en remoto",
    detail: "Es el peldaño que me falta: un equipo de desarrollo. Si crees que encajo, llámame o escríbeme.",
    pisa: "Siguiente",
    enlace: { href: "/contacto", texto: "Hablemos" },
  },
];
