import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<"default" | "icons" | "hidden">("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const isReduced = document.documentElement.getAttribute("data-motion") === "reduced";
    if (isCoarse || isReduced || !cursorRef.current) return;

    const el = cursorRef.current;
    // Animate strictly transform (x/y) without mutating layout left/top properties
    const xTo = gsap.quickTo(el, "x", { duration: 0.28, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.28, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest("[data-cursor]") as HTMLElement | null;

      if (cursorZone) {
        const attr = cursorZone.getAttribute("data-cursor");
        if (attr === "icons") {
          setMode("icons");
          const rect = cursorZone.getBoundingClientRect();
          xTo(rect.left + rect.width / 2);
          yTo(rect.top + rect.height / 2);
          return;
        }
        if (attr === "disable") {
          setMode("hidden");
          xTo(e.clientX);
          yTo(e.clientY);
          return;
        }
      }

      setMode("default");
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`cursor-main ${visible ? "is-visible" : ""} ${
        mode === "icons" ? "is-icons" : mode === "hidden" ? "is-hidden" : ""
      }`}
    />
  );
};
