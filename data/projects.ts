import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "quasar",
    slug: "quasar-technologies",
    title: "Quasar Technologies",
    category: "personal",
    type: {
      es: "Proyecto propio · Web Development",
      en: "Personal project · Web Development",
    },
    description: {
      es: "Sitio web orientado a servicios digitales y desarrollo de soluciones web, utilizado como proyecto propio y como representación de servicios de desarrollo.",
      en: "Website focused on digital services and web solutions, built as a personal project and as a showcase of web development services.",
    },
    problem: {
      es: "Presentar servicios de desarrollo web de forma profesional, con una estructura clara de landing, servicios, portfolio y contacto.",
      en: "Present web development services professionally, with a clear structure covering landing, services, portfolio and contact.",
    },
    solution: {
      es: "Sitio completo con landing page, secciones de servicios, portfolio, proceso de trabajo y contacto. Diseño responsive con foco en UI/UX, SEO y deploy en producción.",
      en: "Complete site with landing page, services sections, portfolio, work process and contact. Responsive design focused on UI/UX, SEO and production deployment.",
    },
    highlights: [
      { es: "Landing page y secciones de servicios", en: "Landing page and services sections" },
      { es: "Proceso de trabajo y portfolio", en: "Work process and portfolio" },
      { es: "UI/UX y diseño responsive", en: "UI/UX and responsive design" },
      { es: "SEO y deploy en producción", en: "SEO and production deployment" },
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "SEO"],
    liveUrl: "https://quasartechonologies.com/",
    featured: true,
    accent: "#2E7CF6",
  },
  {
    id: "gestion-turnos",
    slug: "gestion-de-turnos",
    title: "Gestión de Turnos",
    category: "personal",
    type: {
      es: "Proyecto personal · Full Stack",
      en: "Personal project · Full Stack",
    },
    description: {
      es: "Aplicación web full stack para gestión de turnos, con frontend en React y backend propio en Node.js con Express y base de datos SQL.",
      en: "Full stack web application for appointment management, with a React frontend and a custom Node.js backend using Express and a SQL database.",
    },
    problem: {
      es: "Administrar turnos y reservas requiere coordinar disponibilidad, datos de clientes y notificaciones desde un solo lugar.",
      en: "Managing appointments and bookings requires coordinating availability, client data and notifications from a single place.",
    },
    solution: {
      es: "Sistema dividido en frontend (React) y backend (Node.js + Express) conectado a bases de datos SQL (SQL Server / MySQL), con manejo de contraseñas encriptadas y envío de emails.",
      en: "System split into a React frontend and a Node.js + Express backend connected to SQL databases (SQL Server / MySQL), with encrypted password handling and email delivery.",
    },
    highlights: [
      { es: "Arquitectura frontend / backend separada", en: "Separate frontend / backend architecture" },
      { es: "API REST con Express", en: "REST API with Express" },
      { es: "Bases de datos SQL Server y MySQL", en: "SQL Server and MySQL databases" },
      { es: "Hash de contraseñas con bcrypt", en: "Password hashing with bcrypt" },
      { es: "Notificaciones por email (Nodemailer)", en: "Email notifications (Nodemailer)" },
    ],
    technologies: ["React", "JavaScript", "Node.js", "Express", "SQL Server", "MySQL"],
    githubUrl: "https://github.com/sebastar99/tus_turnos",
    featured: true,
    accent: "#5B9BFF",
  },
  {
    id: "noir-steel",
    slug: "noir-and-steel",
    title: "Noir & Steel — Barbería Premium",
    category: "client",
    type: {
      es: "Proyecto para cliente",
      en: "Client project",
    },
    description: {
      es: "Landing page premium desarrollada para una barbería, con diseño orientado a conversión y experiencia visual cuidada.",
      en: "Premium landing page built for a barbershop, with a conversion-oriented design and a polished visual experience.",
    },
    problem: {
      es: "La barbería necesitaba una presencia online que reflejara su identidad premium y facilitara las reservas de sus clientes.",
      en: "The barbershop needed an online presence that reflected its premium identity and made booking easier for its clients.",
    },
    solution: {
      es: "Landing page con secciones de servicios, galería, equipo, testimonios y reservas, integración de WhatsApp para contacto directo y diseño totalmente responsive.",
      en: "Landing page with services, gallery, team, testimonials and booking sections, WhatsApp integration for direct contact and a fully responsive design.",
    },
    highlights: [
      { es: "Diseño orientado a conversión", en: "Conversion-oriented design" },
      { es: "Servicios, galería, equipo y testimonios", en: "Services, gallery, team and testimonials" },
      { es: "Reservas e integración de WhatsApp", en: "Bookings and WhatsApp integration" },
      { es: "Experiencia visual premium y responsive", en: "Premium, responsive visual experience" },
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Netlify"],
    liveUrl: "https://barberia-798657.netlify.app/",
    featured: true,
    accent: "#C9A227",
  },
  {
    id: "mundo-jlp",
    slug: "distribuidora-mundo-jlp",
    title: "Distribuidora Mundo JLP",
    category: "client",
    type: {
      es: "Proyecto para cliente",
      en: "Client project",
    },
    description: {
      es: "Sitio web comercial orientado a una distribuidora mayorista del rubro gastronómico.",
      en: "Commercial website built for a wholesale distributor in the food service industry.",
    },
    problem: {
      es: "La distribuidora necesitaba mostrar su catálogo y propuesta de valor a clientes B2B con un canal de contacto comercial simple.",
      en: "The distributor needed to present its catalog and value proposition to B2B clients with a simple commercial contact channel.",
    },
    solution: {
      es: "Sitio con estructura comercial: catálogo por categorías, propuesta de valor, formularios de contacto e integración de WhatsApp, con diseño responsive orientado a clientes B2B.",
      en: "Site with a commercial structure: categorized catalog, value proposition, contact forms and WhatsApp integration, with a responsive design aimed at B2B clients.",
    },
    highlights: [
      { es: "Catálogo organizado por categorías", en: "Catalog organized by categories" },
      { es: "Propuesta de valor y contacto comercial", en: "Value proposition and commercial contact" },
      { es: "Formularios y WhatsApp", en: "Forms and WhatsApp" },
      { es: "Experiencia orientada a clientes B2B", en: "Experience aimed at B2B clients" },
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Netlify"],
    liveUrl: "https://distribuidoramundojlp.netlify.app/",
    featured: false,
    accent: "#34C77B",
  },
  {
    id: "farmacia-vital",
    slug: "farmacia-vital",
    title: "Farmacia Vital",
    category: "client",
    type: {
      es: "Proyecto para cliente",
      en: "Client project",
    },
    description: {
      es: "Sitio institucional para farmacia con foco en servicios, información, contacto y solicitud de turnos.",
      en: "Institutional website for a pharmacy focused on services, information, contact and appointment requests.",
    },
    problem: {
      es: "La farmacia necesitaba un sitio institucional claro donde sus clientes pudieran encontrar servicios, información útil y solicitar turnos.",
      en: "The pharmacy needed a clear institutional site where clients could find services, useful information and request appointments.",
    },
    solution: {
      es: "Sitio con estructura institucional: servicios, solicitud de turnos y reservas, sección de preguntas frecuentes, contenido informativo e integración de WhatsApp. Diseño responsive.",
      en: "Site with an institutional structure: services, appointment requests and bookings, FAQ section, informative content and WhatsApp integration. Responsive design.",
    },
    highlights: [
      { es: "Servicios y contenido informativo", en: "Services and informative content" },
      { es: "Solicitud de turnos y reservas", en: "Appointment requests and bookings" },
      { es: "FAQ y contacto con WhatsApp", en: "FAQ and WhatsApp contact" },
      { es: "Estructura institucional responsive", en: "Responsive institutional structure" },
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Netlify"],
    liveUrl: "https://farmaciasangabriel.netlify.app/",
    featured: false,
    accent: "#3BB8A6",
  },
  {
    id: "jk-studio",
    slug: "jk-skin-hair-studio",
    title: "JK Skin & Hair Studio",
    category: "client",
    type: {
      es: "Proyecto para cliente",
      en: "Client project",
    },
    description: {
      es: "Sitio web premium para un estudio especializado en skincare, bienestar y tratamientos capilares.",
      en: "Premium website for a studio specialized in skincare, wellness and hair treatments.",
    },
    problem: {
      es: "El estudio necesitaba comunicar una experiencia premium, mostrar sus servicios y casos visuales, y facilitar reservas.",
      en: "The studio needed to communicate a premium experience, showcase its services and visual cases, and make booking easy.",
    },
    solution: {
      es: "Sitio con diseño premium: servicios y beneficios, galería y casos visuales, preguntas frecuentes, reservas y contacto. Foco en experiencia de usuario y diseño responsive.",
      en: "Site with a premium design: services and benefits, gallery and visual cases, FAQ, bookings and contact. Focus on user experience and responsive design.",
    },
    highlights: [
      { es: "Diseño premium y experiencia de usuario", en: "Premium design and user experience" },
      { es: "Servicios, beneficios y galería", en: "Services, benefits and gallery" },
      { es: "Casos visuales y FAQ", en: "Visual cases and FAQ" },
      { es: "Reservas y contacto", en: "Bookings and contact" },
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Netlify"],
    liveUrl: "https://jfhairstudio.netlify.app/",
    featured: false,
    accent: "#B77BD4",
  },
  {
    id: "tulibrito",
    slug: "tulibrito",
    title: "TuLibrito",
    category: "personal",
    type: {
      es: "Challenge técnico · Full Stack",
      en: "Technical challenge · Full Stack",
    },
    description: {
      es: "Aplicación web de gestión de biblioteca con catálogo, reservas, favoritos y panel administrativo, construida con Next.js y Supabase.",
      en: "Library management web app with catalog, reservations, favorites and an admin panel, built with Next.js and Supabase.",
    },
    problem: {
      es: "Digitalizar la gestión de una biblioteca: catálogo consultable, reservas con fechas de devolución y administración de libros y usuarios.",
      en: "Digitize library management: searchable catalog, reservations with return dates, and administration of books and users.",
    },
    solution: {
      es: "App con autenticación de usuarios, catálogo con búsqueda y filtros, sistema de reservas, favoritos, roles USER/ADMIN y CRUD administrativo completo sobre Supabase.",
      en: "App with user authentication, searchable and filterable catalog, reservation system, favorites, USER/ADMIN roles and full admin CRUD on top of Supabase.",
    },
    highlights: [
      { es: "Autenticación y roles de usuario", en: "Authentication and user roles" },
      { es: "Catálogo con búsqueda y filtros", en: "Catalog with search and filters" },
      { es: "Sistema de reservas y favoritos", en: "Reservation and favorites system" },
      { es: "Panel administrativo con CRUD completo", en: "Admin panel with full CRUD" },
    ],
    technologies: ["Next.js", "React", "TypeScript", "TailwindCSS", "Supabase", "TanStack Query"],
    githubUrl: "https://github.com/sebastar99/TuLibrito",
    featured: true,
    accent: "#E86A5E",
  },
  {
    id: "puppa",
    slug: "puppa-pet-shop",
    title: "Puppa Pet Shop",
    category: "personal",
    type: {
      es: "Proyecto personal · Ecommerce",
      en: "Personal project · Ecommerce",
    },
    description: {
      es: "Proyecto web orientado a pet shop / ecommerce, con foco en presentación de productos y experiencia de compra.",
      en: "Web project aimed at a pet shop / ecommerce, focused on product presentation and shopping experience.",
    },
    problem: {
      es: "Explorar la estructura de un sitio de venta de productos para mascotas, desde el catálogo hasta el contacto.",
      en: "Explore the structure of a pet product store, from catalog to contact.",
    },
    solution: {
      es: "Sitio orientado a ecommerce con presentación de productos y diseño responsive.",
      en: "Ecommerce-oriented site with product presentation and responsive design.",
    },
    highlights: [
      { es: "Orientado a pet shop / ecommerce", en: "Aimed at pet shop / ecommerce" },
      { es: "Presentación de productos", en: "Product presentation" },
      { es: "Diseño responsive", en: "Responsive design" },
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    featured: false,
    accent: "#F2A65A",
  },
  {
    id: "preguntados",
    slug: "preguntados",
    title: "Preguntados",
    category: "academic",
    type: {
      es: "Proyecto académico",
      en: "Academic project",
    },
    description: {
      es: "Juego de preguntas y respuestas desarrollado en conjunto con la facultad como proyecto académico.",
      en: "Question and answer game developed together with university coursework as an academic project.",
    },
    problem: {
      es: "Aplicar conceptos de desarrollo web con backend, base de datos y lógica de juego en un proyecto integrador de la carrera.",
      en: "Apply web development concepts with backend, database and game logic in an integrative university project.",
    },
    solution: {
      es: "Aplicación web de trivia desarrollada como trabajo académico y desplegada en InfinityFree.",
      en: "Trivia web application developed as academic coursework and deployed on InfinityFree.",
    },
    highlights: [
      { es: "Desarrollado en conjunto con la facultad", en: "Developed as part of university coursework" },
      { es: "Lógica de juego de preguntas y respuestas", en: "Question and answer game logic" },
      { es: "Deploy en InfinityFree", en: "Deployed on InfinityFree" },
    ],
    technologies: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://preguntados.infinityfreeapp.com/?i=1",
    featured: false,
    accent: "#F2C14E",
  },
];
