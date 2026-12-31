export type Job = {
  role: string;
  company: string;
  dates: string;
  detail: string;
};

/** Tal como constan en el CV, del más reciente al más antiguo. El primero es el actual. */
export const EXPERIENCE: Job[] = [
  {
    role: "Técnico de redes y soporte",
    company: "EDNON",
    dates: "De ago. 2022 a sept. 2023, y desde mar. 2024",
    detail:
      "Soporte y monitorización de una red corporativa 24×7: datos, voz, WiFi y seguridad. Resuelvo incidencias de primer nivel y llevo tickets, informes y copias de seguridad.",
  },
  {
    role: "Desarrollador web, en prácticas",
    company: "Indra",
    dates: "Oct. a dic. 2023",
    detail:
      "Endpoints REST sobre una arquitectura de microservicios, mantenimiento de la interfaz en React y refactorización de servicios, dentro del flujo de revisión del equipo.",
  },
  {
    role: "Técnico de sistemas, a jornada parcial",
    company: "Doezos Consultoría IT",
    dates: "Feb. 2019 a sept. 2020",
    detail:
      "Webs de clientes en PrestaShop y WordPress. También llevaba el hosting, los dominios y los servidores.",
  },
  {
    role: "Técnico de redes y sistemas, en prácticas",
    company: "Tecnologías Plexus",
    dates: "Abr. a dic. 2018",
    detail: "Redes con equipos MikroTik (RouterOS y WinBox) y sistemas Linux y Windows.",
  },
];
