import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Medal } from "@phosphor-icons/react";
import { ScrollReveal } from "../components/ScrollReveal";
import { CERTIFICATIONS, PROFILE, PROJECTS } from "../data/portfolioData";

const FILTERS = ["All", "Cloud & DevOps", "Full Stack", "AI & Extensions"] as const;
type FilterType = (typeof FILTERS)[number];

export const MyWorks: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>("All");
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        window.setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "center" }), 100);
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [location.hash]);

  const handleCardSpotlight = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const visibleProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.filterGroup === filter);

  return (
    <main id="main-content" className="subpage-wrap">
      <ScrollReveal variant="left" duration={600}>
        <Link to="/" className="back-button button-sm" data-cursor="disable">
          <ArrowLeft size={16} weight="bold" />
          <span>Back to Home</span>
        </Link>
      </ScrollReveal>

      <ScrollReveal variant="up" delay={80} duration={750}>
        <div className="myworks-hero">
          <div>
            <h1 className="heading-2">All Works</h1>
            <p className="body-3">
              A complete collection of {PROFILE.fullName}&apos;s engineering projects, architectures,
              and verified credentials
            </p>
          </div>

          <div className="filter-pills" role="group" aria-label="Filter projects by category">
            {FILTERS.map((tab) => (
              <button
                key={tab}
                type="button"
                className={`filter-pill button-sm ${filter === tab ? "is-active" : ""}`}
                onClick={() => setFilter(tab)}
                aria-pressed={filter === tab}
                data-cursor="disable"
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {visibleProjects.length === 0 ? (
        <ScrollReveal variant="scale">
          <div className="empty-state-box">
            <p className="title-2">No projects found in this category.</p>
            <button
              type="button"
              className="back-button button-sm"
              onClick={() => setFilter("All")}
              data-cursor="disable"
            >
              Reset filter
            </button>
          </div>
        </ScrollReveal>
      ) : (
        <div className="myworks-grid">
          {visibleProjects.map((project, idx) => (
            <ScrollReveal key={`${filter}-${project.id}`} variant="up" delay={idx * 90} duration={720}>
              <article
                id={project.id}
                className="myworks-card spotlight-card"
                onMouseMove={handleCardSpotlight}
              >
                <div className="myworks-card-img-wrap">
                  <img src={project.image} alt={`${project.title} architecture preview`} />
                </div>

                <div className="myworks-card-body">
                  <div className="myworks-card-meta caption-3">
                    <span>
                      {project.index} · {project.category}
                    </span>
                    <span>{project.period}</span>
                  </div>

                  <h2 className="title-1">{project.title}</h2>
                  <p className="myworks-card-desc body-6">{project.summary}</p>

                  <ul className="myworks-star-list caption-2">
                    <li>
                      <strong>Challenge:</strong> {project.problem}
                    </li>
                    {project.actions.map((action, aIdx) => (
                      <li key={aIdx}>{action}</li>
                    ))}
                    <li>
                      <strong>Outcome:</strong> {project.result}
                    </li>
                  </ul>

                  <div className="myworks-metrics">
                    {project.metrics.map((metric) => (
                      <span key={metric} className="myworks-metric-pill caption-4">
                        {metric}
                      </span>
                    ))}
                  </div>

                  <p className="myworks-tech caption-5">
                    <strong>Stack:</strong> {project.tools}
                  </p>

                  {project.link && (
                    <div className="myworks-card-footer">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="back-button button-sm"
                        data-cursor="disable"
                      >
                        <span>{project.linkLabel || "View Project"}</span>
                        <ArrowUpRight size={15} weight="bold" />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      )}

      <section className="certs-section-box" aria-label="Certifications and Achievements">
        <ScrollReveal variant="left" duration={700}>
          <h2 className="heading-4">Certifications &amp; Education</h2>
        </ScrollReveal>

        <div className="certs-grid">
          <ScrollReveal variant="scale" delay={60} duration={650}>
            <div className="cert-card spotlight-card" onMouseMove={handleCardSpotlight}>
              <div className="myworks-card-meta caption-3">
                <span>EDUCATION</span>
                <span>{PROFILE.educationPeriod}</span>
              </div>
              <h3 className="title-2" style={{ margin: "4px 0" }}>
                {PROFILE.degree}
              </h3>
              <p className="myworks-card-desc body-6" style={{ margin: 0 }}>
                {PROFILE.university} · CPI: <strong>{PROFILE.cpi}</strong>
              </p>
            </div>
          </ScrollReveal>

          {CERTIFICATIONS.map((cert, idx) => (
            <ScrollReveal key={cert.title} variant="scale" delay={120 + idx * 70} duration={650}>
              <div className="cert-card spotlight-card" onMouseMove={handleCardSpotlight}>
                <div className="myworks-card-meta caption-3">
                  <span>{cert.issuer}</span>
                  <span>{cert.date}</span>
                </div>
                <h3 className="title-2" style={{ margin: "4px 0" }}>
                  {cert.title}
                </h3>
                {cert.highlight && (
                  <span className="myworks-metric-pill caption-4" style={{ width: "fit-content" }}>
                    <Medal size={13} weight="fill" style={{ verticalAlign: "middle", marginRight: 4 }} />
                    {cert.highlight}
                  </span>
                )}
                <div style={{ marginTop: "auto", paddingTop: 8 }}>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="career-verify-link caption-1"
                    data-cursor="disable"
                  >
                    <span>{cert.linkLabel}</span>
                    <ArrowUpRight size={14} weight="bold" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </main>
  );
};
