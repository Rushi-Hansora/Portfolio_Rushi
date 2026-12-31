import React, { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

interface ScrollOptions {
  offset?: number;
  duration?: number;
  immediate?: boolean;
}

interface SmoothScrollContextValue {
  scrollTo: (target: number | string | HTMLElement, options?: ScrollOptions) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: (target, options) => {
    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: options?.immediate ? "auto" : "smooth" });
      return;
    }
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: options?.immediate ? "auto" : "smooth" });
  },
});

export const useLenis = () => useContext(SmoothScrollContext);

interface SmoothScrollProviderProps {
  children: React.ReactNode;
  isReady: boolean;
}

export const SmoothScrollProvider: React.FC<SmoothScrollProviderProps> = ({
  children,
  isReady,
}) => {
  const lenisRef = useRef<Lenis | null>(null);
  const isReadyRef = useRef<boolean>(isReady);
  const location = useLocation();
  isReadyRef.current = isReady;

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const syncMotionState = () => {
      const reduced = document.documentElement.getAttribute("data-motion") === "reduced";
      if (reduced || !isReadyRef.current) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    syncMotionState();

    const observer = new MutationObserver(syncMotionState);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });

    return () => {
      observer.disconnect();
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis during preloader; resume and refresh triggers once revealed
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    const reduced = document.documentElement.getAttribute("data-motion") === "reduced";
    if (isReady && !reduced) {
      lenis.start();
      window.setTimeout(() => ScrollTrigger.refresh(), 120);
    } else {
      lenis.stop();
    }
  }, [isReady]);

  // Reset scroll cleanly on route changes (or glide to #hash target)
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!location.hash) {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0 });
      }
      window.setTimeout(() => ScrollTrigger.refresh(), 120);
      return;
    }

    const timer = window.setTimeout(() => {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        if (lenis && document.documentElement.getAttribute("data-motion") !== "reduced") {
          lenis.scrollTo(target, { offset: -90, duration: 1.15 });
        } else {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    }, 150);

    return () => window.clearTimeout(timer);
  }, [location.pathname, location.hash]);

  const scrollTo = useCallback(
    (target: number | string | HTMLElement, options?: ScrollOptions) => {
      const lenis = lenisRef.current;
      const reduced = document.documentElement.getAttribute("data-motion") === "reduced";

      if (lenis && !reduced) {
        lenis.scrollTo(target, {
          offset: options?.offset ?? 0,
          duration: options?.duration ?? 1.25,
          immediate: options?.immediate ?? false,
        });
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "auto" });
      } else {
        const el = typeof target === "string" ? document.querySelector(target) : target;
        el?.scrollIntoView({ behavior: "auto" });
      }
    },
    []
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
};
