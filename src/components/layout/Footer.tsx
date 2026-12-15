"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { HoverRollLink } from "@/components/ui/motion";
import { scrollToTarget } from "./SmoothScrollProvider";

export function Footer() {
  return (
    <footer className="w-full max-w-full overflow-hidden border-t border-theme-border/80 pt-8 pb-14 sm:py-8 text-xs text-theme-muted">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col items-center text-center sm:flex-row sm:items-center sm:justify-between sm:text-left gap-5 sm:gap-4">
        {/* Identity Line (city never orphans onto its own line on narrow screens) */}
        <div className="font-mono text-[11px] sm:text-xs leading-relaxed">
          <span className="text-theme-primary/90 font-medium block sm:inline">
            © 2026 Saswat Ranjan Mohanty
          </span>
          <span className="hidden sm:inline text-theme-border-strong mx-2">·</span>
          <span className="text-theme-muted block sm:inline mt-0.5 sm:mt-0">
            Bhubaneswar, India
          </span>
        </div>

        {/* Navigation, Socials & Collision-Free Top Trigger: Balanced 2-Row Group on Mobile */}
        <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-5 font-mono text-[11px] sm:text-xs">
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
              href="https://github.com/Saswat0602"
              label="GitHub"
              target="_blank"
              className="hover:text-theme-primary transition-colors py-0.5"
            />
            <HoverRollLink
              href="https://www.linkedin.com/in/saswat0602"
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
              className="sm:ml-1 inline-flex items-center gap-1 text-theme-accent hover:text-theme-primary transition-colors cursor-pointer py-0.5 sm:w-8 sm:h-8 sm:rounded-full sm:border sm:border-theme-border sm:bg-theme-surface sm:hover:border-theme-accent sm:justify-center sm:text-theme-secondary sm:hover:scale-105 active:scale-95 flex-shrink-0"
            >
              <span className="sm:hidden">Top</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
