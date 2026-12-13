"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { HoverRollLink } from "@/components/ui/motion";
import { scrollToTarget } from "./SmoothScrollProvider";

export function Footer() {
  return (
    <footer className="w-full max-w-full overflow-hidden border-t border-theme-border pt-7 pb-24 sm:py-8 text-xs text-theme-muted">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 sm:gap-4">
        {/* Identity Line + Mobile Back-to-Top */}
        <div className="flex items-start justify-between gap-4 w-full sm:w-auto">
          <div className="font-mono text-left text-[11px] sm:text-xs leading-relaxed">
            <span className="text-theme-primary/90 font-medium block sm:inline">
              © 2026 Saswat Ranjan Mohanty
            </span>
            <span className="hidden sm:inline"> • </span>
            <span className="text-theme-muted block sm:inline mt-0.5 sm:mt-0">
              Bhubaneswar, India
            </span>
          </div>

          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            aria-label="Back to top"
            title="Back to top"
            className="sm:hidden w-8 h-8 rounded-full border border-theme-border bg-theme-surface hover:border-theme-accent hover:text-theme-accent flex items-center justify-center transition-all active:scale-95 cursor-pointer text-theme-secondary flex-shrink-0"
          >
            <ArrowUp size={13} />
          </button>
        </div>

        {/* Navigation & Socials: Balanced 2-Row Group on Mobile, Single Bar on Desktop */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-5 font-mono text-[11px] sm:text-xs">
          <div className="flex items-center gap-4 sm:gap-5">
            <Link
              href="/projects"
              className="hover:text-theme-primary transition-colors py-0.5"
            >
              Projects
            </Link>
            <Link
              href="/playground"
              className="hover:text-theme-primary transition-colors py-0.5"
            >
              Playground
            </Link>
            <a
              href="/resume"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-theme-primary transition-colors py-0.5"
            >
              Resume
            </a>
          </div>

          <span
            aria-hidden="true"
            className="hidden sm:inline text-theme-border-strong"
          >
            ·
          </span>

          <div className="flex items-center gap-4 sm:gap-5">
            <HoverRollLink
              href="https://github.com/saswat0602"
              label="GitHub"
              target="_blank"
              className="hover:text-theme-primary transition-colors py-0.5"
            />
            <HoverRollLink
              href="https://linkedin.com/in/saswat0602"
              label="LinkedIn"
              target="_blank"
              className="hover:text-theme-primary transition-colors py-0.5"
            />
            <HoverRollLink
              href="mailto:saswatranjan0602@gmail.com"
              label="Email"
              className="hover:text-theme-primary transition-colors py-0.5"
            />

            <button
              type="button"
              onClick={() => scrollToTarget(0)}
              aria-label="Back to top"
              title="Back to top"
              className="hidden sm:flex ml-1 w-8 h-8 rounded-full border border-theme-border bg-theme-surface hover:border-theme-accent hover:text-theme-accent items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer text-theme-secondary flex-shrink-0"
            >
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
