export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  image: string;
  link: string;
  year: string;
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
    tags: ["PHP", "SQL", "Tailwind CSS", "Chart.js"],
    image: "/projects/billing-system.jpg",
    link: "https://github.com/DIEGO/inventario-facturacion",
    year: "2025"
  },
  {
    id: "proyecto-medico-iot",
    title: "Teleasistencia Médica IoT",
    description: "Dispositivo de monitoreo basado en ESP32-CAM con transmisión en tiempo real y detección facial asistida para pacientes.",
    longDescription: "Un dispositivo físico integrado que combina microcontroladores ESP32 con procesamiento digital de imágenes. Transmite video de alta definición a un servidor web centralizado y alerta al personal médico mediante visión computacional al detectar anomalías o ausencias del paciente.",
    tags: ["ESP32-CAM", "C++", "Python", "OpenCV", "WebSockets"],
    image: "/projects/medical-iot.jpg",
    link: "https://github.com/DIEGO/medical-iot",
    year: "2024"
  },
  {
    id: "insight-segundo-cerebro",
    title: "Insight: Segundo Cerebro",
    description: "Plataforma web de gestión de conocimiento con notas interconectadas bidireccionalmente y visualización gráfica interactiva.",
    longDescription: "Una aplicación moderna inspirada en Obsidian para investigadores y desarrolladores. Permite organizar ideas y notas en un grafo tridimensional interactivo, soportando Markdown, backlinks automáticos, búsqueda semántica instantánea y temas dinámicos.",
    tags: ["React", "Vite", "TypeScript", "Tailwind CSS", "Framer Motion", "D3.js"],
    image: "/projects/insight-brain.jpg",
    link: "https://github.com/DIEGO/insight-brain",
    year: "2024"
  }
];

export const skillsData: SkillCategory[] = [
  {
    title: "Desarrollo Frontend",
    skills: ["React", "Next.js (App Router)", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite", "HTML5/CSS3"]
  },
  {
    title: "Backend & Bases de Datos",
    skills: ["PHP", "Python (FastAPI)", "C++ / Arduino", "PostgreSQL", "MySQL / SQL Server", "REST APIs", "WebSockets"]
  },
  {
    title: "Hardware & IoT",
    skills: ["ESP32 / Arduino Uno", "ESP32-CAM", "Integración de Sensores", "Procesamiento de Video", "Protocolos MQTT/HTTP"]
  },
  {
    title: "Herramientas & Metodologías",
    skills: ["Git / GitHub", "Docker", "Figma", "Metodologías Ágiles", "CI/CD Básico"]
  }
];

export const experienceData: Experience[] = [
  {
    role: "Desarrollador Full Stack & IoT",
    company: "Freelance",
    duration: "2024 - Presente",
    description: "Diseño y desarrollo de sistemas de software a medida, integración de dispositivos de hardware IoT para automatización y teleasistencia."
  },
  {
    role: "Desarrollador de Software",
    company: "Proyectos de Gestión Comercial",
    duration: "2023 - 2024",
    description: "Lideré la creación y el mantenimiento de sistemas ERP a medida, optimizando los tiempos de procesamiento de inventarios."
  }
];
