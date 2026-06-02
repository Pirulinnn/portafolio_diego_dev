export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  problem: string;
  solution: string;
  tags: string[];
  image: string;
  heroImage: string;
  link: string;
  github: string;
  year: string;
  category: string;
  carousel?: { type: "image" | "video"; url: string }[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  description: string;
}

export const projects: Project[] = [
  {
    id: "inventario-facturacion",
    title: "Inventario & Facturación",
    description: "Sistema web de gestión comercial e inventario en tiempo real con facturación electrónica y reportes financieros automáticos.",
    longDescription: "Un software robusto y eficiente desarrollado para optimizar la cadena de suministro de comercios locales. Permite registrar ventas, generar facturas válidas, administrar múltiples depósitos de stock y emitir análisis de rendimiento mensual con gráficos intuitivos.",
    problem: "Los comercios locales dependían de hojas de cálculo manuales para controlar su inventario y facturación, lo que provocaba errores frecuentes en el registro de stock, facturas duplicadas y una visibilidad financiera nula. El proceso de cierre mensual tomaba días de trabajo manual, generando pérdidas económicas por descontrol de mercadería y dificultando la toma de decisiones estratégicas.",
    solution: "Diseñé e implementé un sistema web integral que centraliza la gestión de inventario y facturación en una plataforma unificada. El sistema procesa las transacciones en tiempo real, genera facturas electrónicas válidas de forma automática y produce dashboards financieros interactivos con Chart.js que permiten visualizar las tendencias de ventas, márgenes de ganancia y rotación de stock al instante. La arquitectura backend en PHP con SQL garantiza consultas optimizadas incluso con volúmenes altos de datos.",
    tags: ["PHP", "SQL", "Tailwind CSS", "Chart.js"],
    image: "/elements/projects/inventario_facturacion/inventario_facturacion.jpeg",
    heroImage: "/elements/projects/inventario_facturacion/inventario_facturacion.jpeg",
    link: "https://github.com/DIEGO/inventario-facturacion",
    github: "https://github.com/DIEGO/inventario-facturacion",
    year: "2025",
    category: "Sistema de Gestión",
    carousel: [
      { type: "image", url: "/elements/projects/inventario_facturacion/inventario_facturacion.jpeg" },
      { type: "image", url: "/elements/projects/inventario_facturacion/Captura de pantalla 2026-05-29 000007.png" },
      { type: "video", url: "/elements/projects/inventario_facturacion/Grabación de pantalla 2026-05-29 001241.webm" }
    ]
  },
  {
    id: "juego-millonario",
    title: "¿Quien quiere ser millonario? (simulador)",
    description: "Simulador interactivo en web del popular programa de concursos, con lógica de dificultad progresiva, comodines funcionales y diseño inmersivo.",
    longDescription: "Una recreación interactiva basada en el popular juego show de televisión. El proyecto implementa un motor de juego completo en el cliente que gestiona el progreso de dificultad, la aleatoriedad de preguntas y el estado de comodines clásicos.",
    problem: "El cliente requería una simulación funcional basada en web del popular programa de concursos, que contara con un sistema de dificultad progresiva, comodines (50/50, consulta a la audiencia) y un mecanismo dinámico de seguimiento de puntuación.",
    solution: "Desarrollé un simulador interactivo utilizando HTML5, CSS3 y JavaScript puro (Vanilla). Diseñé e implementé una lógica robusta de juego, manipulación directa y eficiente del DOM para actualizar el tablero de puntuaciones en tiempo real, gestión de estado limpia para controlar las líneas de vida (comodines) y el flujo de preguntas, y una interfaz de usuario atractiva y responsiva que recrea la estética de suspenso del programa original sin dependencias de frameworks externos.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    image: "/elements/projects/juego_millonario/Captura de pantalla 2026-05-29 002826.png",
    heroImage: "/elements/projects/juego_millonario/Captura de pantalla 2026-05-29 002826.png",
    link: "https://github.com/DIEGO/juego-millonario",
    github: "https://github.com/DIEGO/juego-millonario",
    year: "2026",
    category: "Desarrollo Web (Vanilla)",
    carousel: [
      { type: "image", url: "/elements/projects/juego_millonario/Captura de pantalla 2026-05-29 002826.png" },
      { type: "image", url: "/elements/projects/juego_millonario/Captura de pantalla 2026-05-29 002817.png" },
      { type: "video", url: "/elements/projects/juego_millonario/Grabación de pantalla 2026-05-29 002743.webm" }
    ]
  },
  {
    id: "insight-segundo-cerebro",
    title: "Insight: Segundo Cerebro",
    description: "Plataforma web de gestión de conocimiento con notas interconectadas bidireccionalmente y visualización gráfica interactiva.",
    longDescription: "Una aplicación moderna inspirada en Obsidian para investigadores y desarrolladores. Permite organizar ideas y notas en un grafo tridimensional interactivo, soportando Markdown, backlinks automáticos, búsqueda semántica instantánea y temas dinámicos.",
    problem: "Los investigadores y desarrolladores almacenaban su conocimiento en documentos lineales dispersos (Google Docs, archivos de texto, bookmarks) sin ninguna relación entre sí. La información valiosa se perdía en carpetas olvidadas, imposibilitando descubrir conexiones entre ideas, reutilizar investigaciones previas o construir un corpus de conocimiento que crezca de forma orgánica.",
    solution: "Construí una plataforma web inspirada en la metodología Zettelkasten que permite crear notas interconectadas bidireccionalmente. Cada nota puede enlazarse a otras mediante backlinks automáticos, formando un grafo de conocimiento que se visualiza de forma interactiva con D3.js. Implementé búsqueda semántica instantánea, renderizado de Markdown en tiempo real con Framer Motion para transiciones fluidas, y un sistema de temas dinámicos. La arquitectura React + Vite + TypeScript garantiza una experiencia rápida y extensible.",
    tags: ["React", "Vite", "TypeScript", "Tailwind CSS", "Framer Motion", "D3.js"],
    image: "/elements/projects/insight/insight.png",
    heroImage: "/elements/projects/insight/insight.png",
    link: "https://github.com/DIEGO/insight-brain",
    github: "https://github.com/DIEGO/insight-brain",
    year: "2026",
    category: "Aplicación Web",
    carousel: [
      { type: "image", url: "/elements/projects/insight/insight.png" },
      { type: "image", url: "/elements/projects/insight/Captura de pantalla 2026-05-26 221640.png" },
      { type: "video", url: "/elements/projects/insight/Video Project 2.webm" }
    ]
  }
];

export const skillsData: SkillCategory[] = [
  {
    title: "Desarrollo Frontend",
    skills: ["React", "Next.js (App Router)", "TypeScript", "Tailwind CSS", "GSAP", "Vite", "HTML5/CSS3"]
  },
  {
    title: "Backend & Bases de Datos",
    skills: ["PHP", "Python", "Node.js / Express", "PostgreSQL", "MySQL / SQL Server", "REST APIs", "WebSockets"]
  },
  {
    title: "Herramientas & Metodologías",
    skills: ["Git / GitHub", "Docker", "Figma", "Metodologías Ágiles", "CI/CD Básico"]
  }
];

export const experienceData: Experience[] = [
  {
    role: "Desarrollador Full Stack Web",
    company: "Propiedad Intelectual",
    duration: "2024 - Presente",
    description: "Diseño y desarrollo de sistemas de software a medida, implementando interfaces web dinámicas de alto rendimiento y APIs escalables de extremo a extremo."
  },
  {
    role: "Desarrollador de Software",
    company: "Proyectos de Gestión Comercial",
    duration: "2023 - Presente",
    description: "Lideré la creación y el mantenimiento de sistemas ERP a medida, optimizando los tiempos de procesamiento de inventarios."
  }
];

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const contactInfo: ContactInfo = {
  email: "rodriguezdiego2209@gmail.com",
  phone: "+584248129188",
  location: "Barinas, Venezuela",
};

export const socialLinks: SocialLink[] = [];
