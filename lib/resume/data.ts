// Resume content. The `resumes` map lets you keep multiple CV variants (e.g. "default", "backend")
// and switch between them via the `cvType` query param on the resume page.
// Project details come from the source CV and candidate-provided descriptions.
import type { ResumeData } from "./types";

const defaultResume: ResumeData = {
  personal: {
    name: "Nguyen Ngoc Nhan",
    title: "Fullstack Developer (AI-native)",
    email: "nhan.ktsa1@gmail.com",
    phone: "0982473896",
    location: "Da Nang, Vietnam",
    github: "https://github.com/mourinhan8",
    linkedin: "https://www.linkedin.com/in/ngoc-nhan-nguyen-a14192238",
    website: null,
  },
  summary:
    "Full-stack developer with 4+ years of experience building React and TypeScript applications and Node.js (NestJS, Express) and Python (FastAPI) backends. Built Academy Assistant, a document knowledge base with semantic search and question answering using retrieval-augmented generation (RAG). Experience taking applications from API and UI development through AWS deployment, with hands-on work in backend performance, caching, background jobs, and service monitoring.",
  education: [
    {
      institution: "Peter the Great St. Petersburg Polytechnic University",
      degree: "Bachelor of Engineering, Information Systems",
      location: "St. Petersburg, Russia",
      graduationYear: "2021",
      startYear: "2016",
      gpa: "3.0/4.0",
      bullets: [
        "Coursework: network technology, system optimisation, neural networks, computer system performance evaluation, web application development.",
      ],
    },
  ],
  experience: [
    {
      company: "AIxBlock",
      position: "Fullstack Developer / AI Engineer",
      location: "Remote (Da Nang, Vietnam)",
      startDate: "Jul 2025",
      endDate: "Feb 2026",
      achievements: [
        "Built a production no-code AI agent platform (React, NestJS, FastAPI) that lets non-developers assemble, configure, and deploy LLM agents, with MCP-based context management, dynamic prompting, and tool/function calling on top of LLM APIs.",
        "Built a document knowledge base for user-configured agents, covering document ingestion, chunking, embedding, indexing, and hybrid retrieval for question answering.",
        "Hardened the platform for production: Auth0 authentication with RBAC, Redis caching and Pub/Sub for real-time updates, RabbitMQ pipelines for asynchronous processing.",
        "Delivered a no-code AI training workflow with reusable templates and predefined training scripts, standardised pipeline config via MCP, and Grafana monitoring of training runs.",
        "Shipped features with coding agents daily: wrote the spec and context first, split work into verifiable steps, reviewed every generated diff, and fixed agent-introduced bugs before merge.",
      ],
    },
    {
      company: "Datanet Studio",
      position: "Fullstack Developer / AI Researcher",
      location: "Da Nang, Vietnam",
      startDate: "Jan 2024",
      endDate: "Apr 2025",
      achievements: [
        "Designed and implemented scalable FastAPI backends for client data-analytics and AI products, owning performance, reliability, and alignment with client requirements.",
        "Built LLM-backed product features (RAG assistant on local models, LLM-based trend classification) rather than only using AI tooling to write code.",
      ],
    },
    {
      company: "Spinel Labs",
      position: "Fullstack Developer",
      location: "Da Nang, Vietnam",
      startDate: "Aug 2022",
      endDate: "Jan 2024",
      achievements: [
        "Delivered dApp and AI outsourcing projects across NestJS, Next.js, FastAPI, Django, and Flask, working directly with the BA team and clients from requirements through release.",
        "Coordinated a small development team: split features into tasks, reviewed merge requests, unblocked teammates, and kept the lead informed of progress and risks early.",
        "Mentored junior developers through code review and pairing, explaining the reasoning behind feedback.",
      ],
    },
    {
      company: "DXT Technology",
      position: "Intern Developer",
      location: "Da Nang, Vietnam",
      startDate: "Mar 2022",
      endDate: "Aug 2022",
      achievements: [
        "Trained in and contributed to Next.js and NestJS web applications, developing practical skills in web architecture, API integration, and collaborative development workflows.",
      ],
    },
  ],
  skills: [
    { category: "Languages", items: ["TypeScript (strict)", "JavaScript", "Python (type hints)", "Go (Golang)", "Java"] },
    {
      category: "AI-native workflow",
      items: [
        "Claude Code / Codex daily",
        "Spec and context before prompting",
        "Diff review and verification of agent output",
        "Parallel agent sessions on independent tasks",
        "Project agent instructions (AGENTS.md / CLAUDE.md) and reusable skills",
      ],
    },
    {
      category: "Frontend",
      items: ["React", "Next.js", "Tauri (desktop)", "Tailwind CSS", "shadcn/ui", "MUI", "Ant Design", "Mantine"],
    },
    {
      category: "Backend",
      items: ["Node.js (NestJS, Express)", "FastAPI", "Pydantic", "Django", "Spring Boot", "REST APIs", "API performance tuning", "Microservices", "API Gateway"],
    },
    {
      category: "AI Knowledge Base & LLMs",
      items: [
        "Document ingestion, chunking, and indexing",
        "Semantic search and document Q&A (RAG)",
        "LLM API product features (agents, tool calling, MCP)",
        "LangChain",
        "Vector search (FAISS, Pinecone, Weaviate)",
        "Embeddings",
        "Ollama",
        "Hugging Face",
        "Prompt engineering",
        "LLM training, testing, inference, and deployment",
      ],
    },
    { category: "Data", items: ["PostgreSQL (schema design, migrations, query optimisation)", "MySQL", "MongoDB", "Redis", "RabbitMQ"] },
    { category: "AWS", items: ["Application deployment", "Amazon EC2", "Amazon S3"] },
    {
      category: "Deployment & Operations",
      items: ["Docker", "Google Cloud", "Service monitoring with Grafana", "Redis caching and Pub/Sub", "RabbitMQ background jobs", "Troubleshooting and maintenance"],
    },
    { category: "Security", items: ["JWT", "OAuth2", "RBAC", "Auth0", "OpenFGA"] },
    { category: "Practices", items: ["Git and merge-request review", "Automated tests", "System design", "Design notes and specs in English"] },
    { category: "English", items: ["Upper-intermediate: writes specs, design notes, and review comments in English daily"] },
  ],
  projects: [
    {
      title: "Academy Assistant",
      role: "React, shadcn/ui, FastAPI, Ollama, LangChain, RAG, Vector Database",
      achievements: [
        "Built a document knowledge base that ingests, chunks, and indexes documents in a vector database so users can search by meaning and ask questions about the content.",
        "Built FastAPI endpoints for the React chat interface, connecting document retrieval and local Ollama inference to serve answers grounded in relevant passages.",
        "Tuned local model inference to keep responses responsive within resource limits, and debugged and maintained the FastAPI backend and retrieval pipeline.",
      ],
    },
    {
      title: "AIxBlock – No-code AI Agents",
      role: "React, Node.js (NestJS), FastAPI, Auth0, Redis, RabbitMQ, LangChain, MCP, VectorDB, Claude Code / Codex",
      achievements: [
        "Built React interfaces and Node.js (NestJS) and FastAPI services that let users configure and deploy AI agents with their own document collections.",
        "Built the document ingestion and indexing pipeline with hybrid retrieval for document Q&A. Integrated FAISS, Pinecone, and Weaviate so users could select a vector store and embedding model for each use case.",
        "Implemented configurable prompts, MCP context management, and tool calling on top of LLM APIs.",
        "Integrated Auth0 and role-based access control, used Redis for caching and live updates, and moved background processing to RabbitMQ to keep it off the API request path.",
        "Used Claude Code and Codex to plan and implement API and UI changes, write tests, and debug issues. Reviewed and verified changes before merge.",
      ],
    },
    {
      title: "AIxBlock – No-code AI Training Workflows",
      role: "React, FastAPI, Auth0, MCP, Redis, LangChain, LLM, Grafana, Claude Code / Codex",
      achievements: [
        "Built reusable templates, training scripts, and FastAPI services so non-technical users could configure and run model training from the web application.",
        "Integrated LangChain and LLMs into the training pipelines, standardized workflow configuration through MCP, and managed access with Auth0 and role-based permissions.",
        "Used Grafana to monitor running workflows and service performance and to help diagnose training failures.",
        "Used coding agents to implement templates and API endpoints, write unit tests, and debug pipeline failures. Reviewed changes and verified workflow behavior against training runs before merge.",
      ],
    },
    {
      title: "Driving License Learning & Examination Platform",
      role: "React, NestJS, Tauri, TypeScript, Claude Code / Codex",
      achievements: [
        "Designed and built a learning-management and mock-exam platform for driving-licence learners: React/NestJS admin system plus a cross-platform desktop app in React + Tauri.",
        "Ran the full lifecycle AI-natively: wrote specs and agent context first, ran agents on independent tasks in parallel, and used them for prototyping, implementation, refactoring, and debugging.",
        "Kept ownership of architecture, code quality, and integration: read every diff, caught and fixed agent mistakes, and maintained the project's AGENTS.md and reusable skills so later tasks ran faster.",
      ],
    },
    {
      title: "Social Finance – Financial Investment Platform",
      role: "Go (Golang), Next.js, Web3.js, MongoDB, JWT, AWS",
      achievements: [
        "Analyzed investment-platform requirements and designed the database structure.",
        "Built and maintained the Next.js website and designed, implemented, and maintained backend services in Go.",
        "Integrated a cryptocurrency payment gateway into the platform.",
        "Deployed the investment platform on AWS and maintained the application code.",
      ],
    },
    {
      title: "SnapTask – Freelancer Platform with Cryptocurrency Payments",
      role: "React, Node.js, ExpressJS, Web3.js, MongoDB, OAuth",
      achievements: [
        "Built and maintained the React application and Node.js/ExpressJS backend for a freelancer platform.",
        "Implemented a cryptocurrency payment gateway to support payments on the platform.",
      ],
    },
    {
      title: "Administrative Document Sharing System",
      role: "Next.js, Mantine UI, Spring Boot, NestJS, OpenFGA, RabbitMQ, Microservices, AWS",
      achievements: [
        "Analyzed requirements and implemented the Next.js application and NestJS backend services.",
        "Implemented document-access authorization with OpenFGA and integrated single sign-on.",
        "Deployed the document sharing application on AWS, wrote unit tests, and debugged application issues.",
      ],
    },
    {
      title: "Social Media Post Collection & Trend Prediction",
      role: "React, Next.js, MUI, FastAPI, Pyppeteer, LLM",
      achievements: [
        "Analyzed requirements and implemented the application interface with React and MUI.",
        "Built a social-media post collector with Pyppeteer and FastAPI services for collection and trend prediction.",
        "Wrote unit tests, debugged issues, and maintained the application and services.",
      ],
    },
    {
      title: "Cheating Detection in Examination with Computer Vision",
      role: "Next.js, Material UI, NestJS, MediaPipe, FastAPI",
      achievements: [
        "Analyzed requirements and translated Figma designs into a Next.js examination application.",
        "Integrated MediaPipe for face-behavior detection and implemented backend services with FastAPI.",
        "Wrote, debugged, and maintained application code and contributed content to scientific research articles.",
      ],
    },
    {
      title: "Ecommerce Application for Mall",
      role: "Go (Golang), Next.js, Ant Design, MongoDB",
      achievements: [
        "Built and maintained the Next.js storefront and Go backend with MongoDB, including payment-gateway integration.",
      ],
    },
  ],
  codingProfiles: [],
  certifications: [],
  achievements: [],
};

export const resumes: Record<string, ResumeData> = {
  default: defaultResume,
};

export const resumeData = resumes.default;

/** Finds a top-level project by title. */
export function findProject(title: string) {
  return resumeData.projects.find((p) => p.title === title) ?? null;
}
