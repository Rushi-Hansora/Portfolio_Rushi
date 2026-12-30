import React, { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/portfolioData";

interface WordItem {
  word: string;
  globalIndex: number;
  lineIndex: number;
}

export const TaglineReveal: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const lines = PROFILE.taglineLines;
  const wordItems: WordItem[] = [];
  let idxCounter = 0;
  lines.forEach((line, lineIndex) => {
    line.split(" ").forEach((word) => {
      wordItems.push({ word, globalIndex: idxCounter++, lineIndex });
    });
  });

  const totalWords = wordItems.length;

  useEffect(() => {
    const isReduced = document.documentElement.getAttribute("data-motion") === "reduced";
    if (isReduced) {
      setActiveIndex(totalWords - 1);
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    let rafId = 0;
    let scheduled = false;

    const evaluateWords = () => {
      scheduled = false;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      // Words begin illuminating once section top crosses 85% down the viewport
      // and finish when section top reaches 30% from the top.
      const startY = vh * 0.85;
      const endY = vh * 0.3;

      if (rect.top >= startY) {
        setActiveIndex(-1);
        return;
      }

      if (rect.top <= endY) {
        setActiveIndex(totalWords - 1);
        return;
      }

      const progress = Math.min(1, Math.max(0, (startY - rect.top) / (startY - endY)));
      const nextIndex = Math.floor(progress * totalWords) - 1;
      setActiveIndex(nextIndex);
    };

    const scheduleEvaluate = () => {
      if (scheduled) return;
      scheduled = true;
      rafId = requestAnimationFrame(evaluateWords);
    };

    const observer = new IntersectionObserver(
      () => {
        evaluateWords();
      },
      { rootMargin: "150px 0px 150px 0px", threshold: 0 }
    );

    observer.observe(section);
    window.addEventListener("scroll", scheduleEvaluate, { passive: true });
    window.addEventListener("resize", scheduleEvaluate, { passive: true });
    evaluateWords();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleEvaluate);
      window.removeEventListener("resize", scheduleEvaluate);
      cancelAnimationFrame(rafId);
    };
  }, [totalWords]);

  return (
    <section
      ref={sectionRef}
      className="tagline-reveal-section section-container"
      aria-label="Engineering Thesis"
    >
      <div className="tagline-reveal-inner">
        <p className="caption-3 tagline-eyebrow">CORE PHILOSOPHY</p>
        <h2 className="tagline-heading heading-2">
          {lines.map((_line, lineIdx) => {
            const wordsInLine = wordItems.filter((w) => w.lineIndex === lineIdx);
            return (
              <span key={lineIdx} className="tagline-line">
                {wordsInLine.map((item) => {
                  const isActive = item.globalIndex <= activeIndex;
                  return (
                    <span
                      key={item.globalIndex}
                      className={`tagline-word ${isActive ? "is-revealed" : ""}`}
                    >
                      {item.word}
                    </span>
                  );
                })}
              </span>
            );
          })}
        </h2>
      </div>
    </section>
  );
};
