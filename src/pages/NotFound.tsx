import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, House, WarningCircle } from "@phosphor-icons/react";
import { PROFILE } from "../data/portfolioData";

export const NotFound: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <main id="main-content" className="subpage-wrap notfound-wrap">
      <div className="notfound-card">
        <div className="notfound-badge caption-3">
          <WarningCircle size={16} weight="bold" />
          <span>404 · ROUTE NOT FOUND</span>
        </div>

        <h1 className="heading-1 notfound-heading">This route is outside the cluster.</h1>
        <p className="body-3 notfound-desc">
          The page you requested does not exist on {PROFILE.fullName}&apos;s portfolio. Head back to
          the main stage or browse the project archive.
        </p>

        <div className="notfound-actions">
          <Link to="/" className="cta-btn-solid button-md" data-cursor="disable">
            <House size={18} weight="bold" />
            <span>Return Home</span>
          </Link>
          <Link to="/myworks" className="cta-btn-glass button-md" data-cursor="disable">
            <ArrowLeft size={18} weight="bold" />
            <span>Browse All Works</span>
          </Link>
        </div>
      </div>
    </main>
  );
};
