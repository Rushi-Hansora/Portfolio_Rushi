import React from "react";
import { Code, FileText, GithubLogo, LinkedinLogo, Medal } from "@phosphor-icons/react";
import { PROFILE } from "../data/portfolioData";

export const SocialOverlay: React.FC = () => {
  const handleIconMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.28;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
    el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  };

  const handleIconLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.transform = "translate3d(0px, 0px, 0)";
  };

  return (
    <>
      <aside className="icons-section" data-cursor="icons" aria-label="Social Links">
        <a
          href={PROFILE.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon-link"
          aria-label="GitHub"
          onMouseMove={handleIconMove}
          onMouseLeave={handleIconLeave}
        >
          <GithubLogo size={20} weight="regular" />
        </a>
        <a
          href={PROFILE.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon-link"
          aria-label="LinkedIn"
          onMouseMove={handleIconMove}
          onMouseLeave={handleIconLeave}
        >
          <LinkedinLogo size={20} weight="regular" />
        </a>
        <a
          href={PROFILE.socials.leetcode}
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon-link"
          aria-label="LeetCode"
          onMouseMove={handleIconMove}
          onMouseLeave={handleIconLeave}
        >
          <Code size={20} weight="regular" />
        </a>
        <a
          href={PROFILE.socials.credly}
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon-link"
          aria-label="Credly AWS Badges"
          onMouseMove={handleIconMove}
          onMouseLeave={handleIconLeave}
        >
          <Medal size={20} weight="regular" />
        </a>
      </aside>

      <a
        href={PROFILE.resumePdf}
        download="Rushi_Hansora_Resume.pdf"
        className="resume-button button-sm"
        data-cursor="disable"
        aria-label="Download Rushi Hansora Resume PDF"
      >
        <span>RESUME</span>
        <FileText size={16} weight="regular" />
      </a>
    </>
  );
};
