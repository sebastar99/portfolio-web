import { CourseItem, EducationItem, ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    id: "grupo-chance",
    company: "Grupo Chance S.A.",
    role: {
      es: "Soporte Técnico Nivel 1",
      en: "Level 1 Technical Support",
    },
    primary: true,
    responsibilities: [
      {
        es: "Configuración y mantenimiento de equipos Windows.",
        en: "Configuration and maintenance of Windows workstations.",
      },
      {
        es: "Resolución de incidencias de hardware y software.",
        en: "Resolution of hardware and software incidents.",
      },
      {
        es: "Soporte presencial y remoto a usuarios.",
        en: "On-site and remote user support.",
      },
      {
        es: "Diagnóstico de problemas técnicos.",
        en: "Diagnosis of technical problems.",
      },
      {
        es: "Resolución de problemas de redes y periféricos.",
        en: "Troubleshooting of network and peripheral issues.",
      },
      {
        es: "Consultas SQL para soporte operativo.",
        en: "SQL queries for operational support.",
      },
    ],
    tags: ["Windows", "Hardware", "Redes", "SQL", "Soporte remoto"],
  },
  {
    id: "sc-instalaciones",
    company: "SC Instalaciones",
    role: {
      es: "Montador Electromecánico",
      en: "Electromechanical Assembler",
    },
    primary: false,
    responsibilities: [
      {
        es: "Montaje e instalación de sistemas electromecánicos.",
        en: "Assembly and installation of electromechanical systems.",
      },
    ],
    tags: ["Electromecánica", "Instalaciones"],
  },
  {
    id: "electro-chance",
    company: "Electro Chance SRL",
    role: {
      es: "Operario de Producción / Reparación electrónica",
      en: "Production Operator / Electronics Repair",
    },
    primary: false,
    responsibilities: [
      {
        es: "Producción y reparación de equipos electrónicos.",
        en: "Production and repair of electronic equipment.",
      },
    ],
    tags: ["Electrónica", "Reparación"],
  },
  {
    id: "libson",
    company: "Libson Group SRL",
    role: {
      es: "Operario / Reparación / Control de calidad / Ventas",
      en: "Operator / Repair / Quality Control / Sales",
    },
    primary: false,
    responsibilities: [
      {
        es: "Reparación de equipos, control de calidad y atención de ventas.",
        en: "Equipment repair, quality control and sales support.",
      },
    ],
    tags: ["Reparación", "Control de calidad", "Ventas"],
  },
];

export const education: EducationItem[] = [
  {
    id: "unlam",
    institution: "Universidad Nacional de La Matanza",
    degree: {
      es: "Tecnicatura Universitaria en Desarrollo Web",
      en: "University Degree in Web Development",
    },
    status: {
      es: "En curso",
      en: "In progress",
    },
    inProgress: true,
  },
  {
    id: "et6",
    institution: "Escuela Técnica N°6",
    degree: {
      es: "Técnico Electrónico",
      en: "Electronics Technician",
    },
    status: {
      es: "Graduado",
      en: "Graduated",
    },
    inProgress: false,
  },
];

export const courses: CourseItem[] = [
  {
    id: "coderhouse",
    name: {
      es: "Desarrollo Web",
      en: "Web Development",
    },
    institution: "CoderHouse",
  },
  {
    id: "ides",
    name: {
      es: "Reparación de PC y Redes Informáticas",
      en: "PC Repair and Computer Networks",
    },
    institution: "Instituto IDES",
  },
  {
    id: "cambridge",
    name: {
      es: "Inglés",
      en: "English",
    },
    institution: "Instituto Cambridge de Cultura Inglesa",
  },
];
