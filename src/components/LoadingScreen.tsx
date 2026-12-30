import React, { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/portfolioData";

interface LoadingScreenProps {
  onComplete: () => void;
}

const MILESTONES = [
  { label: "INIT", at: 0 },
  { label: "BUILD", at: 34 },
  { label: "DEPLOY", at: 68 },
  { label: "READY", at: 100 },
] as const;

function getStageLabel(progress: number, ready: boolean): string {
  if (ready) return "SYSTEMS READY · WELCOME";
  if (progress < 34) return "INITIALIZING CLOUD WORKSPACE";
  if (progress < 68) return "MOUNTING THREE.JS & GSAP STAGE";
  return "LOADING DEVOPS & MERN MODULES";
}

function getStepDelay(nextVal: number): number {
  if (nextVal <= 28) return 26;
  if (nextVal <= 62) return 34;
  if (nextVal <= 88) return 46;
  return 72;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [expanding, setExpanding] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [glowPos, setGlowPos] = useState({ x: 140, y: 36 });

  const btnRef = useRef<HTMLButtonElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  const cancelledRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  onCompleteRef.current = onComplete;

  useEffect(() => {
    const isReduced = document.documentElement.getAttribute("data-motion") === "reduced";
    if (isReduced) {
      setProgress(100);
      setReady(true);
      onCompleteRef.current();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.scrollTo({ top: 0 });
    cancelledRef.current = false;

    const addTimer = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timersRef.current.push(id);
      return id;
    };

    // Strict +1 step-by-step incrementer (never jumps 0 -> 100 on slow frames)
    let current = 0;

    const tick = () => {
      if (cancelledRef.current) return;
      current = Math.min(100, current + 1);
      setProgress(current);

      if (current < 100) {
        addTimer(tick, getStepDelay(current));
      } else {
        // Hold briefly at 100% so user sees the finished count cleanly
        addTimer(() => {
          if (cancelledRef.current) return;
          setReady(true);

          addTimer(() => {
            if (cancelledRef.current) return;
            setExpanding(true);

            addTimer(() => {
              if (cancelledRef.current) return;
              btnRef.current?.blur();
              setLeaving(true);

              addTimer(() => {
                if (!cancelledRef.current) {
                  document.body.style.overflow = prevOverflow;
                  onCompleteRef.current();
                }
              }, 680);
            }, 820);
          }, 920);
        }, 420);
      }
    };

    // Short initial pause so 00% renders visibly before counting begins
    addTimer(tick, 280);

    return () => {
      cancelledRef.current = true;
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    setGlowPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const enterImmediately = () => {
    if (expanding || leaving) return;
    cancelledRef.current = true;
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    btnRef.current?.blur();
    setProgress(100);
    setReady(true);
    setExpanding(true);

    const t1 = window.setTimeout(() => {
      setLeaving(true);
      const t2 = window.setTimeout(() => {
        document.body.style.overflow = "";
        onCompleteRef.current();
      }, 560);
      timersRef.current.push(t2);
    }, 620);
    timersRef.current.push(t1);
  };

  const bars = Array.from({ length: 27 }, (_, idx) => idx);
  const stageText = getStageLabel(progress, ready);

  // SVG progress ring geometry around pill
  const ringPerimeter = 2 * (232 + 78) + 2 * Math.PI * 44;
  const ringOffset = ringPerimeter * (1 - progress / 100);

  return (
    <div
      className={`loading-screen ${leaving ? "is-leaving" : ""}`}
      aria-hidden={leaving}
    >
      <div className="loading-grid-bg" aria-hidden="true" />
      <div className="loading-scanline" aria-hidden="true" />
      <div className="loading-ambient-orb orb-1" aria-hidden="true" />
      <div className="loading-ambient-orb orb-2" aria-hidden="true" />

      {/* Floating geometric accents */}
      <div className="loading-float-shapes" aria-hidden="true">
        <span className="float-shape shape-a">+</span>
        <span className="float-shape shape-b" />
        <span className="float-shape shape-c">+</span>
        <span className="float-shape shape-d" />
      </div>

      <div className="loading-header">
        <div className="loader-brand-wrap">
          <span className="loader-emblem-spin" aria-hidden="true" />
          <span className="loader-title">{PROFILE.loaderBrand}</span>
        </div>

        <span className="loader-header-meta">AWS · KUBERNETES · MERN</span>

        <div className="loader-game" aria-hidden="true">
          {bars.map((idx) => (
            <span
              key={idx}
              className="loader-bar"
              style={{
                animationDelay: `${(idx % 9) * 0.09}s`,
                animationDuration: `${0.75 + (idx % 5) * 0.16}s`,
              }}
            />
          ))}
          <span className="loader-ball" />
        </div>
      </div>

      <div className="loading-marquee-wrap" aria-hidden="true">
        <div className="loading-marquee-track is-reverse">
          {[0, 1, 2, 3].map((item) => (
            <span key={item} className="loading-marquee-item is-outline">
              <span>AWS</span>
              <span className="loading-marquee-dot is-accent" />
              <span>KUBERNETES</span>
              <span className="loading-marquee-dot is-accent" />
              <span>TERRAFORM</span>
              <span className="loading-marquee-dot is-accent" />
              <span>CI/CD</span>
              <span className="loading-marquee-dot is-accent" />
            </span>
          ))}
        </div>

        <div className="loading-marquee-track">
          {[0, 1, 2, 3].map((item) => (
            <span key={item} className="loading-marquee-item">
              <span>{PROFILE.heroRoles[0]}</span>
              <span className="loading-marquee-dot" />
              <span>{PROFILE.heroRoles[1]}</span>
              <span className="loading-marquee-dot" />
            </span>
          ))}
        </div>

        <div className="loading-marquee-track is-reverse">
          {[0, 1, 2, 3].map((item) => (
            <span key={item} className="loading-marquee-item is-outline">
              <span>REACT.JS</span>
              <span className="loading-marquee-dot is-accent" />
              <span>NODE.JS</span>
              <span className="loading-marquee-dot is-accent" />
              <span>DOCKER</span>
              <span className="loading-marquee-dot is-accent" />
              <span>MLOPS</span>
              <span className="loading-marquee-dot is-accent" />
            </span>
          ))}
        </div>
      </div>

      <div className="loading-center">
        <div className="loading-pill-stage">
          <span className="loading-orbit-ring is-outer" aria-hidden="true" />
          <span className="loading-orbit-ring" aria-hidden="true" />

          {/* Smooth SVG pill-perimeter progress stroke */}
          <svg
            className={`loading-ring-svg ${expanding ? "is-fading" : ""}`}
            viewBox="0 0 328 112"
            aria-hidden="true"
          >
            <rect
              x="4"
              y="4"
              width="320"
              height="104"
              rx="52"
              fill="none"
              stroke="rgba(11, 11, 12, 0.1)"
              strokeWidth="2"
            />
            <rect
              x="4"
              y="4"
              width="320"
              height="104"
              rx="52"
              fill="none"
              stroke="url(#loaderRingGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={ringPerimeter}
              strokeDashoffset={ringOffset}
            />
            <defs>
              <linearGradient id="loaderRingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#c93218" />
                <stop offset="55%" stopColor="#ff4d2d" />
                <stop offset="100%" stopColor="#ff8566" />
              </linearGradient>
            </defs>
          </svg>

          {ready && !expanding && (
            <>
              <span className="loading-welcome-pulse" aria-hidden="true" />
              <span className="loading-welcome-pulse is-delayed" aria-hidden="true" />
            </>
          )}

          <button
            ref={btnRef}
            type="button"
            className={`loading-button ${expanding ? "is-expanding" : ""}`}
            onMouseMove={handleMouseMove}
            onClick={enterImmediately}
            aria-label="Enter portfolio"
          >
            <span
              className="loading-button-glow"
              style={{ left: `${glowPos.x}px`, top: `${glowPos.y}px` }}
            />
            <span className="loading-button-text">
              <span className="loading-counter-digits">
                {ready ? "WELCOME" : `LOADING ${String(progress).padStart(2, "0")}%`}
              </span>
              <span className="loading-cursor-box" aria-hidden="true" />
            </span>
            <span
              className="loading-progress-bar"
              style={{ width: `${progress}%` }}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className={`loading-status-readout ${expanding ? "is-fading" : ""}`}>
          <span className="loading-stage-label">{stageText}</span>

          <div className="loading-milestones" aria-hidden="true">
            {MILESTONES.map((step) => {
              const done = progress >= step.at;
              return (
                <span key={step.label} className={`loading-milestone ${done ? "is-done" : ""}`}>
                  <span className="milestone-dot" />
                  <span>{step.label}</span>
                </span>
              );
            })}
          </div>

          <span className="loading-skip-hint">Click pill to enter anytime</span>
        </div>
      </div>

      <div className="loading-footer" aria-hidden="true">
        <span>NADIAD · GUJARAT · INDIA</span>
        <span>{String(progress).padStart(2, "0")} / 100 · PORTFOLIO 2026</span>
      </div>
    </div>
  );
};
