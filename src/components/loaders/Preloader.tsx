"use client";

import { useState, useCallback, useEffect } from "react";
import { CurtainLoader } from "./CurtainLoader";
import { SpotlightLoader } from "./SpotlightLoader";
import type { LoaderVariant } from "./types";
import { siteConfig } from "@/config/site";
import { userData } from "@/lib/data";

interface PreloaderProps {
  children: React.ReactNode;
}

// In-memory flag: only true during client-side SPA navigation within the same session.
// Resets to false on every page refresh / full page load so the intro plays reliably.
let hasRunLoaderOnce = false;

export function Preloader({ children }: PreloaderProps) {
  const [selectedVariant] = useState<LoaderVariant>(siteConfig.defaultLoader);
  const [isLoading, setIsLoading] = useState(!hasRunLoaderOnce);

  // Lock body scroll and mark sibling header/footer inert while loader overlay is active
  useEffect(() => {
    const landmarkElements = Array.from(
      document.querySelectorAll<HTMLElement>("body > header, body > footer")
    );

    if (isLoading) {
      document.body.style.overflow = "hidden";
      landmarkElements.forEach((el) => {
        el.inert = true;
        el.setAttribute("aria-hidden", "true");
      });
    } else {
      document.body.style.overflow = "";
      landmarkElements.forEach((el) => {
        el.inert = false;
        el.removeAttribute("aria-hidden");
      });
    }

    return () => {
      document.body.style.overflow = "";
      landmarkElements.forEach((el) => {
        el.inert = false;
        el.removeAttribute("aria-hidden");
      });
    };
  }, [isLoading]);

  // Clean up any legacy sessionStorage flags from previous sessions
  useEffect(() => {
    try {
      sessionStorage.removeItem("portfolio_intro_seen");
    } catch {}
  }, []);

  const handleComplete = useCallback(() => {
    hasRunLoaderOnce = true;
    setIsLoading(false);
  }, []);

  return (
    <>
      {isLoading && (
        <>
          {selectedVariant === "spotlight" && (
            <SpotlightLoader
              onComplete={handleComplete}
              name={userData.name}
              title={userData.title}
              skills={userData.about.skills}
            />
          )}

          {selectedVariant === "curtain" && (
            <CurtainLoader
              onComplete={handleComplete}
              name={userData.name}
              title={userData.title}
              skills={userData.about.skills}
            />
          )}

          {selectedVariant === "custom3" && (
            <SpotlightLoader
              onComplete={handleComplete}
              name={userData.name}
              title={userData.title}
              skills={userData.about.skills}
            />
          )}
        </>
      )}

      {/* Main App Content - immediately visible if loader already ran, inert & hidden while loading */}
      <div
        aria-hidden={isLoading}
        inert={isLoading}
        className={`transition-opacity duration-300 ease-out ${
          isLoading ? "opacity-0 pointer-events-none select-none" : "opacity-100"
        }`}
      >
        {children}
      </div>
    </>
  );
}
