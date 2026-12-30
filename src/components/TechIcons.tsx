import React from "react";

interface TechIconProps {
  iconKey: string;
  size?: number;
}

const COLORS: Record<string, string> = {
  aws: "#FF9900",
  docker: "#2496ED",
  kubernetes: "#326CE5",
  terraform: "#844FBA",
  actions: "#2088FF",
  argocd: "#EF7B4D",
  helm: "#277A9F",
  prometheus: "#E6522C",
  grafana: "#F46800",
  linux: "#FCC624",
  bash: "#4EAA25",
  react: "#61DAFB",
  nodejs: "#5FA04E",
  express: "#FFFFFF",
  mongodb: "#47A248",
  mysql: "#4479A1",
  redis: "#FF4438",
  tailwind: "#38BDF8",
  mui: "#007FFF",
  tanstack: "#FF4154",
  python: "#3776AB",
  java: "#F89820",
  javascript: "#F7DF1E",
  html: "#E34F26",
  css: "#1572B6",
  sql: "#336791",
  sklearn: "#F7931E",
  git: "#F05032",
  github: "#FFFFFF",
  postman: "#FF6C37",
  cloudflare: "#F38020",
  k6: "#7D64FF",
  gemini: "#8E75FF",
  openai: "#10A37F",
  huggingface: "#FFD21E",
};

export const TechIcon: React.FC<TechIconProps> = ({ iconKey, size = 30 }) => {
  const color = COLORS[iconKey] || "#ff4d2d";

  switch (iconKey) {
    case "aws":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <text
            x="16"
            y="16"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="system-ui, sans-serif"
            fontWeight="700"
            fontSize="10"
            letterSpacing="0.5"
          >
            AWS
          </text>
          <path
            d="M5 20.5C10.8 24.5 20.8 24.5 26.5 20.5"
            stroke={color}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M24 19.2L27.2 20.3L25.6 23.3"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "docker":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="6" y="13" width="4" height="3.5" rx="0.5" fill={color} />
          <rect x="11" y="13" width="4" height="3.5" rx="0.5" fill={color} />
          <rect x="16" y="13" width="4" height="3.5" rx="0.5" fill={color} />
          <rect x="11" y="8.5" width="4" height="3.5" rx="0.5" fill={color} />
          <rect x="16" y="8.5" width="4" height="3.5" rx="0.5" fill={color} />
          <path
            d="M4 18H24.5C26.5 18 28 16.5 28.5 14.8C27 14 25.5 14.5 24.5 15.5C23 18 19 24.5 12 24.5C6.5 24.5 4 21 4 18Z"
            fill={color}
          />
        </svg>
      );
    case "kubernetes":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <polygon
            points="16,3 27,9.5 27,22.5 16,29 5,22.5 5,9.5"
            stroke={color}
            strokeWidth="2.2"
            fill={color}
            fillOpacity="0.16"
          />
          <circle cx="16" cy="16" r="4" stroke="#fff" strokeWidth="1.8" />
          <path d="M16 7V12M16 20V25M8.5 11.5L12.5 14M19.5 18L23.5 20.5M23.5 11.5L19.5 14M12.5 18L8.5 20.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "terraform":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <polygon points="5,5 12,9 12,17 5,13" fill={color} />
          <polygon points="13,9.5 20,13.5 20,21.5 13,17.5" fill={color} />
          <polygon points="13,19 20,23 20,30 13,26" fill={color} fillOpacity="0.85" />
          <polygon points="21,13.5 28,9.5 28,17.5 21,21.5" fill="#A78BFA" />
        </svg>
      );
    case "actions":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke={color} strokeWidth="2.2" />
          <polygon points="13,11 22,16 13,21" fill={color} />
        </svg>
      );
    case "argocd":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="10.5" stroke={color} strokeWidth="2.2" />
          <path d="M10 17C10 13 13 10.5 16 10.5C19 10.5 22 13 22 17" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          <circle cx="13.5" cy="16" r="1.3" fill={color} />
          <circle cx="18.5" cy="16" r="1.3" fill={color} />
          <path d="M12.5 20.5H19.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "helm":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="7" stroke={color} strokeWidth="2.2" />
          <circle cx="16" cy="16" r="2.2" fill="#fff" />
          <path d="M16 4V28M4 16H28M7.5 7.5L24.5 24.5M24.5 7.5L7.5 24.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "prometheus":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke={color} strokeWidth="2.2" />
          <path d="M16 7C14 10 12 12 12 15C12 17.5 13.8 19.5 16 19.5C18.2 19.5 20 17.5 20 15C20 12 18 10 16 7Z" fill={color} />
          <path d="M11 22.5H21M13 25H19" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "grafana":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 6C10.5 6 6 10.5 6 16C6 21.5 10.5 26 16 26C21.5 26 26 21.5 26 16C26 13.2 24.8 10.6 22.8 8.8"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="16" cy="16" r="4.5" stroke="#FCD34D" strokeWidth="2" />
          <circle cx="22.8" cy="8.8" r="2" fill={color} />
        </svg>
      );
    case "linux":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <ellipse cx="16" cy="16" rx="7" ry="10" fill="#1F2937" stroke="#fff" strokeWidth="1.6" />
          <ellipse cx="16" cy="18" rx="4.5" ry="6.5" fill="#fff" />
          <circle cx="14" cy="11.5" r="1.1" fill="#fff" />
          <circle cx="18" cy="11.5" r="1.1" fill="#fff" />
          <polygon points="14.5,13.2 17.5,13.2 16,15" fill={color} />
          <path d="M10.5 25.5H14.5M17.5 25.5H21.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "bash":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="24" height="20" rx="4" stroke={color} strokeWidth="2" fill="#111827" />
          <path d="M9.5 13L13.5 16L9.5 19" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 19.5H21.5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "react":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.4" fill={color} />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke={color} strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke={color} strokeWidth="1.6" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke={color} strokeWidth="1.6" transform="rotate(120 16 16)" />
        </svg>
      );
    case "nodejs":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <polygon points="16,4 26.5,10 26.5,22 16,28 5.5,22 5.5,10" stroke={color} strokeWidth="2.2" fill={color} fillOpacity="0.14" />
          <text x="16" y="19" textAnchor="middle" fill="#fff" fontFamily="monospace" fontWeight="700" fontSize="9">JS</text>
        </svg>
      );
    case "express":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <text x="16" y="20" textAnchor="middle" fill="#FFFFFF" fontFamily="system-ui, sans-serif" fontWeight="300" fontSize="14" letterSpacing="-0.5">
            ex
          </text>
        </svg>
      );
    case "mongodb":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 4C16 4 22 11 22 18C22 22.5 18.5 25.8 16 27C13.5 25.8 10 22.5 10 18C10 11 16 4 16 4Z" fill={color} />
          <path d="M16 8V28" stroke="#A7F3D0" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "mysql":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <ellipse cx="16" cy="9" rx="9" ry="3.5" stroke={color} strokeWidth="2" />
          <path d="M7 9V22C7 24 11 25.5 16 25.5C21 25.5 25 24 25 22V9" stroke={color} strokeWidth="2" />
          <path d="M7 15.5C7 17.5 11 19 16 19C21 19 25 17.5 25 15.5" stroke="#F59E0B" strokeWidth="1.6" />
        </svg>
      );
    case "redis":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <polygon points="16,6 27,11 16,16 5,11" fill={color} />
          <path d="M5 16.5L16 21.5L27 16.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 21.5L16 26.5L27 21.5" stroke="#FCA5A5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "tailwind":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M9.5 13.5C10.5 9.8 13 8.5 16 9.5C18.2 10.2 19.3 12 20.8 12.4C22.4 12.8 23.8 12.2 24.8 10.7C23.8 14.4 21.3 15.7 18.3 14.7C16.1 14 15 12.2 13.5 11.8C11.9 11.4 10.5 12 9.5 13.5ZM6.5 20.5C7.5 16.8 10 15.5 13 16.5C15.2 17.2 16.3 19 17.8 19.4C19.4 19.8 20.8 19.2 21.8 17.7C20.8 21.4 18.3 22.7 15.3 21.7C13.1 21 12 19.2 10.5 18.8C8.9 18.4 7.5 19 6.5 20.5Z"
            fill={color}
          />
        </svg>
      );
    case "mui":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M4 23V9L11 13V19L4 23ZM11 13L18 9V21L13 24" stroke={color} strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M21 11L28 7V21L21 25" stroke="#60A5FA" strokeWidth="2.1" strokeLinejoin="round" />
        </svg>
      );
    case "tanstack":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="10.5" stroke={color} strokeWidth="2" />
          <path d="M16 7V15M16 15L11 22M16 15L21 22" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="16" cy="15" r="2.2" fill={color} />
        </svg>
      );
    case "python":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 5C11.5 5 11.5 8 11.5 8V11H16.5V12.5H9.5C9.5 12.5 6 12.3 6 16.8C6 21.3 9.2 21 9.2 21H11V18.2C11 18.2 10.9 15 14.2 15H19C19 15 21.5 15 21.5 12.3V8C21.5 8 21.8 5 16 5Z" fill={color} />
          <path d="M16 27C20.5 27 20.5 24 20.5 24V21H15.5V19.5H22.5C22.5 19.5 26 19.7 26 15.2C26 10.7 22.8 11 22.8 11H21V13.8C21 13.8 21.1 17 17.8 17H13C13 17 10.5 17 10.5 19.7V24C10.5 24 10.2 27 16 27Z" fill="#FFD43B" />
        </svg>
      );
    case "java":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M9 15H21V20C21 23 18.5 25 15 25C11.5 25 9 23 9 20V15Z" stroke={color} strokeWidth="2" />
          <path d="M21 16.5H23.5C24.8 16.5 25.5 17.3 25.5 18.5C25.5 19.7 24.8 20.5 23.5 20.5H21" stroke={color} strokeWidth="1.8" />
          <path d="M13 12C13 10 15 9.5 15 7.5M17.5 12C17.5 10 19.5 9.5 19.5 7.5" stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "javascript":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="5" y="5" width="22" height="22" rx="4" fill={color} />
          <text x="19" y="23" textAnchor="middle" fill="#111" fontFamily="system-ui, sans-serif" fontWeight="700" fontSize="11">JS</text>
        </svg>
      );
    case "html":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <polygon points="6,5 26,5 24,24 16,27 8,24" fill={color} />
          <path d="M11 10H21M11 15H20L19.5 20L16 21.2L12.5 20" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "css":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <polygon points="6,5 26,5 24,24 16,27 8,24" fill={color} />
          <path d="M11 10H21L16 14.8H20.5L19.5 20.5L16 21.6L12.5 20.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "sql":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <ellipse cx="16" cy="9" rx="9" ry="3.5" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="2" />
          <path d="M7 9V22.5C7 24.4 11 26 16 26C21 26 25 24.4 25 22.5V9" stroke={color} strokeWidth="2" />
          <text x="16" y="20" textAnchor="middle" fill="#fff" fontFamily="monospace" fontWeight="700" fontSize="8">SQL</text>
        </svg>
      );
    case "sklearn":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="13" cy="18" r="7" fill="#3499CD" fillOpacity="0.85" />
          <circle cx="21" cy="13" r="5" fill={color} fillOpacity="0.9" />
          <text x="16" y="20" textAnchor="middle" fill="#fff" fontFamily="system-ui, sans-serif" fontWeight="700" fontSize="8">ML</text>
        </svg>
      );
    case "git":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="7.5" y="7.5" width="17" height="17" rx="3" transform="rotate(45 16 16)" fill={color} />
          <circle cx="16" cy="12" r="1.8" fill="#fff" />
          <circle cx="16" cy="20" r="1.8" fill="#fff" />
          <circle cx="20.5" cy="16" r="1.8" fill="#fff" />
          <path d="M16 12V20M16 13.5L20.5 16" stroke="#fff" strokeWidth="1.6" />
        </svg>
      );
    case "github":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 5C9.9 5 5 9.9 5 16C5 20.9 8.2 25 12.6 26.4C13.1 26.5 13.3 26.2 13.3 25.9V23.9C10.2 24.6 9.6 22.6 9.6 22.6C9.1 21.3 8.4 21 8.4 21C7.4 20.3 8.5 20.3 8.5 20.3C9.6 20.4 10.2 21.4 10.2 21.4C11.2 23.1 12.8 22.6 13.4 22.3C13.5 21.6 13.8 21.1 14.1 20.8C11.6 20.5 9.1 19.6 9.1 15.4C9.1 14.2 9.5 13.2 10.2 12.4C10.1 12.1 9.7 11 10.3 9.5C10.3 9.5 11.2 9.2 13.3 10.6C14.2 10.4 15.1 10.3 16 10.3C16.9 10.3 17.8 10.4 18.7 10.6C20.8 9.2 21.7 9.5 21.7 9.5C22.3 11 21.9 12.1 21.8 12.4C22.5 13.2 22.9 14.2 22.9 15.4C22.9 19.6 20.4 20.5 17.9 20.8C18.3 21.1 18.7 21.8 18.7 22.9V25.9C18.7 26.2 18.9 26.5 19.4 26.4C23.8 25 27 20.9 27 16C27 9.9 22.1 5 16 5Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "postman":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11" fill={color} />
          <path d="M12 19L21 11L17 21L15 17L12 19Z" fill="#fff" />
        </svg>
      );
    case "cloudflare":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M9 22H23.5C25.4 22 27 20.5 27 18.6C27 16.9 25.7 15.5 24 15.3C23.3 11.7 20.1 9.5 16.5 9.5C13.3 9.5 10.6 11.5 9.7 14.4C7.2 14.6 5.5 16.6 5.5 18.8C5.5 20.6 7.1 22 9 22Z" fill={color} />
        </svg>
      );
    case "k6":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <polygon points="16,4 27,10 27,22 16,28 5,22 5,10" stroke={color} strokeWidth="2.2" fill={color} fillOpacity="0.16" />
          <text x="16" y="20" textAnchor="middle" fill="#fff" fontFamily="monospace" fontWeight="700" fontSize="11">k6</text>
        </svg>
      );
    case "gemini":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 4C16.8 11.2 20.8 15.2 28 16C20.8 16.8 16.8 20.8 16 28C15.2 20.8 11.2 16.8 4 16C11.2 15.2 15.2 11.2 16 4Z" fill={color} />
        </svg>
      );
    case "openai":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="10.5" stroke={color} strokeWidth="2" />
          <polygon points="16,9 22,12.5 22,19.5 16,23 10,19.5 10,12.5" stroke="#fff" strokeWidth="1.7" />
        </svg>
      );
    case "huggingface":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="10.5" fill={color} />
          <circle cx="12.5" cy="13.5" r="1.4" fill="#1F2937" />
          <circle cx="19.5" cy="13.5" r="1.4" fill="#1F2937" />
          <path d="M12 18C13.2 20 18.8 20 20 18" stroke="#1F2937" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke={color} strokeWidth="2" />
        </svg>
      );
  }
};
