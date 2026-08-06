import {
  Server,
  Database,
  Cloud,
  Layers,
  BrainCircuit,
  Wrench
} from 'lucide-react';

export const personalInfo = {
  name: "Junaid Parveez A H",
  title: "Software Developer",
  email: "junaidparwez@gmail.com",
  phone: "9606302716",
  location: "Bangalore, Karnataka",
  linkedin: "https://linkedin.com/in/junaid-parveez-a-h-326247229",
  github: "https://github.com/junaidparveez",
  about: "Software Developer with 3 years of experience building scalable backend platform capabilities and AI-powered enterprise solutions using Java 17/21, Spring Boot, Spring AI, RESTful APIs, Kafka, Docker, and React. Specialized in developing reusable platform services—including workflow, forms, reporting, charting, security, and AI components—that accelerate the development of multiple enterprise products. Experienced in AI integrations with OpenAI, Ollama, vLLM, and RAG-based document agents using vector databases. Proven track record delivering secure, scalable enterprise solutions."
};

export const skills = [
  {
    category: "Backend",
    icon: Server,
    items: ["Java 17/21", "Spring Boot", "Microservices", "Spring Security", "RESTful APIs", "JDBC", "Kafka", "Quartz Scheduler", "SMTP"]
  },
  {
    category: "Frontend",
    icon: Layers,
    items: ["React", "JavaScript", "HTML", "CSS"]
  },
  {
    category: "AI & ML",
    icon: BrainCircuit,
    items: ["Spring AI", "OpenAI", "Ollama", "vLLM", "RAG", "Agentic Systems"]
  },
  {
    category: "Databases",
    icon: Database,
    items: ["SQL", "OracleSQL", "Qdrant (Vector DB)", "PGVector", "Hazelcast"]
  },
  {
    category: "DevOps & Cloud",
    icon: Cloud,
    items: ["Docker", "Jenkins"]
  },
  {
    category: "Tools & Testing",
    icon: Wrench,
    items: ["Git", "GitHub", "JMeter", "Postman", "Burp Suite", "SonarQube", "IntelliJ IDEA"]
  }
];

export const experience = [
  {
    company: "Progrec",
    role: "Software Developer",
    duration: "Jun 2024 - Present",
    responsibilities: [
      "Integrated OpenAI, Ollama, and vLLM into the platform through a unified AI provider architecture.",
      "Designed and implemented a Document Management Policy Agent using RAG with Qdrant vector database.",
      "Built Taxonomy Agents leveraging structured output and tool calling capabilities using Spring AI.",
      "Integrated Apache Kafka for handling email-related events and notifications, improving reliability.",
      "Developed actionable email cards to let users trigger actions directly from email.",
      "Implemented idempotency for critical APIs to safely handle retries and prevent duplicate processing.",
      "Resolved SQL injection vulnerabilities and implemented role-based security with fine-grained privileges."
    ],
    tech: ["Java 21", "Spring Boot", "Spring AI", "Qdrant", "Kafka", "Docker", "OpenAI", "vLLM"]
  },
  {
    company: "Probuddy Software Solutions",
    role: "Software Developer",
    duration: "Sep 2023 - Jun 2024",
    responsibilities: [
      "Designed and implemented a configurable Form Engine and Report Engine.",
      "Developed a reusable Chart Engine for visualizing key business metrics.",
      "Built a rules-driven Workflow Engine to automate business processes and task routing.",
      "Integrated Quartz Scheduler for background jobs such as report generation and periodic data syncs.",
      "Implemented email integration and Outlook integration (Microsoft Graph API).",
      "Added Hazelcast distributed caching and AES-256 encryption for file attachments."
    ],
    tech: ["Java 17", "Spring Boot", "Quartz Scheduler", "AES-256", "Hazelcast", "Microsoft Graph API"]
  },
  {
    company: "Probuddy Software Solutions",
    role: "Software Developer Intern",
    duration: "Mar 2023 - Sep 2023",
    responsibilities: [
      "Gained hands-on experience in full-stack development using React, SQL, and Spring Boot.",
      "Developed and maintained RESTful APIs for an HRMS application.",
      "Implemented database queries and schemas in SQL, optimizing data retrieval."
    ],
    tech: ["React", "Java", "Spring Boot", "SQL", "HTML", "CSS", "JavaScript"]
  }
];

export const projects = [
  {
    name: "Enterprise AI Policy Agent",
    overview: "A RAG-based Document Management Policy Agent for semantic search and policy-aware retrieval.",
    problem: "Enterprise users struggled to find and comprehend complex, domain-specific policy documents quickly.",
    solution: "Implemented an agentic RAG pipeline using Spring AI and Qdrant to retrieve, analyze, and answer policy queries with high accuracy.",
    features: [
      "Semantic Search",
      "Context-aware response generation",
      "Unified AI Provider Architecture (OpenAI, Ollama, vLLM)",
      "Taxonomy classification"
    ],
    challenges: "Handling multiple LLM providers (cloud and self-hosted) with a single, cohesive architecture.",
    results: "Reduced policy retrieval time and improved compliance accuracy across the platform.",
    tech: ["Spring AI", "Qdrant", "OpenAI", "Java 21"],
    demoUrl: "#",
    githubUrl: "#",
    caseStudyUrl: "#",
    image: "/ai_policy_agent.jpg"
  },
  {
    name: "Dynamic Workflow & Form Engine",
    overview: "Configurable engines to enable dynamic form creation, reporting, and workflow automation for multiple products.",
    problem: "Hardcoding forms and workflows for every new client requirement was time-consuming and unscalable.",
    solution: "Architected a rules-driven Workflow Engine and a dynamic Form/Report Engine that allows building scalable processes via configuration.",
    features: [
      "Dynamic Form Builder",
      "Rules-driven task routing",
      "Background job scheduling (Quartz)",
      "Outlook & Email integration"
    ],
    challenges: "Ensuring idempotency and preventing duplicate processing in distributed workflows.",
    results: "Accelerated development of multiple enterprise products by providing reusable platform components.",
    tech: ["Spring Boot", "Quartz", "Kafka", "React"],
    demoUrl: "#",
    githubUrl: "#",
    caseStudyUrl: "#",
    image: "/workflow_engine.jpg"
  },
  {
    name: "HRMS Application Core",
    overview: "A comprehensive Human Resource Management System handling employee, leave, and attendance data.",
    problem: "Needed a centralized, secure system to manage core HR functionalities with role-based access.",
    solution: "Developed secure RESTful APIs with AES-256 encryption for sensitive attachments and fine-grained access control.",
    features: [
      "Secure CRUD operations",
      "Role-based security",
      "Hazelcast application caching",
      "Chart Engine for metrics visualization"
    ],
    challenges: "Securing sensitive user data while maintaining high performance.",
    results: "Delivered a secure, high-performance HR platform.",
    tech: ["Java", "Spring Security", "SQL", "Hazelcast"],
    demoUrl: "#",
    githubUrl: "#",
    caseStudyUrl: "#",
    image: "/hrms_core.jpg"
  },
  {
    name: "ATS Resume Builder",
    overview: "A modern, private client-side Applicant Tracking System (ATS) and Resume Analyzer.",
    problem: "Job seekers needed a privacy-first way to parse their resumes, audit skills-gaps, and format for ATS systems without exposing data.",
    solution: "Built a fully client-side React app with browser-side PDF parsing, interactive skills-gap audits, and recruiter Kanban pipelines.",
    features: [
      "Browser-side PDF parsing",
      "Interactive skills-gap audits",
      "Recruiter Kanban pipelines",
      "Print-optimized resume templates"
    ],
    challenges: "Parsing complex PDF structures directly in the browser efficiently.",
    results: "Provided a powerful, completely private ATS experience for job seekers.",
    tech: ["React", "Bootstrap", "JavaScript", "PDF.js"],
    demoUrl: "https://ats-resume-analyzer-smoky.vercel.app",
    githubUrl: "https://github.com/junaidparveez/ATS-Resume-Analyzer",
    caseStudyUrl: "#",
    image: "/ats_resume_builder.jpg"
  },
  {
    name: "Flight Management System",
    overview: "A full-scale Flight Management and Airline Reservation System web application.",
    problem: "Needed a comprehensive platform for users to book flights, and for admins to manage airline routes and schedules.",
    solution: "Designed and developed a scalable web system enabling end-to-end flight booking and management.",
    features: [
      "Flight search and booking",
      "Interactive seat selection",
      "Admin dashboard for routes",
      "Secure user authentication"
    ],
    challenges: "Handling real-time seat availability and concurrent booking requests.",
    results: "Successfully deployed a fully functional airline reservation prototype.",
    tech: ["JavaScript", "HTML", "CSS", "Vercel"],
    demoUrl: "#",
    githubUrl: "https://github.com/junaidparveez/FMS-Flight-Management-System",
    caseStudyUrl: "#",
    image: "/flight_management.jpg"
  },
  {
    name: "AI Routine Maker",
    overview: "An intelligent habit tracking and daily routine engine.",
    problem: "People struggle to build and maintain effective daily routines and habits.",
    solution: "Created a web application that helps users dynamically organize and track their daily habits and schedules.",
    features: [
      "Dynamic routine generation",
      "Habit tracking dashboard",
      "Progress analytics",
      "Interactive calendar views"
    ],
    challenges: "Building a flexible engine to accommodate varying user schedules.",
    results: "Developed an intuitive tool for personal productivity management.",
    tech: ["JavaScript", "React", "Node.js"],
    demoUrl: "#",
    githubUrl: "https://github.com/junaidparveez/Habit-Engine",
    caseStudyUrl: "#",
    image: "/ai_routine_maker.jpg"
  }
];

export const achievements = [
  {
    title: "CTO Award 2024-25",
    organization: "Progrec",
    description: "Awarded for 1st Anniversary dedication, innovation, and never-say-no spirit. Recognized for major AI and security contributions in the Progrec platform.",
    image: "/cto_award_cert.png"
  }
];

export const education = [
  {
    degree: "Bachelor of Engineering (BE) in Mechanical Engineering",
    institution: "NIE Institute of Technology, Mysore",
    duration: "Jun 2018 - Jun 2022"
  }
];
