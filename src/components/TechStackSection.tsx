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
import { TechBackdrop3D } from "./TechBackdrop3D";
import { TechIcon } from "./TechIcons";

interface SkillItem {
  name: string;
  iconKey: string;
}

interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  filterGroup: "Cloud & DevOps" | "Full Stack" | "Languages & AI";
  icon: "cloud" | "gauge" | "layout" | "database" | "code" | "ai";
  wide?: boolean;
  skills: SkillItem[];
}

const CATEGORIES: SkillCategory[] = [
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    subtitle: "Infrastructure as code, containers, and automated release pipelines",
    filterGroup: "Cloud & DevOps",
    icon: "cloud",
    wide: true,
    skills: [
      { name: "AWS", iconKey: "aws" },
      { name: "Docker", iconKey: "docker" },
      { name: "Kubernetes", iconKey: "kubernetes" },
      { name: "Terraform", iconKey: "terraform" },
      { name: "GitHub Actions", iconKey: "actions" },
      { name: "Argo CD", iconKey: "argocd" },
      { name: "Helm", iconKey: "helm" },
      { name: "Cloudflare", iconKey: "cloudflare" },
    ],
  },
  {
    id: "observability-os",
    title: "Observability & OS",
    subtitle: "Monitoring, load testing, and shell automation",
    filterGroup: "Cloud & DevOps",
    icon: "gauge",
    skills: [
      { name: "Prometheus", iconKey: "prometheus" },
      { name: "Grafana", iconKey: "grafana" },
      { name: "Linux", iconKey: "linux" },
      { name: "Bash", iconKey: "bash" },
      { name: "k6", iconKey: "k6" },
    ],
  },
  {
    id: "frontend-ui",
    title: "Frontend & UI",
    subtitle: "Responsive interfaces and client side state management",
    filterGroup: "Full Stack",
    icon: "layout",
    skills: [
      { name: "React.js", iconKey: "react" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "Material UI", iconKey: "mui" },
      { name: "TanStack Query", iconKey: "tanstack" },
      { name: "HTML5", iconKey: "html" },
      { name: "CSS3", iconKey: "css" },
    ],
  },
  {
    id: "backend-data",
    title: "Backend & Data",
    subtitle: "RESTful APIs, relational stores, NoSQL, and Redis caching",
    filterGroup: "Full Stack",
    icon: "database",
    skills: [
      { name: "Node.js", iconKey: "nodejs" },
      { name: "Express.js", iconKey: "express" },
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "MySQL", iconKey: "mysql" },
      { name: "Redis", iconKey: "redis" },
      { name: "SQL", iconKey: "sql" },
    ],
  },
  {
    id: "languages-ml",
    title: "Languages & ML",
    subtitle: "Core programming languages and churn modeling stack",
    filterGroup: "Languages & AI",
    icon: "code",
    skills: [
      { name: "Python", iconKey: "python" },
      { name: "Java", iconKey: "java" },
      { name: "JavaScript", iconKey: "javascript" },
      { name: "scikit-learn", iconKey: "sklearn" },
    ],
  },
  {
    id: "ai-tooling",
    title: "AI APIs & Tooling",
    subtitle: "Model providers, version control, and API validation",
    filterGroup: "Languages & AI",
    icon: "ai",
    skills: [
      { name: "Gemini API", iconKey: "gemini" },
      { name: "OpenAI", iconKey: "openai" },
      { name: "Hugging Face", iconKey: "huggingface" },
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "Postman", iconKey: "postman" },
    ],
  },
];

const FILTERS = ["All", "Cloud & DevOps", "Full Stack", "Languages & AI"] as const;
type FilterOption = (typeof FILTERS)[number];

const renderCategoryIcon = (icon: SkillCategory["icon"]) => {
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
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const visibleCategories = useMemo(
    () =>
      activeFilter === "All"
        ? CATEGORIES
        : CATEGORIES.filter((cat) => cat.filterGroup === activeFilter),
    [activeFilter]
  );

  const marqueeRowA = useMemo(
    () => CATEGORIES.slice(0, 3).flatMap((c) => c.skills),
    []
  );
  const marqueeRowB = useMemo(
    () => CATEGORIES.slice(3).flatMap((c) => c.skills),
    []
  );

  const handleSpotlight = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section className="techstack-section" aria-label="Tech Stack">
      <TechBackdrop3D />

      <div className="techstack-content">
        <ScrollReveal variant="blur" duration={800}>
          <p className="caption-3 techstack-eyebrow">TECHNICAL ARSENAL</p>
          <h2 className="techstack-heading">TECH STACK</h2>
          <p className="body-3 techstack-subtitle">
            Grouped across cloud infrastructure, observability, full stack platforms, and AI APIs.
          </p>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={100} duration={700}>
          <div
            className="tech-filter-bar"
            role="group"
            aria-label="Filter tech stack categories"
          >
            {FILTERS.map((tab) => (
              <button
                key={tab}
                type="button"
                className={`tech-filter-btn button-sm ${
                  activeFilter === tab ? "is-active" : ""
                }`}
                onClick={() => setActiveFilter(tab)}
                aria-pressed={activeFilter === tab}
                data-cursor="disable"
              >
                {tab}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="tech-bento-grid">
          {visibleCategories.map((cat, idx) => (
            <ScrollReveal
              key={`${activeFilter}-${cat.id}`}
              variant="up"
              delay={idx * 85}
              duration={720}
              className={cat.wide && activeFilter === "All" ? "tech-bento-wide" : ""}
            >
              <article
                className="tech-bento-card spotlight-card"
                onMouseMove={handleSpotlight}
              >
                <div className="tech-bento-header">
                  <div className="tech-bento-title-wrap">
                    <span className="tech-bento-icon" aria-hidden="true">
                      {renderCategoryIcon(cat.icon)}
                    </span>
                    <div>
                      <h3 className="title-1">{cat.title}</h3>
                      <p className="caption-2 tech-bento-sub">{cat.subtitle}</p>
                    </div>
                  </div>
                  <span className="tech-count-badge caption-4">
                    {String(cat.skills.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="tech-chip-grid">
                  {cat.skills.map((skill) => (
                    <div key={skill.name} className="tech-pill">
                      <span className="tech-pill-icon">
                        <TechIcon iconKey={skill.iconKey} size={20} />
                      </span>
                      <span className="caption-1 tech-pill-label">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Dual Opposing Smooth Marquee Ribbons */}
        <ScrollReveal variant="up" delay={140} duration={750}>
          <div className="tech-marquee-band" aria-hidden="true">
            <div className="tech-marquee-track">
              {[...marqueeRowA, ...marqueeRowA].map((skill, idx) => (
                <span key={`a-${idx}`} className="tech-marquee-pill caption-4">
                  <TechIcon iconKey={skill.iconKey} size={16} />
                  <span>{skill.name}</span>
                </span>
              ))}
            </div>
            <div className="tech-marquee-track is-reverse">
              {[...marqueeRowB, ...marqueeRowB].map((skill, idx) => (
                <span key={`b-${idx}`} className="tech-marquee-pill caption-4">
                  <TechIcon iconKey={skill.iconKey} size={16} />
                  <span>{skill.name}</span>
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
