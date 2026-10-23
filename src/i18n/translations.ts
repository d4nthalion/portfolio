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
      tagline: 'I work mostly with Java and Spring Boot: APIs, databases and whatever else has to run on the server. Outside work, I build the apps I want to use myself.',
      cta: 'Get in touch',
      ctaAlt: 'View projects',
      status: 'Available for opportunities',
      scroll: 'Scroll',
    },

    about: {
      title: 'About me',
      index: '01',
      p1: 'I\'m a backend developer and I mostly work with Java and Spring Boot. I enjoy designing databases and APIs, and the way I learn best is by building things I\'m actually going to use.',
      p2: 'Since March 2026 I\'ve been at NTT DATA as a Rising Software Engineer, working on backend services for public sector and banking clients.',
      p3: 'In my spare time I keep building side projects: a catalogue for books, films and series on PostgreSQL, a web app for the ebooks on my NAS, a player for the films I have on disk, an expense tracker… It\'s where I try out things I don\'t get to touch at work.',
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
      nttDesc: 'I build and maintain Java backend services on public sector and banking projects, working with relational databases, REST APIs and applications deployed in the cloud.',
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
      subtitle: 'Things I\'ve built, mostly for myself',
      viewCode: 'Code',
      viewLive: 'Live',
      medialog: {
        name: 'MediaLog',
        desc: 'A social catalogue for books, films and series, like Letterboxd but for all three. I designed the PostgreSQL schema from scratch and built a Spring Boot API with a React front end on top.',
        highlights: [
          'EAV data model on PostgreSQL, with the design decisions documented',
          'REST API with Spring Boot 4 and Java 21',
          'Versioned SQL migrations and an audit trigger on every table',
          'Web front end in React 19 and TypeScript',
        ],
      },
      ebooks: {
        name: 'Ebooks',
        desc: 'A web app and API for browsing and downloading the ebook library on my NAS. There\'s no database: it scans the folder, reads covers and metadata straight from the files and keeps the index in memory.',
        highlights: [
          'Covers and metadata extracted from the EPUB files themselves',
          'Login against Synology NAS accounts, with local BCrypt users as a fallback',
          'Send any book to a Kindle by email',
          'Library rescanned automatically every few minutes',
        ],
      },
      cinelocal: {
        name: 'CineLocal',
        desc: 'A Netflix-style app for the films and series I keep on disk. It works out what each file is, pulls posters and details from TMDB and plays everything with mpv inside the app window. There\'s an Android version too.',
        highlights: [
          'Recognises films, seasons and episodes from messy file names',
          'TMDB metadata, plus subtitles and audio tracks picked automatically',
          'Resume where you left off, next episode and skip intro',
          'Android app in Kotlin that reads the library over SMB',
        ],
      },
      misgastos: {
        name: 'Mis Gastos',
        desc: 'A personal finance app for Windows and Android built with Kotlin Multiplatform. The data lives in a Google Sheet on my own Drive, with an Apps Script acting as the API, so I can still edit it by hand.',
        highlights: [
          'One codebase for desktop and Android with Compose Multiplatform',
          'Google Sheets and Apps Script as the backend',
          'Works offline and syncs pending changes when it gets a connection',
          'Expenses rated by how necessary they were, budgets and a 12-month view',
        ],
      },
      codepath: {
        name: 'CodePath',
        desc: 'A platform for learning to code. It has interactive lessons in five languages, an in-browser editor, sandboxed code execution and an AI that reviews your exercises.',
        highlights: [
          'Monaco Editor with multi-file support',
          'Remote code execution (Piston / JDoodle)',
          'AI review that checks you used the concept, not just the output',
          'Light/dark theme and progress tracking',
        ],
      },
      thirdsOverlay: {
        name: 'Thirds Overlay',
        desc: 'A small Windows tool that draws a rule-of-thirds grid over the whole screen. It\'s transparent and click-through, so I can frame shots on top of a camera preview, a video or a game.',
        highlights: [
          'Any aspect ratio, from 16:9 to vertical formats',
          'Golden ratio, diagonals and custom grids',
          'Global shortcuts and multi-monitor support',
        ],
      },
    },

    contact: {
      title: 'Contact',
      index: '05',
      subtitle: 'Open to new opportunities',
      text: 'If you want to talk about a role, a project or anything you\'ve seen here, send me an email and I\'ll get back to you.',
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
      tagline: 'Trabajo sobre todo con Java y Spring Boot: APIs, bases de datos y lo que haga falta en el servidor. Fuera del trabajo, me hago las apps que quiero usar.',
      cta: 'Contacta conmigo',
      ctaAlt: 'Ver proyectos',
      status: 'Disponible para oportunidades',
      scroll: 'Baja',
    },

    about: {
      title: 'Sobre mí',
      index: '01',
      p1: 'Soy desarrollador backend y trabajo sobre todo con Java y Spring Boot. Disfruto diseñando bases de datos y APIs, y donde más aprendo es haciendo cosas que de verdad voy a usar.',
      p2: 'Desde marzo de 2026 estoy en NTT DATA como Rising Software Engineer, trabajando en servicios backend para clientes del sector público y de banca.',
      p3: 'En mi tiempo libre sigo haciendo proyectos propios: un catálogo de libros, películas y series sobre PostgreSQL, una web para los ebooks de mi NAS, un reproductor para las pelis que tengo en el disco, una app de gastos… Es donde pruebo cosas que en el trabajo no me tocan.',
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
      nttDesc: 'Desarrollo y mantengo servicios backend en Java en proyectos del sector público y de banca, trabajando con bases de datos relacionales, APIs REST y aplicaciones desplegadas en cloud.',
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
      subtitle: 'Cosas que he hecho, casi todas para uso propio',
      viewCode: 'Código',
      viewLive: 'Ver web',
      medialog: {
        name: 'MediaLog',
        desc: 'Un catálogo social de libros, películas y series, como Letterboxd pero para las tres cosas. Diseñé el esquema en PostgreSQL desde cero y encima monté una API con Spring Boot y un front en React.',
        highlights: [
          'Modelo de datos EAV en PostgreSQL, con las decisiones de diseño documentadas',
          'API REST con Spring Boot 4 y Java 21',
          'Migraciones SQL versionadas y trigger de auditoría en todas las tablas',
          'Front web en React 19 y TypeScript',
        ],
      },
      ebooks: {
        name: 'Ebooks',
        desc: 'Web y API para consultar y descargar la biblioteca de ebooks que tengo en el NAS. No usa base de datos: escanea la carpeta, saca portadas y metadatos de los propios archivos y guarda el índice en memoria.',
        highlights: [
          'Portadas y metadatos leídos directamente de los EPUB',
          'Login con las cuentas del NAS Synology y usuarios locales con BCrypt de respaldo',
          'Envío de cualquier libro al Kindle por email',
          'La biblioteca se reescanea sola cada pocos minutos',
        ],
      },
      cinelocal: {
        name: 'CineLocal',
        desc: 'Una app al estilo Netflix para las películas y series que tengo en el disco. Reconoce qué es cada archivo, trae pósters y fichas de TMDB y lo reproduce todo con mpv dentro de la propia ventana. También tiene versión para Android.',
        highlights: [
          'Reconoce películas, temporadas y episodios aunque los nombres sean un caos',
          'Fichas de TMDB y selección automática de audio y subtítulos',
          'Retoma donde lo dejaste, siguiente episodio y saltar intro',
          'App Android en Kotlin que lee la biblioteca por SMB',
        ],
      },
      misgastos: {
        name: 'Mis Gastos',
        desc: 'App de finanzas personales para Windows y Android hecha con Kotlin Multiplatform. Los datos están en una hoja de Google de mi propio Drive, con un Apps Script haciendo de API, así que la puedo seguir editando a mano.',
        highlights: [
          'Un solo código para escritorio y Android con Compose Multiplatform',
          'Google Sheets y Apps Script como backend',
          'Funciona sin conexión y sincroniza los cambios cuando vuelve la red',
          'Gastos clasificados por lo necesarios que eran, presupuestos y vista de 12 meses',
        ],
      },
      codepath: {
        name: 'CodePath',
        desc: 'Una plataforma para aprender a programar. Tiene lecciones interactivas en cinco lenguajes, un editor en el navegador, ejecución de código en sandbox y una IA que corrige los ejercicios.',
        highlights: [
          'Monaco Editor con soporte multiarchivo',
          'Ejecución remota de código (Piston / JDoodle)',
          'La IA comprueba que has usado el concepto, no solo la salida',
          'Tema claro/oscuro y seguimiento de progreso',
        ],
      },
      thirdsOverlay: {
        name: 'Thirds Overlay',
        desc: 'Una pequeña herramienta para Windows que dibuja la cuadrícula de los tercios encima de toda la pantalla. Es transparente y deja pasar los clics, así que puedo encuadrar sobre el visor de una cámara, un vídeo o un juego.',
        highlights: [
          'Cualquier relación de aspecto, de 16:9 a formatos verticales',
          'Sección áurea, diagonales y cuadrículas a medida',
          'Atajos globales y soporte multimonitor',
        ],
      },
    },

    contact: {
      title: 'Contacto',
      index: '05',
      subtitle: 'Abierto a nuevas oportunidades',
      text: 'Si quieres hablar de un puesto, de un proyecto o de algo que hayas visto por aquí, escríbeme y te contesto.',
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
