export type Job = {
  role: string;
  company: string;
  dates: string;
  detail: string;
  /** Lo que nombra `detail`, en corto: son los puertos de su equipo en el armario. */
  ports: string[];
  current?: true;
};

/** Tal como constan en el CV, del más reciente al más antiguo. */
export const EXPERIENCE: Job[] = [
  {
    role: "Técnico de redes y soporte",
    company: "EDNON",
    dates: "Mar. 2024 a hoy",
    detail:
      "Soporte y monitorización de una red corporativa 24×7: datos, voz, WiFi y seguridad. Resuelvo incidencias de primer nivel y llevo tickets, informes y copias de seguridad.",
    ports: ["Datos", "Voz", "WiFi", "Seguridad"],
    current: true,
  },
  {
    role: "Desarrollador web, en prácticas",
    company: "Indra",
    dates: "Oct. a dic. 2023",
    detail:
      "Endpoints REST sobre una arquitectura de microservicios, mantenimiento de la interfaz en React y refactorización de servicios, dentro del flujo de revisión del equipo.",
    ports: ["REST", "Microservicios", "React"],
  },
  {
    role: "Técnico de redes y soporte",
    company: "EDNON",
    dates: "Ago. 2022 a sept. 2023",
    detail: "Las mismas funciones que en mi puesto actual.",
    ports: ["Datos", "Voz", "WiFi", "Seguridad"],
  },
  {
    role: "Técnico y administrador de sistemas",
    company: "Doezos Consultoría IT",
    dates: "2019 a 2020",
    detail:
      "Webs de clientes en PrestaShop y WordPress. También llevaba el hosting, los dominios y los servidores.",
    ports: ["PrestaShop", "WordPress", "Hosting", "Dominios", "Servidores"],
  },
  {
    role: "Técnico de redes y sistemas, en prácticas",
    company: "Tecnologías Plexus",
    dates: "Abr. a dic. 2018",
    detail: "Redes con equipos MikroTik (RouterOS y WinBox) y sistemas Linux y Windows.",
    ports: ["MikroTik", "Linux", "Windows"],
  },
];
