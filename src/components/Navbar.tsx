import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { PROFILE } from "../data/portfolioData";
import { useLenis } from "./SmoothScroll";

interface NavbarProps {
  onSectionScroll?: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSectionScroll }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollTo } = useLenis();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate("/");
      window.setTimeout(() => {
        if (sectionId === "top") {
          scrollTo(0, { duration: 1.1 });
        } else {
          scrollTo(`#${sectionId}`, { offset: -20, duration: 1.2 });
        }
      }, 150);
      return;
    }

    if (onSectionScroll) {
      onSectionScroll(sectionId);
      return;
    }

    if (sectionId === "top") {
      scrollTo(0, { duration: 1.1 });
    } else {
      scrollTo(`#${sectionId}`, { offset: -20, duration: 1.2 });
    }
  };

  const navItems = [
    { label: "ABOUT", id: "about", isCurrent: false },
    { label: "WORK", id: "work", isCurrent: location.pathname === "/myworks" },
    { label: "CONTACT", id: "contact", isCurrent: false },
  ];

  return (
    <>
      <a href="#main-content" className="skip-link button-sm">
        Skip to main content
      </a>
      <div className="nav-fade" aria-hidden="true" />
      <header className="header">
        <div className="header-inner">
          <a
            href={`${import.meta.env.BASE_URL}#`}
            className="navbar-title"
            data-cursor="disable"
            onClick={(e) => handleNavClick(e, "top")}
            aria-label="Rushi Hansora Home"
            aria-current={location.pathname === "/" ? "page" : undefined}
          >
            {PROFILE.monogram}
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="navbar-connect"
            data-cursor="disable"
          >
            {PROFILE.email}
          </a>

          <nav className="header-nav" aria-label="Primary Navigation">
            <ul>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`${import.meta.env.BASE_URL}#${item.id}`}
                    className={`hover-link ${item.isCurrent ? "is-active" : ""}`}
                    data-cursor="disable"
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={item.isCurrent ? "page" : undefined}
                  >
                    <span className="hover-in">
                      <span>{item.label}</span>
                      <span aria-hidden="true">{item.label}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
};
