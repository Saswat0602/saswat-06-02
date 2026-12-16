"use client";

import "./SpotlightLoader.css";
import { useEffect, useState, useCallback, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import type { LoaderProps } from "./types";

export function SpotlightLoader({
  onComplete,
  name = "Saswat Ranjan Mohanty",
  title = "Software Engineer • Full-Stack & Applied AI",
}: LoaderProps) {
  const [percent, setPercent] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);
  const reducedMotion = Boolean(useReducedMotion());
  const wrapRef = useRef<HTMLButtonElement>(null);

  const triggerExit = useCallback(() => {
    setClicked((prev) => {
      if (prev) return prev;
      setTimeout(() => {
        onComplete();
      }, reducedMotion ? 220 : 900);
      return true;
    });
  }, [onComplete, reducedMotion]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        triggerExit();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [triggerExit]);

  // Smooth realistic incrementation matching original portfolio
  useEffect(() => {
    let p = 0;
    const interval = setInterval(() => {
      if (reducedMotion) {
        p = Math.min(p + 18, 100);
        setPercent(p);
      } else if (p <= 55) {
        const rand = Math.round(Math.random() * 6) + 2;
        p = Math.min(p + rand, 100);
        setPercent(p);
      } else if (p < 100) {
        const rand = Math.round(Math.random() * 4) + 1;
        p = Math.min(p + rand, 100);
        setPercent(p);
      }
      if (p >= 100) {
        clearInterval(interval);
      }
    }, reducedMotion ? 25 : 45);

    return () => clearInterval(interval);
  }, [reducedMotion]);

  // Sequence completion: 100% -> reveal welcome -> expand portal -> onComplete
  useEffect(() => {
    if (percent >= 100) {
      let t2: ReturnType<typeof setTimeout> | undefined;
      const t1 = setTimeout(() => {
        setLoaded(true);
        t2 = setTimeout(() => {
          triggerExit();
        }, reducedMotion ? 200 : 900);
      }, reducedMotion ? 120 : 400);
      return () => {
        clearTimeout(t1);
        if (t2) clearTimeout(t2);
      };
    }
  }, [percent, reducedMotion, triggerExit]);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    wrapRef.current.style.setProperty("--mouse-x", `${x}px`);
    wrapRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  const marqueeItems = [
    title.toUpperCase(),
    "FULL STACK & AI DEVELOPER",
    "REACT & REACT NATIVE",
    "AWS BEDROCK & RAG PIPELINES",
    "SOFTWARE ENGINEER • NETTANTRA TECHNOLOGIES",
    "SCALABLE WEB & MOBILE APPS",
  ];

  return (
    <>
      <div className="loading-header">
        <span className="loader-title">
          {name.replace(/\s+/g, "")}
        </span>

        {/* Obstacle jumping game from reference */}
        <div aria-hidden="true" className={`loaderGame ${clicked ? "loader-out" : ""}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, index) => (
                <div className="loaderGame-line" key={index} />
              ))}
            </div>
            <div className="loaderGame-ball" />
          </div>
        </div>
      </div>

      <div className="loading-screen">
        <span className="sr-only" role="status" aria-live="polite">
          {loaded ? "Portfolio ready. Entering site." : "Loading portfolio."}
        </span>

        {/* Background Scrolling Marquee */}
        <div aria-hidden="true" className="loading-marquee">
          <div className="loading-marquee-inner">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span key={idx}>&nbsp; {item} &nbsp;</span>
            ))}
          </div>
        </div>

        {/* Center Interactive Expanding Capsule */}
        <button
          type="button"
          ref={wrapRef}
          className={`loading-wrap ${clicked ? "loading-clicked" : ""}`}
          onMouseMove={handleMouseMove}
          onClick={triggerExit}
          aria-label="Enter portfolio (press Escape or click to continue)"
        >
          <div className="loading-hover" />
          <div className={`loading-button ${loaded ? "loading-complete" : ""}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{percent}%</span>
                </div>
              </div>
              <div className="loading-box" />
            </div>

            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </button>

        {/* GPU-composited portal expansion (zero layout shift on exit) */}
        <div
          aria-hidden="true"
          className={`loading-portal ${clicked ? "loading-portal-open" : ""}`}
        />
      </div>
    </>
  );
}
