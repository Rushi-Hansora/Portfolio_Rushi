export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  filterGroup: "Cloud & DevOps" | "Full Stack" | "AI & Extensions";
  period: string;
  tools: string;
  summary: string;
  problem: string;
  task: string;
  actions: string[];
  result: string;
  metrics: string[];
  image: string;
  link?: string;
  linkLabel?: string;
}

export interface TimelineEntry {
  year: string;
  role: string;
  subtitle: string;
  description: string;
  link?: string;
  linkLabel?: string;
}

export interface WhatIDoCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  highlight?: string;
  link: string;
  linkLabel: string;
}

export interface TechTile {
  name: string;
  iconKey: string;
  category: string;
}

const BASE_URL = import.meta.env.BASE_URL;
const asset = (path: string) => `${BASE_URL}${path.replace(/^\/+/, "")}`;

export const PROFILE = {
  firstName: "RUSHI",
  lastName: "HANSORA",
  fullName: "Rushi Hansora",
  monogram: "RH",
  loaderBrand: "RushiHansora",
  heroArticle: "A",
  heroRoles: ["DEVOPS ENGINEER", "FULL STACK DEVELOPER"] as const,
  email: "work.rushihansora111@gmail.com",
  phone: "+91 9313310217",
  location: "Nadiad, Gujarat, India",
  university: "Dharmsinh Desai University, Nadiad, Gujarat",
  degree: "Bachelor of Technology in Information Technology",
  educationPeriod: "July 2023 to May 2027",
  cpi: "7.45",
  resumePdf: asset("Rushi_Hansora_Resume.pdf"),
  profileImage: asset("images/rushi-profile.jpg"),
  aboutText:
    "I am a B.Tech Information Technology student at Dharmsinh Desai University focused on DevOps, Cloud Engineering, and Full Stack Development. I automate CI/CD pipelines, serverless MLOps workflows, and Kubernetes deployments on AWS using Docker, Terraform, and GitHub Actions. On the application layer, I build scalable MERN platforms with React, Node.js, and Redis, backed by strong foundations in Java, Python, DSA, OOP, and DBMS.",
  taglineLines: [
    "Automated cloud pipelines on AWS.",
    "Full stack platforms engineered",
    "from container to interface.",
  ],
  socials: {
    github: "https://github.com/Rushi-Hansora",
    linkedin: "https://www.linkedin.com/in/rushi-hansora-971724288/",
    leetcode: "https://leetcode.com/u/rushi_hansora/",
    credly: "https://www.credly.com/users/rushibhai-hansora",
  },
};

export const WHAT_I_DO_CARDS: WhatIDoCard[] = [
  {
    id: "devops",
    title: "DEVOPS & CLOUD",
    subtitle: "Automated infrastructure, CI/CD & MLOps pipelines",
    description:
      "Designing reproducible AWS cloud architectures with Terraform, Docker, Kubernetes (EKS), GitHub Actions OIDC, and observability across CloudWatch, Prometheus, and Grafana.",
    skills: [
      "AWS",
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "Argo CD",
      "Helm",
      "CloudWatch",
      "Prometheus",
      "Grafana",
      "Linux",
      "Shell Scripting",
    ],
  },
  {
    id: "fullstack",
    title: "FULL STACK & AI",
    subtitle: "Scalable MERN platforms & AI browser tooling",
    description:
      "Engineering RESTful backends, Redis backed authentication, responsive React frontends with TanStack Query, and Chrome Manifest V3 extensions integrating Gemini, OpenAI, and Hugging Face.",
    skills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "Redis",
      "TanStack Query",
      "Tailwind CSS",
      "Python",
      "Java",
      "REST APIs",
      "JWT",
    ],
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    year: "Upcoming",
    role: "Upcoming TCSer",
    subtitle: "Tata Consultancy Services (TCS)",
    description:
      "Upcoming TCSer at Tata Consultancy Services, bringing hands on experience across AWS cloud, DevOps automation, Kubernetes, and full stack development.",
  },
  {
    year: "Sep. 2026",
    role: "AI Meet Summariser & Cloud Systems",
    subtitle: "Chrome MV3, EKS & MLOps Engineering",
    description:
      "Built the AI Meet Summariser Chrome Extension (Gemini, OpenAI, Hugging Face), orchestrated a three tier app on Amazon EKS (Jul. 2026), and automated serverless churn MLOps on AWS Lambda (Jun. 2026).",
  },
  {
    year: "May 2026",
    role: "AWS Certified Cloud Practitioner",
    subtitle: "AWS Cloud & Machine Learning Foundations",
    description:
      "Earned AWS Certified Cloud Practitioner and AWS Machine Learning Foundations badges on Credly, validating core AWS compute, IAM/OIDC security, serverless, and ML architecture concepts.",
    link: "https://www.credly.com/badges/78cfdc9f-49ff-4c29-88e2-9ea7e6d18ebb/public_url",
    linkLabel: "Verify Credly Badge",
  },
  {
    year: "Dec. 2025",
    role: "College Placement Portal (MERN)",
    subtitle: "Full Stack & AWS Elastic Beanstalk",
    description:
      "Dec. 2025 to Apr. 2026: Developed 50+ REST APIs, 22 React pages, and 40+ UI components with Redis sessions and Cloudinary/R2 storage; validated 124 Newman assertions at 132ms avg and 250+ k6 users.",
    link: "https://drive.google.com/file/d/1ijo9CYoU6yO1hIFozfdSQoEkqJT45SsH/view?usp=sharing",
    linkLabel: "Watch Demo Video",
  },
  {
    year: "Oct. 2025",
    role: "Google Cloud Study Jams",
    subtitle: "Google Cloud",
    description:
      "Completed Google Cloud Study Jams hands on cloud computing labs covering cloud infrastructure, container workflows, and deployment fundamentals.",
  },
  {
    year: "2024 to 2025",
    role: "NPTEL Java (Top 5%) & DBMS",
    subtitle: "NPTEL National Certifications",
    description:
      "Ranked Top 5% Nationwide in NPTEL Java Programming (Oct. 2024) and earned NPTEL DBMS certification (Apr. 2025), cementing OOP, SQL, DSA, and software engineering fundamentals.",
    link: "https://www.linkedin.com/posts/rushi-hansora-971724288_java-programming-achievement-activity-7267529461309280256-7h8W",
    linkLabel: "View Java Achievement",
  },
  {
    year: "2023 to 2027",
    role: "B.Tech Information Technology",
    subtitle: "Dharmsinh Desai University, Nadiad",
    description:
      "Pursuing B.Tech in Information Technology (July 2023 to May 2027, CPI: 7.45) with coursework in DSA, OOP, DBMS, Software Engineering, and System Design.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "college-placement-portal",
    index: "01",
    title: "College Placement Portal (MERN)",
    category: "Full Stack / AWS Cloud",
    filterGroup: "Full Stack",
    period: "Dec. 2025 to Apr. 2026",
    tools:
      "React.js, Node.js, Express.js, MongoDB, Redis, AWS Elastic Beanstalk, ALB, Route 53, GitHub Actions, k6",
    summary:
      "Full stack campus placement platform digitizing student profiles, eligibility verification, job postings, selection rounds, offers, and placement analytics.",
    problem:
      "Traditional placement activities relied on spreadsheets, emails, WhatsApp, and manual eligibility checks, leading to fragmented records and limited application tracking.",
    task:
      "Designed and developed a full stack placement platform to digitize student profiles, job postings, applications, eligibility verification, selection rounds, offers, and placement analytics.",
    actions: [
      "Developed 50+ REST APIs and 22 React page components with 40+ reusable UI components.",
      "Implemented JWT authentication, ElastiCache Redis backed sessions, role based access control, and cloud file storage using Cloudinary and Cloudflare R2.",
      "Deployed on AWS Elastic Beanstalk with Application Load Balancer (ALB), Route 53, and automated GitHub Actions CI/CD.",
    ],
    result:
      "Validated APIs with 100% pass rate across 124 Newman assertions at an average response time of 132ms, conducted k6 stress testing with 250+ concurrent users, and centralized placement records cleanly.",
    metrics: ["50+ REST APIs", "22 React Pages", "132ms Avg (124/124)", "250+ k6 Users"],
    image: asset("images/placement-portal.svg"),
    link: "https://drive.google.com/file/d/1ijo9CYoU6yO1hIFozfdSQoEkqJT45SsH/view?usp=sharing",
    linkLabel: "Demo Video",
  },
  {
    id: "serverless-model-deployment",
    index: "02",
    title: "Automated Serverless Model Deployment on AWS",
    category: "MLOps / AWS CI/CD",
    filterGroup: "Cloud & DevOps",
    period: "Jun. 2026",
    tools:
      "AWS Lambda, API Gateway, S3 (KMS), ECR, DynamoDB, Terraform, Docker, GitHub Actions OIDC, Python, scikit-learn, CloudWatch, Grafana",
    summary:
      "Production grade serverless MLOps pipeline for customer churn prediction automating retraining, Docker/ECR packaging, Terraform provisioning, smoke testing, and monitoring.",
    problem:
      "Manual machine learning model deployment required repeated configuration and created reliability risks across model packaging, infrastructure, and release validation.",
    task:
      "Built a customer churn prediction pipeline using Python and Random Forest, then automated model packaging, infrastructure provisioning, deployment, and validation through CI/CD.",
    actions: [
      "Implemented scikit-learn Random Forest containerized with Docker + Amazon ECR and served behind AWS Lambda and API Gateway.",
      "Configured GitHub OIDC (zero stored AWS keys), KMS encrypted S3 immutable Git SHA model storage, Terraform IaC, deployment concurrency locking, and DynamoDB deployment history.",
      "Added automated post deploy smoke testing with response content assertion alongside CloudWatch alarms and Grafana dashboards.",
    ],
    result:
      "Achieved 80% model accuracy and full end to end automated retraining, smoke testing, and live monitoring using CloudWatch and Grafana.",
    metrics: ["80% Accuracy", "GitHub OIDC", "Terraform IaC", "CloudWatch + Grafana"],
    image: asset("images/mlops-churn.svg"),
    link: "https://github.com/Rushi-Hansora/Automated-MLOps-Pipeline-for-Customer-Churn-Prediction",
    linkLabel: "GitHub Code",
  },
  {
    id: "aws-eks-three-tier",
    index: "03",
    title: "Three Tier App Deployment on AWS EKS",
    category: "Kubernetes / DevOps",
    filterGroup: "Cloud & DevOps",
    period: "Jul. 2026",
    tools: "Amazon EKS, Kubernetes, Docker, Deployments, Services, Ingress, kubectl",
    summary:
      "Scalable three tier architecture orchestrated on Amazon EKS with containerized frontend, backend, and database workloads, internal service discovery, and Ingress routing.",
    problem:
      "A multi service application required scalable orchestration to independently manage frontend, backend, and database workloads.",
    task:
      "Designed and deployed a three tier architecture on Amazon EKS with scalable workloads, service discovery, networking, and external access.",
    actions: [
      "Containerized frontend, backend, and database services using Docker.",
      "Configured Kubernetes Deployments, Services, and Ingress for orchestration, internal discovery, and external routing.",
    ],
    result:
      "Resolved pod scheduling and resource constraints and validated rolling updates, scaling, service discovery, and end to end communication across all three tiers.",
    metrics: ["3 Isolated Tiers", "Amazon EKS", "Rolling Updates", "Ingress Routing"],
    image: asset("images/aws-eks-3tier.svg"),
  },
  {
    id: "ai-meet-summariser",
    index: "04",
    title: "AI Meet Summariser: Chrome Extension",
    category: "AI / Chrome MV3",
    filterGroup: "AI & Extensions",
    period: "Sep. 2026",
    tools:
      "JavaScript, HTML, CSS, Chrome Manifest V3, MutationObserver, Chrome Storage API, Google Gemini, OpenAI, Hugging Face",
    summary:
      "Browser based meeting assistant capturing Google Meet closed captions locally via MutationObserver and turning transcripts into Summary, Q&A, and Action Items.",
    problem:
      "Manual note taking during online meetings can cause important discussion points, questions, decisions, and action items to be missed.",
    task:
      "Built a browser based meeting assistant that captures Google Meet closed captions locally and converts the transcript into structured meeting reports.",
    actions: [
      "Implemented a Chrome Extension using Manifest V3, a content script, and MutationObserver to capture dynamically changing speaker captions and persist transcript turns in Chrome Storage.",
      "Added multi provider AI integration for Google Gemini, OpenAI, and Hugging Face with retry handling, structured response parsing, and separate Summary, Q&A, and Action Items generation.",
    ],
    result:
      "Delivered a popup dashboard for live transcript viewing, AI report generation, copy functionality, and Markdown export with configurable provider API keys and model selection.",
    metrics: ["Manifest V3", "3 AI Providers", "Live CC Capture", "Markdown Export"],
    image: asset("images/ai-meet-summariser.svg"),
    link: "https://github.com/Rushi-Hansora/AI-Meet-Summariser---Chrome-Extension",
    linkLabel: "GitHub Code",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "May 2026",
    link: "https://www.credly.com/badges/78cfdc9f-49ff-4c29-88e2-9ea7e6d18ebb/public_url",
    linkLabel: "Verify on Credly",
  },
  {
    title: "AWS Machine Learning Foundations",
    issuer: "Amazon Web Services",
    date: "May 2026",
    link: "https://www.credly.com/badges/c8442e78-2e5d-429b-9131-34e40689cc7e/public_url",
    linkLabel: "Verify on Credly",
  },
  {
    title: "Google Cloud Study Jams",
    issuer: "Google Cloud",
    date: "Oct. 2025",
    link: "https://www.linkedin.com/in/rushi-hansora-971724288/",
    linkLabel: "View Profile",
  },
  {
    title: "Java Programming (NPTEL)",
    issuer: "NPTEL",
    date: "Oct. 2024",
    highlight: "Top 5% Nationwide",
    link: "https://www.linkedin.com/posts/rushi-hansora-971724288_java-programming-achievement-activity-7267529461309280256-7h8W",
    linkLabel: "View Achievement",
  },
  {
    title: "Database Management System (NPTEL)",
    issuer: "NPTEL",
    date: "Apr. 2025",
    link: "https://www.linkedin.com/posts/rushi-hansora-971724288_nptel-dbms-certification-activity-7314273270579511297-fAhu",
    linkLabel: "View Credential",
  },
];

// 35 resume verified tools arranged in an inverted pyramid: 11, 9, 7, 5, 3
export const TECH_STACK_ROWS: TechTile[][] = [
  [
    { name: "AWS", iconKey: "aws", category: "Cloud" },
    { name: "Docker", iconKey: "docker", category: "DevOps" },
    { name: "Kubernetes", iconKey: "kubernetes", category: "DevOps" },
    { name: "Terraform", iconKey: "terraform", category: "IaC" },
    { name: "GitHub Actions", iconKey: "actions", category: "CI/CD" },
    { name: "Argo CD", iconKey: "argocd", category: "GitOps" },
    { name: "Helm", iconKey: "helm", category: "K8s" },
    { name: "Prometheus", iconKey: "prometheus", category: "Monitoring" },
    { name: "Grafana", iconKey: "grafana", category: "Monitoring" },
    { name: "Linux", iconKey: "linux", category: "OS" },
    { name: "Bash", iconKey: "bash", category: "Scripting" },
  ],
  [
    { name: "React.js", iconKey: "react", category: "Frontend" },
    { name: "Node.js", iconKey: "nodejs", category: "Backend" },
    { name: "Express.js", iconKey: "express", category: "Backend" },
    { name: "MongoDB", iconKey: "mongodb", category: "Database" },
    { name: "MySQL", iconKey: "mysql", category: "Database" },
    { name: "Redis", iconKey: "redis", category: "Cache" },
    { name: "Tailwind CSS", iconKey: "tailwind", category: "Frontend" },
    { name: "Material UI", iconKey: "mui", category: "Frontend" },
    { name: "TanStack", iconKey: "tanstack", category: "State" },
  ],
  [
    { name: "Python", iconKey: "python", category: "Language" },
    { name: "Java", iconKey: "java", category: "Language" },
    { name: "JavaScript", iconKey: "javascript", category: "Language" },
    { name: "HTML5", iconKey: "html", category: "Web" },
    { name: "CSS3", iconKey: "css", category: "Web" },
    { name: "SQL", iconKey: "sql", category: "Query" },
    { name: "scikit-learn", iconKey: "sklearn", category: "ML" },
  ],
  [
    { name: "Git", iconKey: "git", category: "VCS" },
    { name: "GitHub", iconKey: "github", category: "Platform" },
    { name: "Postman", iconKey: "postman", category: "API Test" },
    { name: "Cloudflare", iconKey: "cloudflare", category: "Storage" },
    { name: "k6", iconKey: "k6", category: "Load Test" },
  ],
  [
    { name: "Gemini API", iconKey: "gemini", category: "AI" },
    { name: "OpenAI", iconKey: "openai", category: "AI" },
    { name: "Hugging Face", iconKey: "huggingface", category: "AI" },
  ],
];
