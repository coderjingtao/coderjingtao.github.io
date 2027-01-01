export type SkillLevel = 'core' | 'daily' | 'working';

export type AccentTone = 'cyan' | 'emerald' | 'indigo' | 'neutral';

export interface HighlightMetric {
  value: string;
  label: string;
  sublabel: string;
  tone: AccentTone;
}

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface SkillGroup {
  id: string;
  title: string;
  tag: string;
  items: SkillItem[];
  atsSummary: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  badge?: string;
  highlights: string[];
  tech: string[];
}

export interface ProjectItem {
  number: string;
  name: string;
  context: string;
  badge: string;
  badgeTone: AccentTone;
  summary: string;
  highlights?: string[];
  tech: string[];
  link?: { label: string; url: string };
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
}

export interface ResumeData {
  profile: {
    name: string;
    monogram: string;
    title: string;
    availability: string;
    experienceYears: string;
    location: string;
    summary: string;
    coreFocus: string;
    email: string;
    github: { label: string; url: string };
    linkedin: { label: string; url: string };
  };
  highlights: HighlightMetric[];
  skills: SkillGroup[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: string[];
}

export const resumeData: ResumeData = {
  profile: {
    name: 'Jingtao Liu',
    monogram: 'JL',
    title: 'Senior Software & AI Engineer',
    availability: 'Open to Senior Software & AI Roles',
    experienceYears: '10+ years exp',
    location: 'Melbourne, VIC, Australia',
    summary:
      'Senior software engineer with **10+ years of experience** building enterprise microservices, distributed backends, and system integrations, now focused on **production GenAI applications**. Architected AI code-generation platforms spanning **LLM routing, agentic tool use, workflow orchestration, real-time streaming, and automated quality gates**. Adept at translating ambiguous business needs into secure, reliable, production-ready systems for technical and non-technical stakeholders alike.',
    coreFocus: 'GenAI Agents · Microservices · Enterprise ERP',
    email: 'admin@jingtao.dev',
    github: {
      label: 'github.com/coderjingtao',
      url: 'https://github.com/coderjingtao',
    },
    linkedin: {
      label: 'linkedin.com/in/jingtaosephliu',
      url: 'https://linkedin.com/in/jingtaosephliu',
    },
  },

  highlights: [
    {
      value: '10+ yrs',
      label: 'Enterprise Engineering',
      sublabel: 'Java · Python · TS / Node.js',
      tone: 'cyan',
    },
    {
      value: '>80%',
      label: 'Manual Effort Reduced',
      sublabel: 'Microservices · Automation',
      tone: 'emerald',
    },
    {
      value: '2 GenAI',
      label: 'Code-Gen Platforms',
      sublabel: 'LangGraph4j · Agents · SSE',
      tone: 'indigo',
    },
    {
      value: '3 Certs',
      label: 'Industry Credentials',
      sublabel: 'Oracle OCP · PMP · NAATI',
      tone: 'neutral',
    },
  ],

  skills: [
    {
      id: 'ai',
      title: 'AI & Automation',
      tag: 'Primary',
      items: [
        { name: 'Generative AI, LLM Orchestration & AI Agents', level: 'core' },
        { name: 'LangGraph, Tool Calling & Workflow Orchestration', level: 'core' },
        { name: 'Prompt Engineering, Evals & Reusable Connectors', level: 'core' },
        { name: 'ChatGPT, Gemini & OpenAI-Compatible APIs', level: 'core' },
      ],
      atsSummary:
        'Generative AI, LLM orchestration, AI agents, LangGraph, prompt engineering, tool calling, workflow orchestration, quality evaluation, reusable templates/connectors, ChatGPT, Gemini, OpenAI-compatible APIs',
    },
    {
      id: 'backend',
      title: 'Backend Engineering',
      tag: '10+ yrs',
      items: [
        { name: 'Core Java, J2EE & Spring Framework', level: 'core' },
        { name: 'Spring Boot, Spring Cloud & Spring Security', level: 'core' },
        { name: 'TypeScript & Node.js Services', level: 'core' },
        { name: 'Python (AI Workflows & Backend Services)', level: 'daily' },
      ],
      atsSummary:
        'Core Java, J2EE, Spring Framework, Spring Boot, Spring Cloud, Spring Security, Python, TypeScript, Node.js',
    },
    {
      id: 'streaming',
      title: 'Streaming & Integration',
      tag: 'Real-Time',
      items: [
        { name: 'Reactor Flux & Server-Sent Events (SSE)', level: 'core' },
        { name: 'REST & SOAP Enterprise API Integration', level: 'core' },
        { name: 'Message-Driven Workflows & MQ', level: 'daily' },
      ],
      atsSummary:
        'Reactor Flux, Server-Sent Events (SSE), REST APIs, SOAP APIs, enterprise API integration, message-driven workflows',
    },
    {
      id: 'data',
      title: 'Data & Persistence',
      tag: 'Polyglot',
      items: [
        { name: 'MySQL, PostgreSQL, MS SQL, Oracle & MongoDB', level: 'core' },
        { name: 'Redis / Redisson & Caffeine Caching', level: 'core' },
        { name: 'Spring Data JPA, MyBatis & MyBatis-Flex', level: 'core' },
      ],
      atsSummary:
        'MySQL, Oracle, MS SQL, PostgreSQL, MongoDB, Redis, Spring Data JPA, MyBatis, MyBatis-Flex, Caffeine',
    },
    {
      id: 'cloud',
      title: 'Cloud, DevOps & Testing',
      tag: 'Delivery',
      items: [
        { name: 'Docker, Kubernetes, GCP & Cloudflare R2', level: 'daily' },
        { name: 'Maven, Gradle, Jenkins, Git & Bitbucket', level: 'core' },
        { name: 'JUnit, Mockito & JMeter Testing', level: 'daily' },
      ],
      atsSummary:
        'Docker, Kubernetes, GCP, Cloudflare R2, Maven, Gradle, JUnit, Mockito, JMeter, Jenkins, Git, Bitbucket',
    },
    {
      id: 'architecture',
      title: 'Architecture & Delivery',
      tag: 'Leadership',
      items: [
        { name: 'Microservices, Distributed Systems & API Design', level: 'core' },
        { name: 'Database Design, TDD & Agile Delivery', level: 'core' },
        { name: 'JIRA, Confluence & Stakeholder Alignment', level: 'core' },
      ],
      atsSummary:
        'Microservices, API design, database design, distributed systems, TDD, Agile, JIRA, Confluence, stakeholder communication',
    },
  ],

  experience: [
    {
      company: 'NewAim Ltd.',
      role: 'Senior Software Engineer',
      period: '2020.03 — Present',
      current: true,
      badge: 'Current Role',
      highlights: [
        'Architected microservice-based automation across order ingestion, tracking sync, inventory updates, and product listings, **cutting manual operations by over 80%**.',
        'Integrated **Oracle NetSuite ERP** with internal OMS and WMS platforms to synchronize orders, inventory, payments, refunds, and procurement data in real time, **saving the finance team at least 50% of their time**.',
        'Automated **Amazon FBA and eBay** order and inventory workflows across internal OMS and WMS platforms, preserving **distributed transaction consistency** at scale.',
        'Engineered scalable **Spring Boot and Node.js** backend services with REST/SOAP integrations, asynchronous messaging, caching, and database optimization to streamline core operations.',
        'Championed **TDD, code reviews, and iterative refactoring**, partnering closely with product owners, business users, and engineering teams to clarify requirements, validate outcomes, and deliver smooth rollouts.',
      ],
      tech: [
        'Java',
        'Spring Boot',
        'Spring Cloud',
        'Node.js',
        'TypeScript',
        'Apache Seata',
        'Docker',
        'Kubernetes',
        'GCP',
        'MySQL',
        'MS SQL',
        'REST / SOAP',
      ],
    },
    {
      company: 'Great Wall Computer Software & Systems Inc.',
      role: 'Senior Software Engineer',
      period: '2014.10 — 2016.07',
      highlights: [
        'Designed **high-throughput distributed retrieval systems**, crafting domain models and search indexing strategies for low-latency querying.',
        'Delivered an enterprise **big-data retrieval platform** for intellectual property records, enabling fast unified access across multi-source datasets at scale.',
      ],
      tech: [
        'Java',
        'Distributed Systems',
        'Domain Modeling',
        'Search Indexing',
        'Big-Data Retrieval',
      ],
    },
    {
      company: 'Founder Software Co. Ltd.',
      role: 'Java Developer',
      period: '2006.09 — 2014.09',
      highlights: [
        'Developed distributed **e-commerce and financial payment platforms** built for high-volume transaction throughput and peak concurrency.',
        'Implemented **Redis distributed caching** and **message-queue workflows** to improve throughput, fault tolerance, and system resilience.',
      ],
      tech: [
        'Java',
        'J2EE',
        'Redis',
        'Message Queue',
        'Distributed Systems',
        'Payment Systems',
      ],
    },
  ],

  projects: [
    {
      number: '01',
      name: 'AI Code Generation Platform — Microservice Architecture',
      context: 'Independent Project',
      badge: 'Cloud-Native GenAI',
      badgeTone: 'emerald',
      summary:
        'Architected a cloud-native microservices backend for an AI app-generation platform, decoupling user, application, and headless-screenshot services through contract-first shared modules.',
      highlights: [
        'Configured **Higress** API gateway routing, **Nacos** service discovery and configuration, and **Dubbo 3 Triple RPC**, preserving long-lived **SSE streams** for real-time AI responses.',
        'Built **LangChain4j/Reactor** streaming generation pipelines, Redis-backed distributed sessions, rate limiting, and caching, alongside automated Vue builds, static publishing, and Selenium screenshot capture to object storage.',
      ],
      tech: [
        'Java 25',
        'Spring Boot 3.5',
        'Spring Cloud Alibaba',
        'Higress',
        'Nacos',
        'Dubbo 3',
        'LangChain4j',
        'Redis/Redisson',
        'MySQL',
        'Selenium',
        'Cloudflare R2/S3',
      ],
    },
    {
      number: '02',
      name: 'AI App Code-Generation Platform',
      context: 'Independent Project',
      badge: 'Agentic Code-Gen',
      badgeTone: 'indigo',
      summary:
        'Engineered a Spring Boot 3.5 backend for an agentic AI platform that turns natural-language prompts into deployable HTML, multi-file, or Vue web applications.',
      highlights: [
        'Implemented intent/mode routing, **LangGraph4j** workflow orchestration, prompt enrichment, parallel asset collection, and **automated AI quality checks with retry loops**.',
        'Delivered **Reactor Flux/SSE** token streaming, file-tool execution, one-click static deployment, and automated Selenium screenshot capture backed by Cloudflare R2.',
      ],
      tech: [
        'Java 25',
        'Spring Boot 3.5',
        'LangChain4j',
        'LangGraph4j',
        'Reactor Flux/SSE',
        'Redis',
        'MySQL',
        'Selenium',
        'Cloudflare R2',
        'OpenAI-Compatible APIs',
        'Gemini / DeepSeek',
      ],
    },
    {
      number: '03',
      name: 'B2B Microservice-Based Automation Platform',
      context: 'NewAim Ltd.',
      badge: '>80% Effort Saved',
      badgeTone: 'emerald',
      summary:
        'Automated end-to-end order ingestion, tracking sync, stock updates, and listing management across Catch, MyDeal, Kmart, Bunnings, and partner retail channels, **reducing manual operations by over 80%**.',
      tech: ['Node.js', 'TypeScript', 'Docker', 'Kubernetes', 'GCP', 'MQ', 'MySQL'],
    },
    {
      number: '04',
      name: 'Oracle NetSuite ERP Integration',
      context: 'NewAim Ltd.',
      badge: 'Real-Time ERP Sync',
      badgeTone: 'cyan',
      summary:
        'Integrated **Oracle NetSuite ERP** with internal OMS and WMS platforms for real-time synchronization of orders, inventory, payments, refunds, and procurement records, **saving the finance team at least 50% of their time**.',
      tech: ['Spring Boot', 'Spring Data JPA', 'Spring Cloud', 'Gradle', 'SOAP API', 'MS SQL'],
    },
    {
      number: '05',
      name: 'Amazon FBA & eBay Automated Order & Inventory System',
      context: 'NewAim Ltd.',
      badge: 'Distributed Consistency',
      badgeTone: 'neutral',
      summary:
        'Integrated **Amazon FBA and eBay** marketplace workflows with internal OMS and WMS platforms, guaranteeing **distributed transaction consistency** across order, inventory, and fulfillment pipelines.',
      tech: ['Spring Boot', 'Apache Seata', 'MySQL', 'MS SQL'],
    },
  ],

  education: [
    {
      institution: 'Monash University',
      degree: 'Master of Information Technology',
      period: '2016 — 2018',
    },
    {
      institution: 'Hebei Geo University',
      degree: 'Bachelor of Computer Science',
      period: '2000 — 2004',
    },
  ],

  certifications: [
    'Oracle Certified Professional',
    'PMP Certified',
    'NAATI Professional Translator',
  ],
};
