import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowRight, ArrowUp, ArrowUpRight, CaretDown } from "@phosphor-icons/react";
import {
  PROFILE,
  PROJECTS,
  TIMELINE_ENTRIES,
  WHAT_I_DO_CARDS,
} from "../data/portfolioData";
import { HeroScene3D } from "../components/HeroScene3D";
import { ScrollReveal } from "../components/ScrollReveal";
import { TaglineReveal } from "../components/TaglineReveal";
import { TechStackSection } from "../components/TechStackSection";

gsap.registerPlugin(ScrollTrigger);

interface HomeProps {
  isReady?: boolean;
}

export const Home: React.FC<HomeProps> = ({ isReady = true }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const stageProgressRef = useRef<number>(0);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const workSectionRef = useRef<HTMLElement | null>(null);
  const workTrackRef = useRef<HTMLDivElement | null>(null);

  const [activeWhatCard, setActiveWhatCard] = useState<string>(WHAT_I_DO_CARDS[0].id);
  const [showScrollCue, setShowScrollCue] = useState(true);
  const [reducedMotion, setReducedMotion] = useState<boolean>(
    () => document.documentElement.getAttribute("data-motion") === "reduced"
  );

  const toggleMotion = () => {
    setReducedMotion((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.setAttribute("data-motion", "reduced");
      } else {
        document.documentElement.removeAttribute("data-motion");
      }
      return next;
    });
  };

  useEffect(() => {
    const onScrollCue = () => {
      setShowScrollCue(window.scrollY < 100);
    };
    window.addEventListener("scroll", onScrollCue, { passive: true });
    onScrollCue();
    return () => window.removeEventListener("scroll", onScrollCue);
  }, []);

  useEffect(() => {
    const isReduced = document.documentElement.getAttribute("data-motion") === "reduced";
    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    if (!isReduced) {
      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      tickerFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      if (stageRef.current) {
        ScrollTrigger.create({
          trigger: stageRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate: (self) => {
            stageProgressRef.current = self.progress;
          },
        });
      }

      if (isReduced) return;

      // Scroll-scrubbed glowing vertical timeline beam
      if (timelineRef.current) {
        gsap.fromTo(
          timelineRef.current,
          { scaleY: 0.05 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".career-info",
              start: "top 75%",
              end: "bottom 75%",
              scrub: 0.5,
            },
          }
        );
      }

      // Desktop pinned horizontal Work showcase
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1025px)", () => {
        if (!workSectionRef.current || !workTrackRef.current) return;
        const track = workTrackRef.current;
        const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 40);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: workSectionRef.current,
            start: "top top",
            end: () => `+=${getScrollDistance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });
    }, rootRef);

    return () => {
      ctx.revert();
      if (tickerFn) gsap.ticker.remove(tickerFn);
      lenis?.destroy();
    };
  }, []);

  useEffect(() => {
    const isReduced = document.documentElement.getAttribute("data-motion") === "reduced";
    if (isReduced) return;

    const ctx = gsap.context(() => {
      if (isReady) {
        gsap.fromTo(
          ".hero-stagger",
          { y: 38, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            stagger: 0.14,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
        gsap.fromTo(
          ".character-sticky-layer",
          { opacity: 0.12, scale: 0.92 },
          {
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
        window.setTimeout(() => ScrollTrigger.refresh(), 160);
      } else {
        gsap.set(".hero-stagger", { opacity: 0, y: 38 });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [isReady]);

  const handleCardSpotlight = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  const aboutPills = [
    "B.Tech IT · DDU (2023 to 2027)",
    `CPI: ${PROFILE.cpi}`,
    "AWS Certified Cloud Practitioner",
    "NPTEL Java Top 5% Nationwide",
  ];

  return (
    <main id="main-content" ref={rootRef}>
      {/* ==================== STAGE: HERO -> ABOUT -> WHAT I DO ==================== */}
      <div ref={stageRef} className="hero-about-what-stage">
        <div className="character-sticky-layer" aria-hidden="true">
          <HeroScene3D stageProgressRef={stageProgressRef} />
        </div>

        {/* HERO SECTION */}
        <section id="landingDiv" className="landing-section">
          <div className="landing-circle1" aria-hidden="true" />
          <div className="landing-circle2" aria-hidden="true" />

          <div className="landing-container">
            <div className="landing-intro">
              <h2 className="hero-stagger title-1">Hello! I&apos;m</h2>
              <h1 className="hero-stagger heading-hero hero-shimmer-text">
                {PROFILE.firstName}
                <br />
                {PROFILE.lastName}
              </h1>
            </div>

            <div className="landing-center-spacer">
              <div className="mobile-photo-wrap hero-stagger">
                <div className="mobile-photo-frame">
                  <img
                    src={PROFILE.profileImage}
                    alt={`${PROFILE.fullName} portrait`}
                    className="mobile-photo-img"
                  />
                </div>
              </div>
            </div>

            <div className="landing-info">
              <h3 className="hero-stagger title-1">{PROFILE.heroArticle}</h3>
              <div className="landing-roles-stack">
                <h2 className="landing-info-h2 hero-stagger">{PROFILE.heroRoles[0]}</h2>
                <h2 className="landing-info-sub hero-stagger">{PROFILE.heroRoles[1]}</h2>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToAbout}
            className={`hero-scroll-cue caption-4 ${showScrollCue && isReady ? "is-visible" : ""}`}
            aria-label="Scroll to About section"
            data-cursor="disable"
          >
            <span>SCROLL</span>
            <span className="hero-scroll-line" aria-hidden="true">
              <span className="hero-scroll-dot" />
            </span>
          </button>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="about-section">
          <div className="about-layout">
            <div className="about-me">
              <ScrollReveal variant="left" delay={40}>
                <h3 className="title">
                  ABOUT ME
                  <span className="section-accent-bar" aria-hidden="true" />
                </h3>
              </ScrollReveal>

              <ScrollReveal variant="blur" delay={140} duration={850}>
                <p>{PROFILE.aboutText}</p>
              </ScrollReveal>

              <div className="about-meta-pills">
                {aboutPills.map((pill, idx) => (
                  <ScrollReveal key={pill} variant="scale" delay={200 + idx * 80} duration={600}>
                    <span className="about-meta-pill caption-1">{pill}</span>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* WHAT I DO SECTION */}
        <section id="whatido" className="what-ido-section">
          <div className="what-ido-layout">
            <ScrollReveal variant="left" delay={40}>
              <div className="what-ido-heading">
                <h2 className="title">
                  WHAT
                  <br />I <span className="glow-accent-word">DO</span>
                </h2>
              </div>
            </ScrollReveal>

            <div className="what-ido-spacer" aria-hidden="true" />

            <div className="what-box-in">
              {WHAT_I_DO_CARDS.map((card, idx) => {
                const isActive = activeWhatCard === card.id;
                return (
                  <ScrollReveal key={card.id} variant="right" delay={100 + idx * 140} duration={800}>
                    <div
                      className={`what-content spotlight-card ${isActive ? "is-active" : ""}`}
                      onMouseEnter={() => setActiveWhatCard(card.id)}
                      onMouseMove={handleCardSpotlight}
                    >
                      <span className="corner-bracket corner-tl" aria-hidden="true" />
                      <span className="corner-bracket corner-tr" aria-hidden="true" />
                      <span className="corner-bracket corner-bl" aria-hidden="true" />
                      <span className="corner-bracket corner-br" aria-hidden="true" />

                      <button
                        type="button"
                        className="what-card-header"
                        aria-expanded={isActive}
                        onClick={() => setActiveWhatCard(card.id)}
                        data-cursor="disable"
                      >
                        <div>
                          <h3 className="what-card-title">{card.title}</h3>
                          <p className="what-card-subtitle caption-1">{card.subtitle}</p>
                        </div>
                        <span className="what-chevron" aria-hidden="true">
                          <CaretDown size={16} weight="bold" />
                        </span>
                      </button>

                      <p className="what-card-desc body-6">{card.description}</p>

                      <div className="what-skills-wrap">
                        <div className="what-skills-inner">
                          <p className="what-skills-label caption-3">Skillset &amp; tools</p>
                          <div className="what-tags">
                            {card.skills.map((skill, sIdx) => (
                              <span
                                key={skill}
                                className="what-tag caption-4"
                                style={{ transitionDelay: isActive ? `${sIdx * 30}ms` : "0ms" }}
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* ==================== CAREER, EDUCATION & CREDENTIALS TIMELINE ==================== */}
      <section className="career-section section-container" aria-label="Journey and Credentials">
        <ScrollReveal variant="blur" duration={850}>
          <h2 className="career-heading">
            My journey &amp;
            {"\n"}
            credentials
          </h2>
        </ScrollReveal>

        <div className="career-info">
          <div ref={timelineRef} className="career-timeline" aria-hidden="true">
            <div className="career-dot">
              <span className="career-dot-ping" />
            </div>
          </div>

          {TIMELINE_ENTRIES.map((entry, idx) => (
            <div key={`${entry.year}-${entry.role}`} className="career-info-box">
              <ScrollReveal variant="left" delay={idx * 40} duration={750}>
                <div className="career-info-in">
                  <div className="career-role">
                    <h4>{entry.role}</h4>
                    <h5>{entry.subtitle}</h5>
                  </div>
                  <h3
                    className={`career-year ${
                      entry.year === "Upcoming" ? "is-upcoming" : ""
                    }`}
                  >
                    {entry.year}
                  </h3>
                </div>
              </ScrollReveal>

              <div className="career-spacer" aria-hidden="true" />

              <ScrollReveal variant="right" delay={idx * 40 + 100} duration={750}>
                <div>
                  <p className="career-desc body-6">{entry.description}</p>
                  {entry.link && (
                    <a
                      href={entry.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="career-verify-link caption-1"
                      data-cursor="disable"
                    >
                      <span>{entry.linkLabel || "Verify"}</span>
                      <ArrowUpRight size={14} weight="bold" />
                    </a>
                  )}
                </div>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== MY WORK HORIZONTAL SHOWCASE ==================== */}
      <section id="work" ref={workSectionRef} className="work-section">
        <div className="work-header">
          <ScrollReveal variant="left" duration={750}>
            <h2>
              My <span className="glow-accent-word">Work</span>
            </h2>
          </ScrollReveal>
        </div>

        <div className="work-track-viewport">
          <div ref={workTrackRef} className="work-flex">
            {PROJECTS.map((project, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={project.id}
                  className={`work-box spotlight-card ${reversed ? "is-reversed" : ""}`}
                  onMouseMove={handleCardSpotlight}
                >
                  <div>
                    <div className="work-info-top">
                      <span className="work-number">{project.index}</span>
                      <div className="work-title-group">
                        <h3>{project.title}</h3>
                        <p className="caption-1">
                          {project.category} · {project.period}
                        </p>
                      </div>
                    </div>

                    <div className="work-tools">
                      <h4>Tools and features</h4>
                      <p className="body-6">{project.tools}</p>
                    </div>
                  </div>

                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-image-link"
                      data-cursor="disable"
                      aria-label={`${project.title} (${project.linkLabel || "Open project"})`}
                    >
                      <img src={project.image} alt={`${project.title} architecture preview`} loading="lazy" />
                      <span className="work-link-badge" aria-hidden="true">
                        <ArrowUpRight size={18} weight="bold" />
                      </span>
                    </a>
                  ) : (
                    <Link
                      to={`/myworks#${project.id}`}
                      className="work-image-link"
                      data-cursor="disable"
                      aria-label={`${project.title} case study`}
                    >
                      <img src={project.image} alt={`${project.title} architecture preview`} loading="lazy" />
                      <span className="work-link-badge" aria-hidden="true">
                        <ArrowUpRight size={18} weight="bold" />
                      </span>
                    </Link>
                  )}
                </article>
              );
            })}

            <div className="work-more-box">
              <h3>Want to see more?</h3>
              <p className="body-6">Explore full case studies, metrics &amp; verified certifications</p>
              <Link to="/myworks" className="see-all-btn button-md shimmer-btn" data-cursor="disable">
                <span>See All Works</span>
                <ArrowRight size={18} weight="bold" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== TECH STACK BENTO & MARQUEE ==================== */}
      <TechStackSection />

      {/* ==================== MANDATORY WORD-BY-WORD TAGLINE REVEAL (B11) ==================== */}
      <TaglineReveal />

      {/* ==================== CTA BUTTONS ==================== */}
      <ScrollReveal variant="scale" delay={60} duration={750}>
        <div className="cta-band">
          <Link to="/play" className="cta-btn-glass button-md shimmer-btn" data-cursor="disable">
            <span>Play With Me</span>
            <ArrowRight size={16} weight="bold" />
          </Link>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn-solid button-md shimmer-btn"
            data-cursor="disable"
          >
            <span>Hire Me</span>
            <ArrowRight size={16} weight="bold" />
          </a>
        </div>
      </ScrollReveal>

      {/* ==================== CONTACT / FOOTER ==================== */}
      <footer id="contact" className="contact-section section-container">
        <ScrollReveal variant="blur" duration={800}>
          <h2 className="contact-title">{PROFILE.fullName}</h2>
        </ScrollReveal>

        <div className="contact-flex">
          <ScrollReveal variant="up" delay={80} duration={750}>
            <div className="contact-box">
              <div className="availability-chip caption-4">
                <span className="availability-dot" aria-hidden="true" />
                <span>Available for DevOps &amp; Full Stack roles</span>
              </div>

              <h4 className="caption-1">Email</h4>
              <a
                href={`mailto:${PROFILE.email}`}
                className="contact-value title-2"
                data-cursor="disable"
              >
                {PROFILE.email}
              </a>

              <h4 className="caption-1">Phone</h4>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                className="contact-value title-2"
                data-cursor="disable"
              >
                {PROFILE.phone}
              </a>

              <h4 className="caption-1">Location</h4>
              <p className="title-2">{PROFILE.location}</p>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={180} duration={750}>
            <div className="contact-box">
              <h4 className="caption-1">Social</h4>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-link"
                data-cursor="disable"
              >
                <span>GitHub</span>
                <ArrowUpRight size={18} weight="regular" />
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-link"
                data-cursor="disable"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={18} weight="regular" />
              </a>
              <a
                href={PROFILE.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-link"
                data-cursor="disable"
              >
                <span>LeetCode</span>
                <ArrowUpRight size={18} weight="regular" />
              </a>
              <a
                href={PROFILE.socials.credly}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-link"
                data-cursor="disable"
              >
                <span>Credly</span>
                <ArrowUpRight size={18} weight="regular" />
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={280} duration={750}>
            <div className="contact-box">
              <p className="contact-credit">
                Designed and Developed
                <br />
                by <span>{PROFILE.fullName}</span>
              </p>
              <p className="contact-copyright caption-1">© 2026 {PROFILE.fullName}</p>
              <p className="caption-4 footer-privacy-note">
                Static portfolio · Zero tracking cookies
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="back-to-top-btn button-sm"
                  data-cursor="disable"
                >
                  <span>Back to top</span>
                  <ArrowUp size={14} weight="bold" />
                </button>
                <button
                  type="button"
                  onClick={toggleMotion}
                  className="back-to-top-btn button-sm"
                  data-cursor="disable"
                  aria-pressed={reducedMotion}
                >
                  <span>{reducedMotion ? "Motion: Reduced" : "Motion: Full"}</span>
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </footer>
    </main>
  );
};
