import React, { useMemo, useState } from "react";
import {
  Brain,
  CloudArrowUp,
  CodeBlock,
  Database,
  Gauge,
  Layout,
} from "@phosphor-icons/react";
import { ScrollReveal } from "./ScrollReveal";
import { TechIcon } from "./TechIcons";

interface SkillCardItem {
  name: string;
  role: string;
  iconKey: string;
}

interface SkillDomain {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  icon: "cloud" | "gauge" | "layout" | "database" | "code" | "ai";
  skills: SkillCardItem[];
}

const DOMAINS: SkillDomain[] = [
  {
    id: "devops-cloud",
    index: "01",
    title: "DevOps & Cloud",
    subtitle: "Cloud infrastructure, containers, GitOps, and automated CI/CD pipelines",
    icon: "cloud",
    skills: [
      { name: "AWS", role: "Cloud Platform", iconKey: "aws" },
      { name: "Docker", role: "Containers", iconKey: "docker" },
      { name: "Kubernetes", role: "Orchestration", iconKey: "kubernetes" },
      { name: "Terraform", role: "Infra as Code", iconKey: "terraform" },
      { name: "GitHub Actions", role: "CI/CD Pipelines", iconKey: "actions" },
      { name: "Argo CD", role: "GitOps Delivery", iconKey: "argocd" },
      { name: "Helm", role: "K8s Charts", iconKey: "helm" },
      { name: "Cloudflare", role: "R2 Object Storage", iconKey: "cloudflare" },
    ],
  },
  {
    id: "monitoring-os",
    index: "02",
    title: "Monitoring & OS",
    subtitle: "Observability, load testing, Linux systems, and shell scripting",
    icon: "gauge",
    skills: [
      { name: "Prometheus", role: "Metrics", iconKey: "prometheus" },
      { name: "Grafana", role: "Dashboards", iconKey: "grafana" },
      { name: "Linux", role: "Operating System", iconKey: "linux" },
      { name: "Bash", role: "Shell Scripting", iconKey: "bash" },
      { name: "k6", role: "Load Testing", iconKey: "k6" },
    ],
  },
  {
    id: "frontend",
    index: "03",
    title: "Frontend",
    subtitle: "Responsive interfaces, component systems, and server state management",
    icon: "layout",
    skills: [
      { name: "React.js", role: "UI Library", iconKey: "react" },
      { name: "Tailwind CSS", role: "Utility Styling", iconKey: "tailwind" },
      { name: "Material UI", role: "UI Components", iconKey: "mui" },
      { name: "TanStack Query", role: "Data Fetching", iconKey: "tanstack" },
      { name: "HTML5", role: "Markup", iconKey: "html" },
      { name: "CSS3", role: "Styling", iconKey: "css" },
    ],
  },
  {
    id: "backend-data",
    index: "04",
    title: "Backend & Data",
    subtitle: "RESTful APIs, relational and NoSQL databases, and Redis caching",
    icon: "database",
    skills: [
      { name: "Node.js", role: "JS Runtime", iconKey: "nodejs" },
      { name: "Express.js", role: "API Framework", iconKey: "express" },
      { name: "MongoDB", role: "NoSQL Database", iconKey: "mongodb" },
      { name: "MySQL", role: "Relational DB", iconKey: "mysql" },
      { name: "Redis", role: "Cache & Sessions", iconKey: "redis" },
      { name: "SQL", role: "Data Querying", iconKey: "sql" },
    ],
  },
  {
    id: "languages-ml",
    index: "05",
    title: "Languages & ML",
    subtitle: "Core programming languages and machine learning modeling",
    icon: "code",
    skills: [
      { name: "Python", role: "Scripting & ML", iconKey: "python" },
      { name: "Java", role: "Core & OOP", iconKey: "java" },
      { name: "JavaScript", role: "Web Language", iconKey: "javascript" },
      { name: "scikit-learn", role: "ML Modeling", iconKey: "sklearn" },
    ],
  },
  {
    id: "ai-tools",
    index: "06",
    title: "AI APIs & Tools",
    subtitle: "Model provider APIs, version control, and API validation",
    icon: "ai",
    skills: [
      { name: "Gemini API", role: "Google AI", iconKey: "gemini" },
      { name: "OpenAI", role: "LLM API", iconKey: "openai" },
      { name: "Hugging Face", role: "Inference", iconKey: "huggingface" },
      { name: "Git", role: "Version Control", iconKey: "git" },
      { name: "GitHub", role: "Collaboration", iconKey: "github" },
      { name: "Postman", role: "API Testing", iconKey: "postman" },
    ],
  },
];

const renderDomainIcon = (icon: SkillDomain["icon"]) => {
  switch (icon) {
    case "cloud":
      return <CloudArrowUp size={20} weight="duotone" />;
    case "gauge":
      return <Gauge size={20} weight="duotone" />;
    case "layout":
      return <Layout size={20} weight="duotone" />;
    case "database":
      return <Database size={20} weight="duotone" />;
    case "code":
      return <CodeBlock size={20} weight="duotone" />;
    case "ai":
      return <Brain size={20} weight="duotone" />;
  }
};

export const TechStackSection: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState<string>("all");

  const visibleDomains = useMemo(
    () =>
      selectedDomain === "all"
        ? DOMAINS
        : DOMAINS.filter((d) => d.id === selectedDomain),
    [selectedDomain]
  );

  const handleSpotlight = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section className="techstack-section" aria-label="Tech Stack">
      <div className="techstack-content">
        <ScrollReveal variant="blur" duration={800}>
          <p className="caption-3 techstack-eyebrow">TECHNICAL ARSENAL</p>
          <h2 className="techstack-heading">TECH STACK</h2>
          <p className="body-3 techstack-subtitle">
            Each tool has its own card organized cleanly under its primary engineering domain.
          </p>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={90} duration={650}>
          <div
            className="tech-filter-bar"
            role="group"
            aria-label="Filter skills by domain"
          >
            <button
              type="button"
              className={`tech-filter-btn button-sm ${
                selectedDomain === "all" ? "is-active" : ""
              }`}
              onClick={() => setSelectedDomain("all")}
              aria-pressed={selectedDomain === "all"}
              data-cursor="disable"
            >
              All Domains
            </button>
            {DOMAINS.map((domain) => (
              <button
                key={domain.id}
                type="button"
                className={`tech-filter-btn button-sm ${
                  selectedDomain === domain.id ? "is-active" : ""
                }`}
                onClick={() => setSelectedDomain(domain.id)}
                aria-pressed={selectedDomain === domain.id}
                data-cursor="disable"
              >
                {domain.title}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="skill-domains-list">
          {visibleDomains.map((domain) => (
            <div key={`${selectedDomain}-${domain.id}`} className="skill-domain-group">
              <ScrollReveal variant="left" duration={680}>
                <div className="skill-domain-header">
                  <div className="skill-domain-title-row">
                    <span className="skill-domain-icon" aria-hidden="true">
                      {renderDomainIcon(domain.icon)}
                    </span>
                    <div>
                      <div className="skill-domain-label-line">
                        <span className="skill-domain-index caption-3">{domain.index}</span>
                        <h3 className="heading-6">{domain.title}</h3>
                      </div>
                      <p className="caption-2 skill-domain-sub">{domain.subtitle}</p>
                    </div>
                  </div>
                  <span className="tech-count-badge caption-4">
                    {String(domain.skills.length).padStart(2, "0")} SKILLS
                  </span>
                </div>
              </ScrollReveal>

              <div className="skill-cards-grid">
                {domain.skills.map((skill, sIdx) => (
                  <ScrollReveal
                    key={skill.name}
                    variant="up"
                    delay={Math.min(sIdx * 55, 340)}
                    duration={620}
                  >
                    <article
                      className="skill-card spotlight-card"
                      onMouseMove={handleSpotlight}
                    >
                      <span className="skill-card-icon-box" aria-hidden="true">
                        <TechIcon iconKey={skill.iconKey} size={24} />
                      </span>
                      <div className="skill-card-text">
                        <h4 className="body-4 skill-card-name">{skill.name}</h4>
                        <p className="caption-5 skill-card-role">{skill.role}</p>
                      </div>
                    </article>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
