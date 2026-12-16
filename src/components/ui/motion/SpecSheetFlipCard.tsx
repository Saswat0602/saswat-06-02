'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FlipHorizontal } from 'lucide-react';

export interface SpecSheetFrontControls {
  flip: () => void;
  isFlipped: boolean;
}

export interface SpecSheetBackControls {
  unflip: () => void;
  isFlipped: boolean;
}

interface SpecSheetFlipCardProps {
  front: React.ReactNode | ((controls: SpecSheetFrontControls) => React.ReactNode);
  back: React.ReactNode | ((controls: SpecSheetBackControls) => React.ReactNode);
  className?: string;
  flipButtonLabel?: string;
}

export function SpecSheetFlipCard({
  front,
  back,
  className = 'h-full w-full',
  flipButtonLabel = 'Specs',
}: SpecSheetFlipCardProps) {
  const [flipped, setFlipped] = useState(false);
  const [flipCount, setFlipCount] = useState(0);
  const frontFaceRef = useRef<HTMLDivElement>(null);
  const defaultFlipBtnRef = useRef<HTMLButtonElement>(null);
  const backBtnRef = useRef<HTMLButtonElement>(null);

  const flip = useCallback(() => {
    setFlipCount((c) => c + 1);
    setFlipped(true);
  }, []);

  const unflip = useCallback(() => {
    setFlipCount((c) => c + 1);
    setFlipped(false);
  }, []);

  useEffect(() => {
    if (flipCount === 0) return;
    const rafId = requestAnimationFrame(() => {
      if (flipped) {
        backBtnRef.current?.focus({ preventScroll: true });
      } else {
        const restoreTarget =
          defaultFlipBtnRef.current ??
          frontFaceRef.current?.querySelector<HTMLElement>(
            'button[aria-label*="Technical Specifications"]'
          );
        restoreTarget?.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [flipped, flipCount]);

  const usesCustomFrontControls = typeof front === 'function';

  return (
    <div
      className={`group relative [perspective:1200px] ${className}`}
    >
      {/* 3D Flipping Card Container */}
      <div
        className="relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] motion-reduce:transition-none"
        style={{
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Front Face */}
        <div
          ref={frontFaceRef}
          aria-hidden={flipped}
          inert={flipped}
          className={`h-full w-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] ${
            flipped ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
        >
          {typeof front === 'function' ? front({ flip, isFlipped: flipped }) : front}
          {!usesCustomFrontControls && (
            <button
              ref={defaultFlipBtnRef}
              type="button"
              tabIndex={flipped ? -1 : 0}
              onClick={(e) => {
                e.stopPropagation();
                flip();
              }}
              className="absolute top-6 right-6 lg:top-7 lg:right-7 z-20 inline-flex items-center gap-1.5 rounded-lg border border-theme-border bg-theme-surface/95 px-2.5 py-1 text-xs font-mono font-medium text-theme-secondary transition-colors hover:border-theme-accent hover:text-theme-primary active:scale-95 cursor-pointer"
              aria-label="View Technical Specifications"
            >
              <FlipHorizontal className="h-3 w-3 text-theme-accent" />
              <span>{flipButtonLabel}</span>
            </button>
          )}
        </div>

        {/* Back Face (Technical Spec Sheet) */}
        <div
          aria-hidden={!flipped}
          inert={!flipped}
          className={`absolute inset-0 h-full w-full overflow-hidden rounded-2xl border border-theme-border-strong bg-theme-surface p-6 lg:p-7 [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)] shadow-xl flex flex-col justify-between ${
            flipped ? 'pointer-events-auto z-20' : 'pointer-events-none z-0'
          }`}
        >
          <div className="relative z-10 flex items-center justify-between border-b border-theme-border/60 pb-3.5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-theme-accent animate-pulse" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-theme-primary">
                Technical Specifications
              </span>
            </div>
            <button
              ref={backBtnRef}
              type="button"
              tabIndex={flipped ? 0 : -1}
              onClick={(e) => {
                e.stopPropagation();
                unflip();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-theme-border bg-theme-elevated px-2.5 py-1 text-xs font-mono text-theme-secondary hover:text-theme-primary hover:border-theme-accent transition-colors cursor-pointer"
            >
              <FlipHorizontal className="h-3 w-3 text-theme-accent" />
              <span>Back</span>
            </button>
          </div>

          <div className="relative z-10 flex-1 overflow-y-auto pt-4">
            {typeof back === 'function' ? back({ unflip, isFlipped: flipped }) : back}
          </div>
        </div>
      </div>
    </div>
  );
}
