import { Language } from "@/types";

export const translations = {
  es: {
    nav: {
      home: "Inicio",
      about: "Sobre mí",
      skills: "Skills",
      experience: "Experiencia",
      projects: "Proyectos",
      education: "Formación",
      contact: "Contacto",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
    },
    hero: {
      greeting: "Hola, soy",
      role: "Web Developer | IT Support",
      subRole: "Técnico Electrónico",
      tagline:
        "Construyo soluciones web y resuelvo problemas tecnológicos con una mirada técnica formada en electrónica, soporte IT y desarrollo.",
      location: "Buenos Aires, Argentina",
      ctaProjects: "Ver proyectos",
      ctaCV: "Descargar CV",
      ctaContact: "Contactarme",
      githubLabel: "Perfil de GitHub",
      linkedinLabel: "Perfil de LinkedIn",
      emailLabel: "Enviar email",
    },
    about: {
      tag: "Sobre mí",
      title: "De la electrónica al desarrollo de software",
      paragraphs: [
        "Mi formación como Técnico Electrónico me dio una base sólida de diagnóstico: entender cómo funciona un sistema, encontrar dónde falla y resolverlo. Ese enfoque lo llevé primero al soporte IT, trabajando con hardware, sistemas Windows y redes, y hoy lo aplico al desarrollo web.",
        "Actualmente curso la Tecnicatura Universitaria en Desarrollo Web en la Universidad Nacional de La Matanza, mientras desarrollo sitios y aplicaciones para clientes reales, proyectos propios y trabajos académicos, usando tecnologías frontend y backend.",
        "Combinar hardware, redes, soporte y desarrollo me permite entender los problemas tecnológicos de punta a punta: desde el equipo del usuario hasta el código en producción.",
      ],
      traits: [
        "Resolución de problemas",
        "Pensamiento lógico",
        "Orientación al usuario",
        "Trabajo en equipo",
        "Aprendizaje continuo",
        "Adaptación tecnológica",
      ],
    },
    differentiator: {
      tag: "Diferencial",
      title: "Tres perspectivas. Un perfil técnico.",
      subtitle:
        "Mi recorrido por la electrónica, el soporte IT y el desarrollo web me permite abordar los problemas desde el hardware hasta el software.",
      blocks: [
        {
          title: "Electrónica",
          description: "Diagnóstico, reparación y comprensión de hardware desde el componente.",
        },
        {
          title: "IT Support",
          description: "Resolución de problemas, sistemas, redes y atención al usuario.",
        },
        {
          title: "Web Development",
          description: "Construcción de interfaces y soluciones web, del frontend al backend.",
        },
      ],
    },
    skills: {
      tag: "Skills",
      title: "Habilidades técnicas",
      subtitle:
        "Tecnologías y herramientas con las que trabajo, organizadas por área.",
      categories: {
        webDevelopment: "Web Development",
        databases: "Bases de datos",
        itSupport: "IT Support",
        tools: "Herramientas",
      },
    },
    itSupport: {
      tag: "IT Support",
      title: "Soporte técnico IT",
      subtitle:
        "Experiencia real en soporte Nivel 1: hardware, sistemas, redes y atención al usuario.",
      groups: [
        {
          title: "Soporte técnico",
          items: ["Soporte Nivel 1", "Diagnóstico de incidentes", "Atención al usuario"],
        },
        {
          title: "Hardware",
          items: ["Mantenimiento", "Diagnóstico", "Reparación"],
        },
        {
          title: "Sistemas",
          items: ["Windows", "Instalación y configuración"],
        },
        {
          title: "Redes",
          items: ["TCP/IP", "Ethernet", "Resolución de problemas de conectividad"],
        },
        {
          title: "Software",
          items: ["Instalación", "Configuración", "Troubleshooting"],
        },
        {
          title: "Otros",
          items: ["SQL", "Zendesk", "Jira"],
        },
      ],
    },
    webDev: {
      tag: "Web Development",
      title: "Desarrollo web",
      subtitle:
        "Stack frontend y backend en crecimiento, aplicado en proyectos reales, personales y académicos.",
      groups: {
        frontend: "Frontend",
        backend: "Backend",
        databases: "Bases de datos",
        tools: "Herramientas",
      },
    },
    experience: {
      tag: "Experiencia",
      title: "Experiencia profesional",
      subtitle:
        "Experiencia en soporte IT y un recorrido técnico previo en electrónica y producción.",
      current: "Experiencia principal",
      previous: "Background técnico",
      previousNote:
        "Experiencias anteriores que construyeron mi base técnica en electrónica, montaje y control de calidad.",
    },
    education: {
      tag: "Formación",
      title: "Formación académica",
      coursesTitle: "Cursos y capacitaciones",
      englishLevel: "Inglés avanzado",
      inProgress: "En curso",
      completed: "Graduado",
    },
    projects: {
      tag: "Proyectos",
      title: "Proyectos seleccionados",
      subtitle:
        "Una selección curada de trabajos para clientes, proyectos propios y académicos.",
      filters: {
        all: "Todos",
        "web-development": "Web Development",
        client: "Client Projects",
        personal: "Personal Projects",
        academic: "Academic Projects",
      },
      viewProject: "Ver proyecto",
      viewCode: "GitHub",
      viewDetails: "Ver detalle",
      featured: "Destacado",
      modal: {
        overview: "Descripción",
        objective: "Objetivo",
        solution: "Solución",
        highlights: "Puntos clave",
        technologies: "Tecnologías",
        type: "Tipo de proyecto",
        close: "Cerrar",
        visitSite: "Visitar sitio",
        viewRepo: "Ver repositorio",
      },
      categoryLabels: {
        "web-development": "Web Development",
        client: "Client Project",
        personal: "Personal Project",
        academic: "Academic Project",
      },
    },
    cta: {
      title: "¿Buscás un perfil técnico con experiencia práctica?",
      subtitle:
        "Estoy disponible para oportunidades en desarrollo web y soporte IT, y para desarrollar sitios web para tu negocio.",
      button: "Hablemos",
    },
    contact: {
      tag: "Contacto",
      title: "Hablemos",
      subtitle:
        "Si tenés una oportunidad laboral, un proyecto web o simplemente querés conectar, escribime.",
      form: {
        name: "Nombre",
        email: "Email",
        reason: "Motivo",
        reasonOptions: {
          job: "Oportunidad laboral",
          project: "Proyecto web",
          other: "Otro",
        },
        message: "Mensaje",
        submit: "Enviar mensaje",
        note: "El formulario está preparado para integrarse con un servicio de envío. Mientras tanto, podés escribirme directamente por email.",
        namePlaceholder: "Tu nombre",
        emailPlaceholder: "tu@email.com",
        messagePlaceholder: "Contame sobre la oportunidad o el proyecto...",
      },
      directEmail: "O escribime directamente a",
      channels: {
        email: "Email",
        github: "GitHub",
        linkedin: "LinkedIn",
      },
    },
    footer: {
      role: "Web Developer | IT Support",
      rights: "Todos los derechos reservados.",
    },
    a11y: {
      switchToEnglish: "Switch to English",
      switchToSpanish: "Cambiar a español",
      backToTop: "Volver arriba",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      education: "Education",
      contact: "Contact",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      greeting: "Hi, I'm",
      role: "Web Developer | IT Support",
      subRole: "Electronics Technician",
      tagline:
        "I build web solutions and solve technology problems with a technical mindset shaped by electronics, IT support and software development.",
      location: "Buenos Aires, Argentina",
      ctaProjects: "View projects",
      ctaCV: "Download CV",
      ctaContact: "Contact me",
      githubLabel: "GitHub profile",
      linkedinLabel: "LinkedIn profile",
      emailLabel: "Send email",
    },
    about: {
      tag: "About me",
      title: "From electronics to software development",
      paragraphs: [
        "My background as an Electronics Technician gave me a solid diagnostic foundation: understanding how a system works, finding where it fails, and fixing it. I first brought that approach to IT support, working with hardware, Windows systems and networks, and today I apply it to web development.",
        "I'm currently studying for a University Degree in Web Development at Universidad Nacional de La Matanza, while building websites and applications for real clients, personal projects and academic work, using both frontend and backend technologies.",
        "Combining hardware, networking, support and development lets me understand technology problems end to end: from the user's machine to the code running in production.",
      ],
      traits: [
        "Problem solving",
        "Logical thinking",
        "User-focused mindset",
        "Teamwork",
        "Continuous learning",
        "Tech adaptability",
      ],
    },
    differentiator: {
      tag: "What sets me apart",
      title: "Three perspectives. One technical profile.",
      subtitle:
        "My path through electronics, IT support and web development lets me approach problems from hardware all the way to software.",
      blocks: [
        {
          title: "Electronics",
          description: "Diagnosing, repairing and understanding hardware from the component level.",
        },
        {
          title: "IT Support",
          description: "Problem solving, systems, networks and user support.",
        },
        {
          title: "Web Development",
          description: "Building interfaces and web solutions, from frontend to backend.",
        },
      ],
    },
    skills: {
      tag: "Skills",
      title: "Technical skills",
      subtitle: "Technologies and tools I work with, organized by area.",
      categories: {
        webDevelopment: "Web Development",
        databases: "Databases",
        itSupport: "IT Support",
        tools: "Tools",
      },
    },
    itSupport: {
      tag: "IT Support",
      title: "IT technical support",
      subtitle:
        "Hands-on Level 1 support experience: hardware, systems, networks and user support.",
      groups: [
        {
          title: "Technical support",
          items: ["Level 1 support", "Incident diagnosis", "User support"],
        },
        {
          title: "Hardware",
          items: ["Maintenance", "Diagnostics", "Repair"],
        },
        {
          title: "Systems",
          items: ["Windows", "Installation and configuration"],
        },
        {
          title: "Networking",
          items: ["TCP/IP", "Ethernet", "Connectivity troubleshooting"],
        },
        {
          title: "Software",
          items: ["Installation", "Configuration", "Troubleshooting"],
        },
        {
          title: "Other",
          items: ["SQL", "Zendesk", "Jira"],
        },
      ],
    },
    webDev: {
      tag: "Web Development",
      title: "Web development",
      subtitle:
        "A growing frontend and backend stack, applied to client, personal and academic projects.",
      groups: {
        frontend: "Frontend",
        backend: "Backend",
        databases: "Databases",
        tools: "Tools",
      },
    },
    experience: {
      tag: "Experience",
      title: "Professional experience",
      subtitle:
        "IT support experience plus an earlier technical background in electronics and production.",
      current: "Main experience",
      previous: "Technical background",
      previousNote:
        "Earlier roles that built my technical foundation in electronics, assembly and quality control.",
    },
    education: {
      tag: "Education",
      title: "Academic background",
      coursesTitle: "Courses and training",
      englishLevel: "Advanced English",
      inProgress: "In progress",
      completed: "Graduated",
    },
    projects: {
      tag: "Projects",
      title: "Selected projects",
      subtitle:
        "A curated selection of client work, personal projects and academic work.",
      filters: {
        all: "All",
        "web-development": "Web Development",
        client: "Client Projects",
        personal: "Personal Projects",
        academic: "Academic Projects",
      },
      viewProject: "View project",
      viewCode: "GitHub",
      viewDetails: "View details",
      featured: "Featured",
      modal: {
        overview: "Overview",
        objective: "Objective",
        solution: "Solution",
        highlights: "Highlights",
        technologies: "Technologies",
        type: "Project type",
        close: "Close",
        visitSite: "Visit site",
        viewRepo: "View repository",
      },
      categoryLabels: {
        "web-development": "Web Development",
        client: "Client Project",
        personal: "Personal Project",
        academic: "Academic Project",
      },
    },
    cta: {
      title: "Looking for a technical profile with hands-on experience?",
      subtitle:
        "I'm open to web development and IT support opportunities, and available to build websites for your business.",
      button: "Let's talk",
    },
    contact: {
      tag: "Contact",
      title: "Let's talk",
      subtitle:
        "If you have a job opportunity, a web project, or just want to connect, drop me a line.",
      form: {
        name: "Name",
        email: "Email",
        reason: "Reason",
        reasonOptions: {
          job: "Job opportunity",
          project: "Web project",
          other: "Other",
        },
        message: "Message",
        submit: "Send message",
        note: "This form is ready to be connected to a delivery service. In the meantime, you can email me directly.",
        namePlaceholder: "Your name",
        emailPlaceholder: "you@email.com",
        messagePlaceholder: "Tell me about the opportunity or project...",
      },
      directEmail: "Or email me directly at",
      channels: {
        email: "Email",
        github: "GitHub",
        linkedin: "LinkedIn",
      },
    },
    footer: {
      role: "Web Developer | IT Support",
      rights: "All rights reserved.",
    },
    a11y: {
      switchToEnglish: "Switch to English",
      switchToSpanish: "Cambiar a español",
      backToTop: "Back to top",
    },
  },
} as const;

export type Dictionary = (typeof translations)[Language];
