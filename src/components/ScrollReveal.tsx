import React, { useEffect, useRef, useState } from "react";

export type RevealVariant = "up" | "left" | "right" | "scale" | "blur";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  once?: boolean;
  threshold?: number;
  style?: React.CSSProperties;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = "",
  variant = "up",
  delay = 0,
  duration = 750,
  once = false,
  threshold = 0.14,
  style,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const isReduced = document.documentElement.getAttribute("data-motion") === "reduced";
    if (isReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(el);
          } else if (!once) {
            // Re-hide cleanly only when scrolled fully back below/above if desired
            if (entry.boundingClientRect.top > window.innerHeight * 0.92) {
              setVisible(false);
            }
          }
        });
      },
      {
        threshold,
        rootMargin: "0px 0px -48px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, threshold]);

  return (
    <div
      ref={ref}
      className={`scroll-reveal reveal-${variant} ${visible ? "is-visible" : ""} ${className}`}
      style={{
        transitionDelay: visible ? `${delay}ms` : "0ms",
        transitionDuration: `${duration}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
