import { Project, ExperienceItem, EducationItem, ResearchItem } from '../types';

export const personalInfo = {
  name: "Jeewanthi Kumarasekara",
  title: "Software Engineer | Full-Stack Developer | AI Enthusiast",
  headline: "I build practical software solutions by combining clean engineering, thoughtful design, and intelligent technologies.",
  email: "jeewanthi.kumarasekara@gmail.com",
  location: "Colombo, Sri Lanka",
  github: "https://github.com/jeewa-hash",
  dockerHub: "https://hub.docker.com/u/jeewanthikumarasekara",
  linkedin: "https://linkedin.com/in/jeewanthi-kumarasekara",
  availableForWork: true,
  status: "Open for Software Engineering opportunities & full-stack roles",
  bio: [
    "I am a Software Engineering graduate from the Sri Lanka Institute of Information Technology (SLIIT) with practical industry experience in enterprise software development and intelligent web/mobile systems.",
    "During my tenure as a Software Engineer Intern at Ceylon Biscuits Limited (CBL), I contributed to mission-critical enterprise systems—building secure REST APIs, architecting PostgreSQL database queries, and improving responsive web interfaces and mobile solutions.",
    "Beyond enterprise core systems, I have a deep passion for practical AI integration. In my final-year capstone research, I engineered multimodal computer vision and NLP pipelines to empower local micro-entrepreneurs. I take pride in writing clean, modular code, designing robust APIs, and continuously expanding my engineering horizons."
  ],
  stats: [
    { label: "Industry Experience", value: "6 Months", subtext: "CBL Enterprise Systems" },
    { label: "Core Technologies", value: "15+", subtext: "Full-Stack, DB & AI" },
    { label: "Degree Specialization", value: "BSc (Hons)", subtext: "Software Engineering (SLIIT)" },
    { label: "Research Focus", value: "Multimodal AI", subtext: "CV & Service Discovery" }
  ]
};

export const skillsData = {
  languages: [
    { name: "Java", category: "languages", context: "Mobile applications & enterprise OOP backend logic" },
    { name: "JavaScript (ES6+)", category: "languages", context: "Asynchronous client-side logic & Node.js backends" },
    { name: "PHP", category: "languages", context: "Enterprise API architecture with CodeIgniter" },
    { name: "Python", category: "languages", context: "AI/ML model pipelines, computer vision & scripting" },
    { name: "SQL", category: "languages", context: "Complex relational queries, indexing & schema design" }
  ],
  frontend: [
    { name: "React", category: "frontend", context: "Modern SPA development, state management, hooks" },
    { name: "React Native", category: "frontend", context: "Cross-platform iOS & Android mobile applications" },
    { name: "Expo", category: "frontend", context: "Rapid mobile application prototyping & native workflows" },
    { name: "HTML5", category: "frontend", context: "Semantic, accessible document structuring" },
    { name: "CSS3 / Tailwind CSS", category: "frontend", context: "Responsive grid/flex layouts & design systems" }
  ],
  backend: [
    { name: "Node.js", category: "backend", context: "Event-driven runtime for scalable microservices" },
    { name: "Express.js", category: "backend", context: "RESTful API routes, middleware & auth handling" },
    { name: "PHP CodeIgniter", category: "backend", context: "Enterprise MVC architecture & corporate REST services" },
    { name: "REST API Development", category: "backend", context: "Standardized HTTP endpoints, JSON schemas & error handling" }
  ],
  databases: [
    { name: "PostgreSQL", category: "databases", context: "Relational modeling, transactions, constraints & views" },
    { name: "MongoDB", category: "databases", context: "Document-oriented schemas, aggregations & NoSQL caching" }
  ],
  ai: [
    { name: "TensorFlow / EfficientNet", category: "ai", context: "Deep learning image classification & feature extraction" },
    { name: "OpenCV", category: "ai", context: "Image pre-processing, noise reduction & blur detection" },
    { name: "CLIP (OpenAI)", category: "ai", context: "Multimodal text-image zero-shot semantic matching" },
    { name: "OCR", category: "ai", context: "Automated text extraction from documents & service images" },
    { name: "Generative AI Integration", category: "ai", context: "LLM prompt pipelines & intelligent service copywriting" }
  ],
  tools: [
    { name: "Git & GitHub", category: "tools", context: "Version control, branching strategies & team PR reviews" },
    { name: "Docker", category: "tools", context: "Containerization of services & Docker Hub image registries" },
    { name: "Postman", category: "tools", context: "API endpoint verification, payload testing & collections" },
    { name: "VS Code", category: "tools", context: "Primary development environment with customized workflows" },
    { name: "DBeaver", category: "tools", context: "Universal database administration & SQL query optimization" }
  ]
};

export const experienceData: ExperienceItem[] = [
  {
    company: "Ceylon Biscuits Limited (CBL)",
    location: "Makumbura / Pannipitiya, Sri Lanka",
    role: "Software Engineer Intern",
    duration: "6 Months",
    period: "October 2025 – April 2026",
    type: "Industry Internship (Enterprise Software)",
    summary: "Worked with the software engineering team to develop, optimize, and maintain high-volume enterprise software solutions powering operations across manufacturing and nation-wide distribution networks.",
    contributions: [
      "Developed and maintained robust enterprise REST APIs using PHP CodeIgniter to service operational back-office platforms.",
      "Engineered and optimized relational database schemas and complex queries in PostgreSQL, improving data retrieval efficiency.",
      "Contributed to frontend web application development using React and W2UI, creating responsive management dashboards.",
      "Collaborated on Java-based mobile application improvements, resolving client-reported bugs and enhancing device performance.",
      "Executed systematic software testing, regression testing, and root-cause bug isolation to ensure high production stability.",
      "Contributed to key enterprise modules including outlet management, distributor management, granular role-based access control (RBAC), and automated operational workflows."
    ],
    technologies: [
      "PHP", "CodeIgniter", "PostgreSQL", "React", "W2UI", "Java (Android)", "SQL", "Git", "REST APIs"
    ],
    domains: [
      "Enterprise Distribution", "Outlet Hierarchy Management", "Role-Based Access Control", "Supply Chain Operations"
    ]
  }
];

export const projectsData: Project[] = [
  {
    id: "ai-micro-entrepreneur-platform",
    title: "AI-Driven Local Service & Micro-Entrepreneur Platform",
    tagline: "Multimodal AI-assisted service discovery & automated provider portfolio management",
    category: "AI & Mobile",
    type: "Research & AI",
    featured: true,
    description: "A research-driven, cross-platform mobile and cloud platform engineered to bridge the digital divide for informal local service providers and micro-entrepreneurs. It replaces manual categorization with intelligent computer vision and semantic reasoning.",
    keyContributions: [
      "Designed and trained an EfficientNet-based transfer learning model for classifying uploaded craftsmanship and service portfolio photos.",
      "Engineered automated skill-tag and service metadata generation using OpenAI CLIP multimodal embeddings.",
      "Implemented OpenCV image filtering algorithms to screen for blur, resolution, and authenticity before publishing to the catalog.",
      "Integrated generative AI pipelines to automatically draft persuasive, localized service advertisements from portfolio photos.",
      "Developed end-to-end mobile client in React Native & Expo with Node.js/MongoDB microservices backend."
    ],
    technologies: [
      "React Native", "Expo", "Node.js", "MongoDB", "Python", "EfficientNet", "CLIP", "OpenCV", "Gemini API"
    ],
    metrics: [
      "Multimodal image classification",
      "Real-time image quality validation",
      "Automated tag extraction in < 1.2s",
      "Zero-shot semantic matching"
    ],
    githubUrl: "https://github.com/jeewa-hash",
    dockerUrl: "https://hub.docker.com/u/jeewanthikumarasekara",
    image: "portfolio-ai"
  },
  {
    id: "cbl-enterprise-solutions",
    title: "Enterprise Software Solutions – CBL",
    tagline: "Mission-critical enterprise distribution & outlet management architecture",
    category: "Enterprise",
    type: "Industry Enterprise",
    featured: true,
    description: "Core software engineering contributions at Ceylon Biscuits Limited (CBL) focused on architecting enterprise REST services, enhancing web management portals, and maintaining Java-based mobile applications for distributor operations.",
    keyContributions: [
      "Designed and documented RESTful service endpoints handling operational transactions with structured JSON contracts.",
      "Wrote performant PostgreSQL queries with index optimization for high-throughput outlet and order lookups.",
      "Upgraded legacy administrative UI panels to modern React and W2UI component architectures.",
      "Analyzed application logs and resolved mobile synchronization bottlenecks across distributed field devices.",
      "Built permission filters enforcing rigorous Role-Based Access Control (RBAC) across regional distributor managers."
    ],
    technologies: [
      "PHP", "CodeIgniter", "JavaScript", "React", "PostgreSQL", "Java", "W2UI", "DBeaver"
    ],
    metrics: [
      "Nationwide outlet workflows",
      "High-concurrency database queries",
      "Enterprise security & RBAC",
      "Cross-platform field sync"
    ],
    githubUrl: "https://github.com/jeewa-hash",
    image: "cbl-enterprise"
  },
  {
    id: "finance-tracker-platform",
    title: "Full-Stack Finance & Budget Analytics Tracker",
    tagline: "Personal finance tracking API and analytical dashboard for financial planning",
    category: "Full-Stack",
    type: "Full-Stack Application",
    featured: false,
    description: "A secure, modern full-stack web application designed for comprehensive financial monitoring, income/expense categorization, dynamic budget calculation, and interactive analytical visual breakdowns.",
    keyContributions: [
      "Architected clean RESTful endpoints using Node.js and Express with JWT authentication and input validation.",
      "Structured relational data schemas for transactions, recurring budgets, and multi-currency accounts.",
      "Built responsive, interactive frontend dashboards with category breakdowns, monthly trends, and expense alerts.",
      "Containerized backend services with Docker for effortless continuous integration and deployment."
    ],
    technologies: [
      "React", "Node.js", "Express.js", "PostgreSQL", "Tailwind CSS", "Docker", "REST API"
    ],
    metrics: [
      "JWT-authenticated sessions",
      "Interactive analytics charts",
      "Dockerized microservice setup",
      "Comprehensive CRUD operations"
    ],
    githubUrl: "https://github.com/jeewa-hash",
    dockerUrl: "https://hub.docker.com/u/jeewanthikumarasekara",
    image: "finance-tracker"
  },
  {
    id: "smart-inventory-order-system",
    title: "Smart Inventory & Order Processing System",
    tagline: "Modular backend service for warehouse tracking, stock replenishment & order fulfillment",
    category: "Systems",
    type: "Full-Stack Application",
    featured: false,
    description: "An enterprise-inspired inventory tracking system demonstrating object-oriented domain modeling, transactional consistency, automated low-stock triggers, and clean RESTful API integration.",
    keyContributions: [
      "Implemented modular backend services in Java with strict object-oriented design patterns.",
      "Designed normalized database tables with foreign key constraints, triggers, and audit logging.",
      "Integrated Postman automated test suites for end-to-end API regression and edge-case validation.",
      "Authored multi-stage Dockerfiles published to Docker Hub for portable execution."
    ],
    technologies: [
      "Java", "SQL", "PostgreSQL", "REST API", "Docker", "Postman", "Git"
    ],
    metrics: [
      "ACID transactional consistency",
      "Automated stock alert thresholds",
      "Docker Hub registry images",
      "Standardized error responses"
    ],
    githubUrl: "https://github.com/jeewa-hash",
    dockerUrl: "https://hub.docker.com/u/jeewanthikumarasekara",
    image: "inventory-system"
  }
];

export const educationData: EducationItem[] = [
  {
    degree: "BSc (Hons) in Information Technology",
    specialization: "Specialization in Software Engineering",
    institution: "Sri Lanka Institute of Information Technology (SLIIT)",
    location: "Malabe, Sri Lanka",
    period: "2022 – 2026",
    description: "Comprehensive 4-year undergraduate degree providing rigorous foundations in software engineering principles, algorithms, distributed systems, system architecture, database management, and intelligent software solutions.",
    highlights: [
      "Specialized in Software Engineering with an emphasis on scalable architecture and modern engineering methodologies.",
      "Led final-year research capstone in multimodal AI image classification and provider matching.",
      "Extensive practical project coursework across web systems, mobile architectures, database design, and cloud technologies.",
      "Active participant in technical student communities and collaborative hackathons."
    ],
    coreModules: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (Java/C++)",
      "Software Architecture & Design",
      "Database Management Systems (RDBMS & NoSQL)",
      "Web Technologies & Mobile Application Development",
      "Distributed Systems & Cloud Computing",
      "Machine Learning Foundations",
      "Software Quality Assurance & Testing"
    ]
  }
];

export const researchData: ResearchItem = {
  title: "Multimodal AI-Driven Image Classification and Automated Skill Tagging for Micro-Entrepreneur Discovery Platforms",
  institution: "Sri Lanka Institute of Information Technology (SLIIT) — Faculty of Computing",
  status: "Under Peer Review / Manuscript in Preparation",
  abstract: "Informal micro-entrepreneurs and vocational service providers in emerging economies often lack the technical and linguistic fluency to market their services through structured textual taxonomies. This research presents an automated, multimodal deep learning pipeline that analyzes uncurated smartphone photographs of work portfolios. By synthesizing EfficientNet-based transfer learning for visual domain classification and OpenAI CLIP embeddings for zero-shot semantic skill tag extraction, the system autonomously indexes informal services into discoverable categories. An integrated computer vision pre-processing module assesses image quality and filters artifacts, while generative language models construct localized, client-facing service profiles. Empirical evaluations demonstrate significant improvements in discovery accuracy and cataloging speed compared to manual categorization.",
  keyInnovations: [
    "Dual-stream visual classifier using fine-tuned EfficientNet for service-domain recognition.",
    "Zero-shot semantic alignment between unstructured portfolio imagery and standardized occupational skill taxonomies using CLIP.",
    "Lightweight OpenCV screening pipeline for blur detection, illumination variance, and authenticity verification on mobile devices.",
    "Generative AI prompt pipeline translating multimodal tags into appealing, localized service advertisements."
  ],
  technologies: [
    "EfficientNet", "OpenAI CLIP", "OpenCV", "TensorFlow", "Python", "Gemini API", "React Native", "MongoDB"
  ],
  datasetAndModel: "Custom curated dataset of regional micro-entrepreneur craftsmanship portfolios validated with transfer learning benchmarks."
};
