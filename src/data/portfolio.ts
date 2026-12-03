import type {
  AwardItem,
  CareerHorizon,
  CertificationItem,
  HobbyItem,
  ProjectItem,
  SoftSkillReflection,
  StarExample,
  TestimonialItem,
} from '../types';

export const PROFILE = {
  fullName: 'Victor Daniel Rivera Torres',
  shortName: 'Victor Rivera',
  initials: 'VR',
  email: 'victor.rivera@upch.pe',
  phoneDisplay: '+51 937 307 533',
  phoneHref: 'tel:+51937307533',
  githubUrl: 'https://github.com/VictorRiveraT',
  githubHandle: 'VictorRiveraT',
  linkedinUrl: 'https://www.linkedin.com/in/victor-rivera-torres-826889357',
  linkedinConfigured: true,
  spotifyPlaylistUrl:
    'https://open.spotify.com/playlist/37i9dQZF1EprTSGa9haarp?si=26f4a1dbe64c4cd2',
  spotifyEmbedUrl:
    'https://open.spotify.com/embed/playlist/37i9dQZF1EprTSGa9haarp?utm_source=generator&theme=0',
  motto: {
    es: '«El futuro profesional es una construcción constante.»',
    en: '“A professional future is built continuously.”',
  },
  profilePhotoPath: '/images/profile.jpg',
  hasProfilePhoto: true,
  cvEsPath: '/cv/Victor-Rivera-CV-ES.pdf',
  cvEnPath: '/cv/Victor-Rivera-CV-EN.pdf',
  location: {
    es: 'Lima, Perú',
    en: 'Lima, Peru',
  },
  courseTag: {
    es: 'Disponible para oportunidades en ML & Software',
    en: 'Open to ML & Software Engineering roles',
  },
  headline: {
    es: 'Machine Learning & Arquitectura de Software',
    en: 'Machine Learning & Software Architecture',
  },
  targetRole: {
    es: 'Perfil objetivo: ML Engineer & Arquitecto de Software (Junior / Practicante)',
    en: 'Target Role: ML Engineer & Software Architecture (Junior / Intern)',
  },
  heroSummary: {
    es: 'Estudiante de 8.º ciclo de Ingeniería Informática (UPCH) y Licenciado en Economía y Finanzas (UTEL). Construyo modelos de ML desde cero y sistemas distribuidos con microservicios.',
    en: '8th-semester Informatics Engineering student (UPCH) with a degree in Economics & Finance (UTEL). I build ML models from scratch and microservices-based distributed systems.',
  },
  portfolioPurpose: {
    es: 'Recopila mi evolución técnica y profesional en la UPCH —desde investigación en bioinformática e IA hasta arquitecturas contenerizadas— como evidencia para oportunidades en ingeniería de software y machine learning.',
    en: 'Showcases my technical and professional growth at UPCH—from bioinformatics research and AI to containerized architectures—as verifiable evidence for software engineering and ML roles.',
  },
};

export const STATS = [
  {
    value: '8.º',
    label: { es: 'Ciclo', en: 'Semester' },
  },
  {
    value: '10',
    label: { es: 'Proyectos', en: 'Projects' },
  },
  {
    value: '8',
    label: { es: 'Certificaciones', en: 'Certifications' },
  },
  {
    value: '3',
    label: { es: 'Distinciones', en: 'Awards' },
  },
];

export const CAREER_PLAN: CareerHorizon[] = [
  {
    phase: { es: 'Corto Plazo', en: 'Short Term' },
    timeframe: 'Etapa 1',
    title: {
      es: 'Prácticas, Graduación y Primer Rol Dev',
      en: 'Internship, Graduation & First Dev Role',
    },
    description: {
      es: 'Cerrar mi etapa universitaria en la UPCH mientras consolido mi base en desarrollo de software y cloud.',
      en: 'Complete my UPCH degree while building production engineering and cloud foundations.',
    },
    milestones: [
      { category: 'university', label: { es: 'Iniciar prácticas pre-profesionales', en: 'Start pre-professional internship' } },
      { category: 'university', label: { es: 'Graduarme en Ingeniería Informática (UPCH)', en: 'Graduate in Informatics Engineering (UPCH)' } },
      { category: 'university', label: { es: 'Sustentar mi tesis de grado', en: 'Defend undergraduate thesis' } },
      { category: 'work', label: { es: 'Conseguir empleo como programador', en: 'Land a Software Developer role' } },
      { category: 'cert', label: { es: 'AWS Certified Developer – Associate', en: 'AWS Certified Developer – Associate' } },
    ],
  },
  {
    phase: { es: 'Mediano Plazo', en: 'Medium Term' },
    timeframe: 'Etapa 2',
    title: {
      es: 'Arquitectura Cloud, TOGAF y Líder Técnico',
      en: 'Cloud Architecture, TOGAF & Tech Lead',
    },
    description: {
      es: 'Escalar hacia el diseño de sistemas distribuidos en la nube y liderazgo técnico de equipos.',
      en: 'Scale into distributed cloud architecture and technical team leadership.',
    },
    milestones: [
      { category: 'cert', label: { es: 'AWS Certified Solutions Architect – Associate', en: 'AWS Certified Solutions Architect – Associate' } },
      { category: 'work', label: { es: 'Conseguir empleo como Líder Técnico (Tech Lead)', en: 'Step into a Tech Lead role' } },
      { category: 'cert', label: { es: 'TOGAF® Enterprise Architecture Practitioner', en: 'TOGAF® Enterprise Architecture Practitioner' } },
      { category: 'cert', label: { es: 'AWS Certified Solutions Architect – Professional', en: 'AWS Certified Solutions Architect – Professional' } },
    ],
  },
  {
    phase: { es: 'Largo Plazo', en: 'Long Term' },
    timeframe: 'Etapa 3',
    title: {
      es: 'Arquitecto de Soluciones, Empresarial y PhD',
      en: 'Solutions & Enterprise Architect + PhD',
    },
    description: {
      es: 'Especializarme al más alto nivel en arquitectura de software y empresarial sin dejar de aprender.',
      en: 'Specialize at the highest level in software and enterprise architecture with continuous growth.',
    },
    milestones: [
      { category: 'work', label: { es: 'Conseguir empleo como Arquitecto de Soluciones', en: 'Work as a Solutions Architect' } },
      { category: 'cert', label: { es: 'TOGAF® Business Architecture Foundation', en: 'TOGAF® Business Architecture Foundation' } },
      { category: 'grad', label: { es: 'Diplomado en Arquitectura de Software', en: 'Graduate Diploma in Software Architecture' } },
      { category: 'work', label: { es: 'Conseguir empleo como Arquitecto Empresarial', en: 'Grow into an Enterprise Architect role' } },
      { category: 'grad', label: { es: 'PhD en Arquitectura de Software y crecimiento continuo', en: 'PhD in Software Architecture & lifelong growth' } },
    ],
  },
];

export const HOBBIES: HobbyItem[] = [
  {
    id: 'music-tech',
    icon: 'music',
    title: { es: 'Música & Código', en: 'Music & Code' },
    description: {
      es: 'Streaming propio y composición algorítmica.',
      en: 'Self-hosted streaming and algorithmic composition.',
    },
  },
  {
    id: 'prototyping',
    icon: 'cpu',
    title: { es: 'Prototipado 3D / IoT', en: '3D / IoT Prototyping' },
    description: {
      es: 'Modelado CAD, sensores y hardware útil.',
      en: 'CAD modeling, sensors, and practical hardware.',
    },
  },
  {
    id: 'econ-reading',
    icon: 'book',
    title: { es: 'Economía y Tech', en: 'Economics & Tech' },
    description: {
      es: 'Lectura sobre mercados, finanzas e IA.',
      en: 'Reading on markets, finance, and AI.',
    },
  },
  {
    id: 'education',
    icon: 'users',
    title: { es: 'Divulgación IA', en: 'AI Outreach' },
    description: {
      es: 'Talleres voluntarios de informática y educación.',
      en: 'Volunteer workshops on computing and education.',
    },
  },
];

export const EDUCATION = [
  {
    degree: {
      es: 'Grado en Ingeniería Informática (8.º ciclo)',
      en: "Bachelor's in Informatics Engineering (8th sem.)",
    },
    institution: {
      es: 'Universidad Peruana Cayetano Heredia (UPCH)',
      en: 'Cayetano Heredia Peruvian University (UPCH)',
    },
    period: '2023 – Presente',
    periodEn: '2023 – Present',
    details: {
      es: 'Machine Learning, Deep Learning, Arquitectura de Software y Seguridad.',
      en: 'Machine Learning, Deep Learning, Software Architecture, and Security.',
    },
  },
  {
    degree: {
      es: 'Licenciatura en Economía y Finanzas',
      en: "Bachelor's in Economics and Finance",
    },
    institution: {
      es: 'Universidad Tecnológica Latinoamericana en Línea (UTEL)',
      en: 'Latin American Technological University Online (UTEL)',
    },
    period: '2022 – 2024',
    periodEn: '2022 – 2024',
    details: {
      es: 'Análisis cuantitativo, finanzas y evaluación de proyectos.',
      en: 'Quantitative analysis, finance, and project evaluation.',
    },
  },
];

export const EXPERIENCE = [
  {
    role: {
      es: 'Asistente de Investigación — Laboratorio de Bioinformática',
      en: 'Research Assistant — Bioinformatics Laboratory',
    },
    organization: {
      es: 'LID · Universidad Peruana Cayetano Heredia (UPCH)',
      en: 'LID · Cayetano Heredia Peruvian University (UPCH)',
    },
    period: '2024 – 2025',
    summary: {
      es: 'Apoyo en investigación científica interdisciplinaria, procesamiento computacional y análisis de datos en bioinformática.',
      en: 'Supported interdisciplinary scientific research, computational workflows, and bioinformatics data analysis.',
    },
  },
];

export const TECH_STACK = [
  {
    group: { es: 'Lenguajes', en: 'Languages' },
    items: ['Python', 'C#', 'TypeScript', 'JavaScript', 'C++', 'SQL'],
  },
  {
    group: { es: 'ML & NLP', en: 'ML & NLP' },
    items: ['PyTorch', 'Transformers', 'BERT', 'BPE', 'NumPy', 'SacreBLEU / COMET', 'Web Scraping'],
  },
  {
    group: { es: 'Backend & Arquitectura', en: 'Backend & Architecture' },
    items: ['.NET 8', 'Node.js', 'Express', 'Flask', 'Nginx Gateway', 'RabbitMQ', 'PostgreSQL', 'JWT / RBAC'],
  },
  {
    group: { es: 'Frontend, Cloud & Sistemas', en: 'Frontend, Cloud & Systems' },
    items: ['React', 'TanStack Start', 'Tailwind CSS', 'Docker', 'AWS', 'Render', 'ANTLR4', 'PlatformIO', 'Node-RED'],
  },
];

export const LANGUAGES = [
  {
    name: { es: 'Español', en: 'Spanish' },
    level: { es: 'Nativo', en: 'Native' },
    percent: 100,
  },
  {
    name: { es: 'Inglés', en: 'English' },
    level: { es: 'Avanzado (C2)', en: 'Advanced (C2)' },
    percent: 96,
  },
  {
    name: { es: 'Portugués', en: 'Portuguese' },
    level: { es: 'Avanzado (C1)', en: 'Advanced (C1)' },
    percent: 88,
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'huawei-seeds',
    title: 'Seeds for the Future Program — Certificate of Completion',
    issuer: 'Huawei Perú',
    platform: 'Huawei Global Flagship',
    year: '2026',
    category: 'cloud-arch',
    skills: ['ICT Leadership', '5G & Cloud', 'AI & Digital Transformation'],
  },
  {
    id: 'ml-spec',
    title: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI & Stanford Online',
    platform: 'Coursera',
    year: '2026',
    category: 'ai-ml',
    skills: ['Supervised ML', 'Unsupervised ML', 'Recommender Systems'],
  },
  {
    id: 'dl-spec',
    title: 'Deep Learning Specialization',
    issuer: 'DeepLearning.AI (Andrew Ng)',
    platform: 'Coursera',
    year: '2026',
    category: 'ai-ml',
    skills: ['Neural Networks', 'CNNs', 'Transformers'],
  },
  {
    id: 'ibm-ai',
    title: 'AI Engineering Professional Certificate',
    issuer: 'IBM',
    platform: 'Coursera',
    year: '2026',
    category: 'ai-ml',
    skills: ['PyTorch', 'Deep Learning', 'LLMs'],
  },
  {
    id: 'alberta-arch',
    title: 'Software Design and Architecture Specialization',
    issuer: 'University of Alberta',
    platform: 'Coursera',
    year: '2026',
    category: 'cloud-arch',
    skills: ['Design Patterns', 'OO Design', 'SOA'],
  },
  {
    id: 'google-data',
    title: 'Data Analytics Professional Certificate',
    issuer: 'Google',
    platform: 'Coursera',
    year: '2026',
    category: 'data-agile',
    skills: ['SQL', 'Data Analysis', 'Visualization'],
  },
  {
    id: 'aws-cp',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    year: '2025',
    category: 'cloud-arch',
    skills: ['AWS Core', 'Cloud Security', 'Architecture'],
  },
  {
    id: 'scrum-sfpc',
    title: 'Scrum Foundation Professional Certificate',
    issuer: 'CertiProf',
    year: '2023',
    category: 'data-agile',
    skills: ['Scrum', 'Agile Delivery'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'glaciagua',
    title: {
      es: 'GlaciAgua — Alerta Temprana DAR (Hackatón FACI)',
      en: 'GlaciAgua — Acid Rock Drainage Early Warning (FACI Hackathon)',
    },
    course: {
      es: 'Hackatón FACI UPCH · Reto 4',
      en: 'UPCH FACI Hackathon · Challenge 4',
    },
    term: '2026-2',
    category: 'architecture',
    featured: true,
    role: {
      es: 'Arquitectura, Microservicios y ML',
      en: 'Architecture, Microservices & ML',
    },
    teamSize: 4,
    tagline: {
      es: 'PWA offline-first bilingüe (Español/Quechua) + microservicios y Random Forest para alerta hídrica en Áncash.',
      en: 'Offline-first Spanish/Quechua PWA + microservices & Random Forest for water-risk alerts in Cordillera Blanca.',
    },
    summary: {
      es: 'Sistema de Alerta Temprana Comunitaria de Drenaje Ácido de Roca (DAR) y metales pesados en la Cordillera Blanca (Huaraz, Áncash), desarrollado para la Hackatón FACI UPCH 2026. Conecta datos hidroquímicos y modelos predictivos de ML con decisiones comunitarias en español y quechua Áncash.',
      en: 'Community Early Warning System for Acid Rock Drainage (DAR) and heavy metals in Peru’s Cordillera Blanca (Huaraz, Áncash), built for UPCH FACI Hackathon 2026. Connects hydrochemical datasets and ML risk prediction with bilingual Spanish/Quechua community action.',
    },
    highlights: {
      es: [
        'Frontend PWA offline-first (React 19, Leaflet, IndexedDB/Service Worker) en Español y Quechua Áncash (156 claves + audio) y generador automático de oficios para JASS/ALA.',
        'Microservicio ML en FastAPI + scikit-learn con Random Forest Regressor (300 árboles, GroupKFold espacial) para predecir pH e incertidumbre (± σ) sobre 26 cuencas peruanas.',
        'Backend FastAPI + SQLite (WAL) con autenticación por roles, exportación GeoJSON RFC 7946, alertas por correo y despliegue contenerizado en producción (glaciagua.lat).',
      ],
      en: [
        'Offline-first PWA (React 19, Leaflet, IndexedDB/Service Worker) in Spanish & Ancash Quechua (156 keys + audio) with automated official letter generation for local water boards.',
        'FastAPI + scikit-learn ML microservice running a 300-tree Random Forest Regressor (spatial GroupKFold CV) predicting outlet pH and uncertainty (± σ) across 26 Peruvian basins.',
        'FastAPI + SQLite (WAL) core backend with role-based auth, RFC 7946 GeoJSON export, email alerts, and containerized production deployment at glaciagua.lat.',
      ],
    },
    metrics: {
      es: 'En producción (glaciagua.lat) · Español/Quechua · Random Forest · 26 cuencas',
      en: 'Live at glaciagua.lat · Spanish/Quechua · Random Forest · 26 basins',
    },
    languages: ['TypeScript', 'Python'],
    stack: ['React 19', 'FastAPI', 'scikit-learn', 'Leaflet', 'Tailwind CSS', 'Docker', 'Nginx', 'SQLite', 'PWA'],
    githubUrl: 'https://github.com/VictorRiveraT/GlaciAgua',
    liveUrl: 'https://glaciagua.lat',
    diagramType: 'microservices',
  },
  {
    id: 'bioasset',
    title: {
      es: 'Bioasset — Equipos Biomédicos',
      en: 'Bioasset — Biomedical Equipment Platform',
    },
    course: {
      es: 'Proyectos de Ingeniería 2',
      en: 'Engineering Projects 2',
    },
    term: '2026-2',
    category: 'architecture',
    featured: true,
    role: {
      es: 'Arquitecto y Full-Stack',
      en: 'Architect & Full-Stack Dev',
    },
    teamSize: 2,
    tagline: {
      es: 'Microservicios para gestión y trazabilidad de equipos biomédicos de la Clínica CREO.',
      en: 'Microservices platform for biomedical equipment management at Clínica CREO.',
    },
    summary: {
      es: 'Plataforma web distribuida para la gestión integral y trazabilidad de equipos biomédicos de la Clínica CREO. Diseñada sobre microservicios en .NET 8 (C#) contenerizados con Docker y orquestados por un API Gateway en Nginx, con frontend SSR en React y TanStack Start.',
      en: 'Distributed web platform for managing and tracing biomedical equipment at Clínica CREO, built on containerized .NET 8 (C#) microservices behind an Nginx API Gateway with a React + TanStack Start SSR frontend.',
    },
    highlights: {
      es: [
        'Microservicios en .NET 8 (C#) con mensajería asíncrona mediante RabbitMQ.',
        'Autenticación JWT y control de acceso por roles y sedes (RBAC).',
        'Escaneo rápido de equipos vía códigos QR y alertas automáticas con SendGrid.',
      ],
      en: [
        'Decoupled .NET 8 (C#) microservices with RabbitMQ async messaging.',
        'JWT authentication and role/location-based access control (RBAC).',
        'QR code equipment lookup and automated email alerts via SendGrid.',
      ],
    },
    metrics: {
      es: 'Clínica CREO · .NET 8 · RabbitMQ · Nginx Gateway · QR + RBAC',
      en: 'Clínica CREO · .NET 8 · RabbitMQ · Nginx Gateway · QR + RBAC',
    },
    languages: ['C#', 'TypeScript'],
    stack: ['.NET 8', 'React', 'TanStack Start', 'Tailwind CSS', 'Docker', 'Nginx', 'RabbitMQ', 'JWT / RBAC', 'SendGrid'],
    githubUrl: 'https://github.com/VictorRiveraT/CREO-Bioasset',
    screenshotUrl: '/images/bioasset.png',
    diagramType: 'microservices',
  },
  {
    id: 'transformer-translator',
    title: {
      es: 'Traductor EN→ES (Transformer)',
      en: 'EN→ES Translator (Transformer)',
    },
    course: {
      es: 'Tópicos Avanzados en ML',
      en: 'Advanced Topics in ML',
    },
    term: '2026-2',
    category: 'ml',
    featured: true,
    role: {
      es: 'ML / NLP Engineer',
      en: 'ML / NLP Engineer',
    },
    teamSize: 3,
    tagline: {
      es: 'Transformer encoder-decoder y tokenizador BPE entrenados 100% desde cero en GPU.',
      en: 'Encoder-decoder Transformer and custom BPE tokenizer trained 100% from scratch on GPU.',
    },
    summary: {
      es: 'Traductor automático inglés–español basado en un Transformer encoder-decoder entrenado desde cero sin pesos ni tokenizadores preentrenados, abarcando curación de corpus, entrenamiento en GPU con precisión mixta y evaluación rigurosa.',
      en: 'English-to-Spanish neural machine translator powered by a from-scratch encoder-decoder Transformer without pre-trained weights or tokenizers, covering corpus curation, mixed-precision GPU training, and metric evaluation.',
    },
    highlights: {
      es: [
        'Limpieza y deduplicación de OPUS-100 y Europarl sin solapamiento entre splits.',
        'Tokenizador BPE propio entrenado exclusivamente con datos de entrenamiento.',
        'Entrenamiento GPU con mixed precision, warmup, label smoothing y beam search.',
      ],
      en: [
        'Cleaned and deduplicated OPUS-100 and Europarl with zero-leakage splits.',
        'Custom BPE tokenizer trained strictly on training data.',
        'GPU training with mixed precision, warmup, label smoothing, and beam search.',
      ],
    },
    metrics: {
      es: 'Evaluado con BLEU, SacreBLEU chrF y COMET · 100% desde cero',
      en: 'Evaluated with BLEU, SacreBLEU chrF & COMET · 100% from scratch',
    },
    languages: ['Python'],
    stack: ['PyTorch', 'Transformer', 'BPE', 'Mixed Precision', 'Beam Search', 'SacreBLEU', 'COMET'],
    screenshotUrl: '/images/traductor.png',
    diagramType: 'transformer',
  },
  {
    id: 'hiraoka-plm',
    title: {
      es: 'Portal PLM — Hiraoka Services',
      en: 'PLM Portal — Hiraoka Services',
    },
    course: {
      es: 'Ingeniería de Software',
      en: 'Software Engineering',
    },
    term: '2026-1',
    category: 'architecture',
    featured: true,
    role: {
      es: 'Scrum Master y Backend Dev',
      en: 'Scrum Master & Backend Dev',
    },
    teamSize: 5,
    tagline: {
      es: 'Portal web post-venta con microservicios para seguimiento de reparaciones de Importaciones Hiraoka.',
      en: 'After-sales web portal with microservices for repair tracking at Importaciones Hiraoka.',
    },
    summary: {
      es: 'Portal web post-venta para el seguimiento de reparaciones de Importaciones Hiraoka, desarrollado como Scrum Master y desarrollador en equipo de 5 con microservicios en Node.js y Express, PostgreSQL, Docker y Nginx.',
      en: 'After-sales repair tracking portal for Importaciones Hiraoka built as Scrum Master and developer in a 5-person team using Node.js/Express microservices, PostgreSQL, Docker, Nginx, and RBAC.',
    },
    highlights: {
      es: [
        'Coordinación de sprints, backlog e integración como Scrum Master (equipo de 5).',
        'Microservicios contenerizados en Docker detrás de Nginx con JWT y RBAC.',
        'Notificaciones automáticas por correo mediante SendGrid.',
      ],
      en: [
        'Led sprint planning, backlog management, and integration as Scrum Master (team of 5).',
        'Dockerized microservices routed via Nginx with JWT authentication and RBAC.',
        'Automated email notifications powered by SendGrid.',
      ],
    },
    metrics: {
      es: 'Scrum Master (Equipo de 5) · Microservicios Node.js + PostgreSQL',
      en: 'Scrum Master (Team of 5) · Node.js + PostgreSQL Microservices',
    },
    languages: ['JavaScript', 'SQL'],
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Docker', 'Nginx', 'JWT / RBAC', 'SendGrid', 'Scrum'],
    githubUrl: 'https://github.com/VictorRiveraT/Hiraoka-Services-Portal-PLM',
    screenshotUrl: '/images/hiraoka.png',
    diagramType: 'plm',
  },
  {
    id: 'safefry',
    title: {
      es: 'Safefry — Prototipo IoT (ODS 3)',
      en: 'Safefry — IoT Prototype (SDG 3)',
    },
    course: {
      es: 'Proyectos de Ingeniería 1',
      en: 'Engineering Projects 1',
    },
    term: '2025-2',
    category: 'systems',
    role: {
      es: 'Diseño Mecánico 3D y Firmware',
      en: '3D Mechanical Design & Firmware',
    },
    teamSize: 5,
    tagline: {
      es: 'Dispositivo portátil con sensores y dashboard IoT para evaluar aceite reutilizado.',
      en: 'Portable sensor-based device with IoT dashboard to evaluate reused cooking oil.',
    },
    summary: {
      es: 'Prototipo portátil y de bajo costo alineado al ODS 3 que evalúa si un aceite de cocina reutilizado es apto mediante un sensor capacitivo y uno de turbidez, integrando pantalla LCD, diseño 3D en Onshape y dashboard IoT.',
      en: 'Low-cost portable prototype aligned with SDG 3 that evaluates used cooking oil safety via capacitive and turbidity sensors, custom 3D enclosure in Onshape, LCD interface, and a Node-RED IoT dashboard.',
    },
    highlights: {
      es: [
        'Responsable del diseño mecánico y modelado 3D del prototipo físico en Onshape.',
        'Firmware en C++ (PlatformIO) para procesar lecturas de sensores y pantalla LCD.',
        'Visualización en tiempo real mediante dashboard IoT en Node-RED.',
      ],
      en: [
        'Led mechanical design and 3D CAD prototyping in Onshape.',
        'C++ firmware (PlatformIO) handling capacitive/turbidity sensors and LCD UI.',
        'Real-time monitoring dashboard implemented in Node-RED.',
      ],
    },
    metrics: {
      es: 'ODS 3 Salud y Bienestar · Hardware + C++ + IoT Node-RED',
      en: 'SDG 3 Health & Well-being · Hardware + C++ + Node-RED IoT',
    },
    languages: ['C++'],
    stack: ['PlatformIO', 'Onshape 3D', 'Node-RED', 'IoT', 'Sensores'],
    githubUrl: 'https://github.com/VictorRiveraT/Proyectos-de-Ingenier-a-1',
    diagramType: 'iot',
  },
  {
    id: 'student-dropout',
    title: {
      es: 'Predicción de Deserción Estudiantil',
      en: 'Student Dropout Prediction',
    },
    course: {
      es: 'Métodos Numéricos y Opt. para ML',
      en: 'Numerical Methods & Opt. for ML',
    },
    term: '2026-1',
    category: 'ml',
    role: {
      es: 'ML Algorithms Developer',
      en: 'ML Algorithms Developer',
    },
    teamSize: 3,
    tagline: {
      es: 'Regresión Logística, KNN y Árboles desde cero sin scikit-learn (89.7% accuracy).',
      en: 'Logistic Regression, KNN, and Decision Trees from scratch without scikit-learn (89.7% acc).',
    },
    summary: {
      es: 'Sistema de alerta temprana para predecir riesgo de deserción sobre datos de más de 4,000 estudiantes universitarios, implementando desde cero Regresión Logística, KNN y Árbol de Decisión sin scikit-learn.',
      en: 'Early warning system predicting dropout risk across 4,000+ university students by implementing Logistic Regression, KNN, and Decision Trees entirely from scratch without scikit-learn.',
    },
    highlights: {
      es: [
        'Implementación matemática propia de 3 clasificadores sin usar scikit-learn.',
        'Regresión Logística alcanzó 89.7% de accuracy y 0.92 F1-score (5-fold CV).',
        'Aplicado como sistema de alerta temprana para estudiantes en riesgo.',
      ],
      en: [
        'Built 3 classifiers from first principles without scikit-learn.',
        'Logistic Regression reached 89.7% accuracy and 0.92 F1-score (5-fold CV).',
        'Applied as an early warning system to flag high-risk students.',
      ],
    },
    metrics: {
      es: '89.7% Accuracy · 0.92 F1-Score · 5-Fold CV · +4,000 registros',
      en: '89.7% Accuracy · 0.92 F1-Score · 5-Fold CV · 4,000+ records',
    },
    languages: ['Python'],
    stack: ['NumPy', 'Regresión Logística', 'KNN', 'Árbol de Decisión', '5-Fold CV'],
    githubUrl: 'https://github.com/VictorRiveraT/Prediccion-de-Desercion-de-Estudiantes-Universitarios',
    diagramType: 'ml-scratch',
  },
  {
    id: 'upch-theses-bert',
    title: {
      es: 'Clasificador de Tesis UPCH (BERT)',
      en: 'UPCH Theses Classifier (BERT)',
    },
    course: {
      es: 'Introducción a Machine Learning',
      en: 'Introduction to Machine Learning',
    },
    term: '2025-1',
    category: 'ml',
    role: {
      es: 'Data & ML Engineer',
      en: 'Data & ML Engineer',
    },
    teamSize: 3,
    tagline: {
      es: 'Web scraping de ~8,700 tesis y fine-tuning de BERT en español (98% accuracy).',
      en: 'Scraped ~8,700 UPCH theses and fine-tuned Spanish BERT achieving 98% accuracy.',
    },
    summary: {
      es: 'Clasificación automática de tesis de la UPCH en 8 facultades a partir de su título y resumen, construyendo el dataset propio mediante web scraping y comparando TF-IDF + Regresión Logística frente a BERT en español.',
      en: 'Automatic classification of UPCH theses across 8 faculties from title and abstract, combining a custom-scraped dataset with a TF-IDF vs. fine-tuned Spanish BERT benchmark.',
    },
    highlights: {
      es: [
        'Dataset construido desde cero con ~8,700 tesis scrapeadas en 8 facultades.',
        'TF-IDF + Regresión Logística logró 94% de accuracy (0.79 F1 macro).',
        'Fine-tuning de BERT en español elevó resultados a 98% accuracy y 0.88 F1 macro.',
      ],
      en: [
        'Custom dataset of ~8,700 scraped thesis records across 8 faculties.',
        'TF-IDF + Logistic Regression baseline hit 94% accuracy (0.79 macro F1).',
        'Fine-tuned Spanish BERT raised performance to 98% accuracy and 0.88 macro F1.',
      ],
    },
    metrics: {
      es: '98% Accuracy · 0.88 F1 Macro · ~8,700 tesis · 8 facultades',
      en: '98% Accuracy · 0.88 Macro F1 · ~8,700 theses · 8 faculties',
    },
    languages: ['Python'],
    stack: ['PyTorch', 'BERT', 'TF-IDF', 'Web Scraping', 'NLP'],
    diagramType: 'bert',
  },
  {
    id: 'lemonade',
    title: {
      es: 'Lemonade — Streaming Musical',
      en: 'Lemonade — Music Streaming',
    },
    course: {
      es: 'Comunicación de Datos y Redes',
      en: 'Data Communications & Networks',
    },
    term: '2025-1',
    category: 'architecture',
    role: {
      es: 'Full-Stack & Redes',
      en: 'Full-Stack & Networking',
    },
    teamSize: 2,
    tagline: {
      es: 'Streaming on-demand con Airsonic, Docker Compose, React y estudio HLS/DASH.',
      en: 'On-demand music streaming via Airsonic, Docker Compose, React, and HLS/DASH study.',
    },
    summary: {
      es: 'Plataforma de streaming musical on-demand basada en Airsonic y contenedores Docker Compose, con frontend en React + Tailwind que consume la API Subsonic y análisis comparativo de protocolos HLS y MPEG-DASH.',
      en: 'On-demand music streaming platform built on Airsonic and Docker Compose with a React + Tailwind frontend consuming the Subsonic API and an HLS vs. MPEG-DASH protocol evaluation.',
    },
    highlights: {
      es: [
        'Login, búsqueda de canciones, playlists personalizadas y reproducción on-demand.',
        'Despliegue reproducible con Docker Compose + API Subsonic.',
        'Investigación técnica comparativa de HLS, MPEG-DASH y soluciones open source.',
      ],
      en: [
        'User login, song search, custom playlists, and on-demand library playback.',
        'Reproducible Docker Compose setup consuming the Subsonic API.',
        'Comparative technical study of HLS, MPEG-DASH, and open-source stacks.',
      ],
    },
    metrics: {
      es: 'Airsonic + Subsonic API · Docker Compose · HLS / MPEG-DASH',
      en: 'Airsonic + Subsonic API · Docker Compose · HLS / MPEG-DASH',
    },
    languages: ['JavaScript'],
    stack: ['React', 'Tailwind CSS', 'Docker Compose', 'Airsonic', 'Subsonic API', 'HLS / DASH'],
    diagramType: 'streaming',
  },
  {
    id: 'blockchain-sim',
    title: {
      es: 'Simulación — Blockchain',
      en: 'Blockchain Simulator',
    },
    course: {
      es: 'Criptografía y Seguridad',
      en: 'Cryptography & Security',
    },
    term: '2025-2',
    category: 'systems',
    role: {
      es: 'Backend & Criptografía',
      en: 'Backend & Cryptography',
    },
    teamSize: 5,
    tagline: {
      es: 'Simulador con ECDSA SECP256k1, SHA-256, Proof of Work y WebSockets en Render.',
      en: 'Live simulator with ECDSA SECP256k1, SHA-256, Proof of Work, and WebSockets on Render.',
    },
    summary: {
      es: 'Simulador funcional de blockchain con generación de identidades criptográficas, firma/verificación de transacciones (ECDSA SECP256k1 y SHA-256), mempool y minado Proof of Work con actualizaciones en tiempo real.',
      en: 'Functional blockchain simulator implementing cryptographic identities, transaction signing/verification (ECDSA SECP256k1 & SHA-256), mempool, Proof of Work mining, and real-time WebSocket updates.',
    },
    highlights: {
      es: [
        'Firma y verificación criptográfica con ECDSA (SECP256k1) y SHA-256.',
        'API REST en Flask, persistencia en SQLite y tiempo real con Socket.IO.',
        'Interfaz web en JavaScript desplegada en Render.',
      ],
      en: [
        'Cryptographic signing and verification with ECDSA (SECP256k1) and SHA-256.',
        'Flask REST API, SQLite persistence, and real-time updates via Socket.IO.',
        'Interactive JavaScript frontend deployed on Render.',
      ],
    },
    metrics: {
      es: 'ECDSA SECP256k1 · Proof of Work · Socket.IO · Render',
      en: 'ECDSA SECP256k1 · Proof of Work · Socket.IO · Render',
    },
    languages: ['Python', 'JavaScript', 'SQL'],
    stack: ['Flask', 'ECDSA', 'SHA-256', 'SQLite', 'Socket.IO', 'Render'],
    githubUrl: 'https://github.com/VictorRiveraT/Simulaci-n-Blockchain',
    diagramType: 'blockchain',
  },
  {
    id: 'algoritmia',
    title: {
      es: 'Algoritmia — Lenguaje Musical',
      en: 'Algoritmia — Music DSL',
    },
    course: {
      es: 'Implementación de Lenguajes',
      en: 'Programming Languages Impl.',
    },
    term: '2025-2',
    category: 'systems',
    role: {
      es: 'Intérprete y Web App',
      en: 'Interpreter & Web App',
    },
    teamSize: 5,
    tagline: {
      es: 'Lenguaje para composición musical con ANTLR4 que genera partituras y audio.',
      en: 'Music composition language with ANTLR4 generating sheet music and playable audio.',
    },
    summary: {
      es: 'Lenguaje de programación para composición musical respaldado por un intérprete en Python y ANTLR4 que genera partituras y pistas de audio desde una aplicación web en Flask desplegada con Docker en Render.',
      en: 'Programming language for music composition powered by a Python + ANTLR4 interpreter generating sheet music and audio through a Dockerized Flask web app deployed on Render.',
    },
    highlights: {
      es: [
        'Gramática formal e intérprete ejecutable en Python y ANTLR4.',
        'Generación automatizada de partituras y síntesis de audio.',
        'Aplicación web en Flask empaquetada con Docker y desplegada en Render.',
      ],
      en: [
        'Formal grammar and interpreter implemented with Python and ANTLR4.',
        'Automated sheet music generation and audio synthesis.',
        'Dockerized Flask web app deployed on Render.',
      ],
    },
    metrics: {
      es: 'ANTLR4 + Python · Partituras y Audio · Docker en Render',
      en: 'ANTLR4 + Python · Sheet Music & Audio · Docker on Render',
    },
    languages: ['Python', 'ANTLR4'],
    stack: ['Flask', 'Docker', 'Render', 'Compiladores'],
    githubUrl: 'https://github.com/VictorRiveraT/Simulaci-n-Algoritmia',
    diagramType: 'compiler',
  },
];

export const SOFT_SKILLS_INTRO = {
  es: 'Más allá del código, el trabajo en equipos multidisciplinarios, investigación científica y liderazgo ágil ha consolidado mis habilidades interpersonales clave.',
  en: 'Beyond code, multidisciplinary teams, research lab work, and agile leadership have strengthened my core interpersonal skills.',
};

export const SOFT_SKILLS: SoftSkillReflection[] = [
  {
    id: 'leadership',
    icon: 'users',
    name: { es: 'Liderazgo y Trabajo en Equipo', en: 'Leadership & Teamwork' },
    reflection: {
      es: 'Coordinación de equipos de 2 a 5 personas con comunicación clara, seguimiento ágil y resolución rápida de bloqueos.',
      en: 'Coordinating 2–5 person teams with clear communication, agile tracking, and fast blocker resolution.',
    },
  },
  {
    id: 'adaptability',
    icon: 'compass',
    name: { es: 'Adaptabilidad', en: 'Adaptability' },
    reflection: {
      es: 'Aprendizaje rápido entre dominios distintos: microservicios, Transformers, CAD 3D y bioinformática.',
      en: 'Fast ramp-up across distinct domains: microservices, Transformers, 3D CAD, and bioinformatics.',
    },
  },
  {
    id: 'organization',
    icon: 'clock',
    name: { es: 'Organización y Gestión del Tiempo', en: 'Organization & Time Management' },
    reflection: {
      es: 'Equilibrio entre dos carreras (UPCH y UTEL), laboratorio de investigación, proyectos complejos y 7 certificaciones.',
      en: 'Balancing two degrees (UPCH & UTEL), lab research, complex projects, and 7 certifications.',
    },
  },
  {
    id: 'dedication',
    icon: 'sparkles',
    name: { es: 'Entrega y Comunicación', en: 'Commitment & Communication' },
    reflection: {
      es: 'Capacidad para explicar soluciones técnicas con claridad en concursos internacionales y talleres educativos.',
      en: 'Translating technical solutions clearly for international competitions and community workshops.',
    },
  },
];

export const STAR_EXAMPLES: StarExample[] = [
  {
    id: 'star-scrum',
    shortLabel: {
      es: 'Scrum Master · Portal PLM',
      en: 'Scrum Master · PLM Portal',
    },
    competency: {
      es: 'Liderazgo Ágil y Gestión del Tiempo',
      en: 'Agile Leadership & Time Management',
    },
    contextTitle: {
      es: 'Portal PLM — Hiraoka Services (Equipo de 5)',
      en: 'PLM Portal — Hiraoka Services (Team of 5)',
    },
    situation: {
      es: 'Debíamos construir un portal post-venta basado en microservicios en un ciclo académico ajustado con dependencias simultáneas entre servicios.',
      en: 'We had to build a microservices-based after-sales portal in one tight semester with interdependent services.',
    },
    task: {
      es: 'Asumí el rol de Scrum Master y desarrollador para mantener el ritmo de entrega sin cuellos de botella de integración.',
      en: 'Acted as Scrum Master and developer to keep delivery on track without integration bottlenecks.',
    },
    action: {
      es: 'Organicé sprints cortos, definí contratos de API tempranos (Node.js, PostgreSQL, Nginx), hice seguimiento continuo y apoyé la contenerización con Docker.',
      en: 'Ran short sprints, aligned API contracts early (Node.js, PostgreSQL, Nginx), unblocked teammates, and supported Docker setup.',
    },
    result: {
      es: 'Entregamos el portal completo con JWT, RBAC y notificaciones a tiempo, fortaleciendo la cohesión del equipo.',
      en: 'Delivered the full portal with JWT, RBAC, and notifications on schedule while strengthening team cohesion.',
    },
  },
  {
    id: 'star-safefry',
    shortLabel: {
      es: 'Adaptabilidad · Safefry IoT',
      en: 'Adaptability · Safefry IoT',
    },
    competency: {
      es: 'Adaptabilidad y Trabajo Multidisciplinario',
      en: 'Adaptability & Multidisciplinary Teamwork',
    },
    contextTitle: {
      es: 'Prototipo Hardware–Software Safefry (Equipo de 5)',
      en: 'Safefry Hardware–Software Prototype (Team of 5)',
    },
    situation: {
      es: 'Necesitábamos crear un dispositivo físico portátil para medir calidad de aceite reutilizado, combinando mecánica, electrónica e IoT.',
      en: 'We needed a physical portable device to evaluate reused cooking oil, combining mechanics, electronics, and IoT.',
    },
    task: {
      es: 'Asumí el diseño mecánico y prototipado 3D mientras coordinaba la integración con firmware en C++ y Node-RED.',
      en: 'Led 3D mechanical design and physical prototyping while coordinating C++ firmware and Node-RED integration.',
    },
    action: {
      es: 'Aprendí modelado 3D en Onshape para iterar la carcasa ergonómica y trabajé junto al equipo calibrando sensores en PlatformIO.',
      en: 'Learned 3D CAD in Onshape to iterate the enclosure and collaborated closely to calibrate PlatformIO sensor readings.',
    },
    result: {
      es: 'Logramos un prototipo funcional alineado al ODS 3 que demostró la efectividad de salir de la zona de confort.',
      en: 'Delivered a working SDG 3 prototype proving the impact of adaptability outside one’s comfort zone.',
    },
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: 'seeds-2026',
    type: 'program',
    year: '2026',
    distinction: {
      es: 'Programa Internacional · Seleccionado',
      en: 'International Flagship Program · Selected',
    },
    title: {
      es: 'Huawei Seeds for the Future',
      en: 'Huawei Seeds for the Future',
    },
    organization: {
      es: 'Huawei Perú · Programa Global de Talento TIC (Nov 2026)',
      en: 'Huawei Peru · Global ICT Talent Program (Nov 2026)',
    },
    description: {
      es: 'Seleccionado para completar el programa insignia de Huawei enfocado en tecnologías emergentes, nube, IA, liderazgo digital e intercambio cultural.',
      en: 'Selected to complete Huawei’s flagship ICT program covering emerging technologies, cloud, AI, digital leadership, and cross-cultural exchange.',
    },
    evidenceUrl: '/evidences/seeds-for-the-future-2026.jpg',
    evidenceType: 'image',
  },
  {
    id: 'kiwie-2026',
    type: 'international',
    year: '2026',
    distinction: {
      es: 'Medalla de Plata (Silver Prize) · Internacional',
      en: 'Silver Prize · International',
    },
    title: {
      es: "Korea International Women's Invention Exposition (KIWIE)",
      en: "Korea International Women's Invention Exposition (KIWIE)",
    },
    organization: {
      es: 'MOIP & Korea Women Inventors Association · Corea del Sur (Jul 2026)',
      en: 'MOIP & Korea Women Inventors Association · South Korea (Jul 2026)',
    },
    description: {
      es: 'Premio Silver Prize (N.º 2026-556) por el sistema portátil Safefry con sensores capacitivos y ópticos de turbidez para evaluar aceite vegetal.',
      en: 'Awarded Silver Prize (No. 2026-556) for the portable Safefry system using capacitive and optical turbidity sensors for vegetable oil quality.',
    },
    evidenceUrl: '/evidences/kiwie-2026.jpg',
    evidenceType: 'image',
  },
  {
    id: 'runayay-2025',
    type: 'national',
    year: '2025',
    distinction: {
      es: 'Segundo Lugar · Concurso Universitario',
      en: 'Second Place · University Competition',
    },
    title: {
      es: 'III Concurso de Prototipos "Runayay Cayetano"',
      en: 'III "Runayay Cayetano" Prototype Competition',
    },
    organization: {
      es: 'Vicerrectorado de Investigación · UPCH (Dic 2025)',
      en: 'Vice-Rectorate for Research · UPCH (Dec 2025)',
    },
    description: {
      es: 'Segundo Lugar otorgado por la Dirección Universitaria de Innovación y Emprendimiento por la viabilidad técnica e impacto del prototipo.',
      en: 'Awarded Second Place by the University Directorate of Innovation & Entrepreneurship for prototype feasibility and impact.',
    },
    evidenceUrl: '/evidences/runayay-2025.jpg',
    evidenceType: 'image',
  },
  {
    id: 'volunteer-ia-2026',
    type: 'volunteer',
    year: '2026',
    distinction: {
      es: 'Facilitador Voluntario · Responsabilidad Social',
      en: 'Volunteer Facilitator · Social Responsibility',
    },
    title: {
      es: 'Taller: "Desarrollo de Habilidades Informáticas e IA para la Educación"',
      en: 'Workshop: "Developing Computing & AI Skills for Education"',
    },
    organization: {
      es: 'Facultades de Ciencias e Ingeniería y Med. Veterinaria — UPCH (Oct 2026)',
      en: 'Faculties of Sciences & Engineering and Vet. Medicine — UPCH (Oct 2026)',
    },
    description: {
      es: 'Participación como facilitador capacitando en herramientas informáticas e inteligencia artificial a los docentes del Colegio N.º 349 – Palao.',
      en: 'Served as workshop facilitator training teachers from Colegio N.º 349 – Palao on practical computing and AI tools for education.',
    },
    evidenceUrl: '/evidences/constancia-taller-ia-2026.pdf',
    evidenceType: 'pdf',
  },
];

export const LANGUAGE_COLORS: Record<string, string> = {
  Python: '#3572A5',
  'C#': '#178600',
  TypeScript: '#3178C6',
  JavaScript: '#F1E05A',
  'C++': '#F34B7D',
  SQL: '#E38C00',
  ANTLR4: '#9DC3FF',
};

export const TESTIMONIALS: TestimonialItem[] = [];
