export type Lang = 'en' | 'es';

export const translations = {
  en: {
    nav: {
      about: 'About',
      stack: 'Stack',
      experience: 'Experience',
      projects: 'Projects',
      contact: 'Contact',
    },

    hero: {
      greeting: 'Hello, my name is',
      role: 'Backend Developer',
      tagline: 'I build server-side systems with Java — APIs, data layers and cloud infrastructure that stay up and scale.',
      cta: 'Get in touch',
      ctaAlt: 'View projects',
      status: 'Available for opportunities',
      scroll: 'Scroll',
    },

    about: {
      title: 'About me',
      index: '01',
      p1: 'Backend developer focused on Java. I like the part of software that nobody sees: the data model that holds up, the query that stops being slow, the service that keeps answering when traffic spikes.',
      p2: 'I currently work at NTT DATA as a Rising Software Engineer, where I develop and maintain backend services in enterprise environments.',
      p3: 'I have a solid foundation in relational databases (MySQL, Oracle) and cloud infrastructure on AWS. I care about clean code, well-designed schemas and systems that are easy to reason about six months later.',
      educationTitle: 'Education',
      edu1: 'Higher Technician in Multiplatform Application Development',
      edu1Short: 'DAM',
      edu2: 'Technician in Microcomputer Systems and Networks',
      edu2Short: 'SMR',
    },

    stack: {
      title: 'Tech stack',
      index: '02',
      subtitle: 'Tools and technologies I work with',
      backend: 'Backend',
      databases: 'Databases',
      cloud: 'Cloud & DevOps',
      tools: 'Tools',
    },

    experience: {
      title: 'Experience',
      index: '03',
      present: 'Present',
      current: 'Current',
      nttRole: 'Rising Software Engineer',
      nttCompany: 'NTT DATA',
      nttDate: 'March 2026 — Present',
      nttDesc: 'Development and maintenance of backend services in Java within enterprise projects. Working with relational databases, REST APIs and cloud-deployed applications.',
      nttPoints: [
        'Backend development in Java and Spring Boot',
        'Design and optimisation of SQL queries on MySQL and Oracle',
        'Integration and consumption of REST APIs',
        'Collaboration in agile teams with Git-based workflows',
      ],
    },

    projects: {
      title: 'Projects',
      index: '04',
      subtitle: 'Things I have built',
      viewCode: 'Code',
      viewLive: 'Live',
      codepath: {
        name: 'CodePath',
        desc: 'Web platform for learning to code. Interactive lessons across five languages, an in-browser IDE with Monaco Editor, sandboxed code execution and AI-powered exercise review.',
        highlights: [
          'Monaco Editor with multi-file support',
          'Remote code execution (Piston / JDoodle)',
          'AI correction that checks the concept, not just the output',
          'Light/dark theme and progress tracking',
        ],
      },
      portfolio: {
        name: 'Portfolio',
        desc: 'This site. Built from scratch with React and Tailwind, no UI framework. Bilingual, themed, and animated with plain CSS.',
        highlights: [
          'Custom i18n with no external library',
          'Light/dark theme with CSS variables',
          'Fully responsive and accessible',
        ],
      },
    },

    contact: {
      title: 'Contact',
      index: '05',
      subtitle: 'Open to new opportunities',
      text: 'My inbox is always open — whether you have a question, a project in mind, or just want to say hi, I will get back to you.',
      email: 'Send me an email',
      copy: 'Copy',
      copied: 'Copied',
      or: 'or find me on',
    },

    footer: {
      built: 'Built with React, TypeScript and Tailwind',
      rights: 'All rights reserved',
    },

    a11y: {
      toggleTheme: 'Toggle theme',
      toggleLang: 'Switch language',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      profilePhoto: 'Photo of Carlos Bermúdez Mancebo',
    },
  },

  es: {
    nav: {
      about: 'Sobre mí',
      stack: 'Stack',
      experience: 'Experiencia',
      projects: 'Proyectos',
      contact: 'Contacto',
    },

    hero: {
      greeting: 'Hola, me llamo',
      role: 'Desarrollador Backend',
      tagline: 'Construyo sistemas de servidor con Java — APIs, capas de datos e infraestructura cloud que aguantan y escalan.',
      cta: 'Contacta conmigo',
      ctaAlt: 'Ver proyectos',
      status: 'Disponible para oportunidades',
      scroll: 'Baja',
    },

    about: {
      title: 'Sobre mí',
      index: '01',
      p1: 'Desarrollador backend centrado en Java. Me gusta la parte del software que no se ve: el modelo de datos que aguanta, la consulta que deja de ir lenta, el servicio que sigue respondiendo cuando sube el tráfico.',
      p2: 'Actualmente trabajo en NTT DATA como Rising Software Engineer, donde desarrollo y mantengo servicios backend en entornos empresariales.',
      p3: 'Tengo una base sólida en bases de datos relacionales (MySQL, Oracle) e infraestructura cloud en AWS. Me importa el código limpio, los esquemas bien diseñados y los sistemas que siguen siendo comprensibles seis meses después.',
      educationTitle: 'Formación',
      edu1: 'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma',
      edu1Short: 'DAM',
      edu2: 'Técnico en Sistemas Microinformáticos y Redes',
      edu2Short: 'SMR',
    },

    stack: {
      title: 'Stack técnico',
      index: '02',
      subtitle: 'Herramientas y tecnologías con las que trabajo',
      backend: 'Backend',
      databases: 'Bases de datos',
      cloud: 'Cloud y DevOps',
      tools: 'Herramientas',
    },

    experience: {
      title: 'Experiencia',
      index: '03',
      present: 'Actualidad',
      current: 'Actual',
      nttRole: 'Rising Software Engineer',
      nttCompany: 'NTT DATA',
      nttDate: 'Marzo 2026 — Actualidad',
      nttDesc: 'Desarrollo y mantenimiento de servicios backend en Java dentro de proyectos empresariales. Trabajo con bases de datos relacionales, APIs REST y aplicaciones desplegadas en cloud.',
      nttPoints: [
        'Desarrollo backend en Java y Spring Boot',
        'Diseño y optimización de consultas SQL en MySQL y Oracle',
        'Integración y consumo de APIs REST',
        'Colaboración en equipos ágiles con flujos de trabajo basados en Git',
      ],
    },

    projects: {
      title: 'Proyectos',
      index: '04',
      subtitle: 'Cosas que he construido',
      viewCode: 'Código',
      viewLive: 'Ver web',
      codepath: {
        name: 'CodePath',
        desc: 'Plataforma web para aprender a programar. Lecciones interactivas en cinco lenguajes, IDE integrado con Monaco Editor, ejecución de código en sandbox y corrección de ejercicios con IA.',
        highlights: [
          'Monaco Editor con soporte multiarchivo',
          'Ejecución remota de código (Piston / JDoodle)',
          'Corrección con IA que valida el concepto, no solo la salida',
          'Tema claro/oscuro y seguimiento de progreso',
        ],
      },
      portfolio: {
        name: 'Portfolio',
        desc: 'Esta web. Hecha desde cero con React y Tailwind, sin framework de UI. Bilingüe, con temas y animada con CSS puro.',
        highlights: [
          'i18n propio sin librería externa',
          'Tema claro/oscuro con variables CSS',
          'Totalmente responsive y accesible',
        ],
      },
    },

    contact: {
      title: 'Contacto',
      index: '05',
      subtitle: 'Abierto a nuevas oportunidades',
      text: 'Mi bandeja de entrada siempre está abierta — tanto si tienes una pregunta, un proyecto en mente o simplemente quieres saludar, te responderé.',
      email: 'Envíame un email',
      copy: 'Copiar',
      copied: 'Copiado',
      or: 'o encuéntrame en',
    },

    footer: {
      built: 'Hecho con React, TypeScript y Tailwind',
      rights: 'Todos los derechos reservados',
    },

    a11y: {
      toggleTheme: 'Cambiar tema',
      toggleLang: 'Cambiar idioma',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      profilePhoto: 'Foto de Carlos Bermúdez Mancebo',
    },
  },
} as const;

export type Translation = (typeof translations)['en'];
