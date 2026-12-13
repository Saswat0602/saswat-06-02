"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Home, Layers } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import type { Theme } from "@/components/theme/ThemeContext";
import { CoordinateInkButton } from "@/components/ui/CoordinateInkButton";

interface ParticleTarget {
  x: number;
  y: number;
}

interface SwarmParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  size: number;
  colorIndex: number;
}

interface ShockRing {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
}

const MORPH_WORDS = ["404", "OOPS!", "LOST?", "HOME"] as const;

const DARK_PALETTE = [
  "#38bdf8",
  "#818cf8",
  "#7dd3fc",
  "#c084fc",
  "#22d3ee",
  "#f8fafc",
] as const;

const LIGHT_PALETTE = [
  "#0284c7",
  "#2563eb",
  "#4f46e5",
  "#0ea5e9",
  "#0369a1",
  "#0f172a",
] as const;

function getPalette(theme: Theme): readonly string[] {
  return theme === "dark" ? DARK_PALETTE : LIGHT_PALETTE;
}

function sampleParticleTargets(
  word: string,
  width: number,
  height: number,
  fontSpec: string
): ParticleTarget[] {
  const off = document.createElement("canvas");
  off.width = Math.max(1, Math.floor(width));
  off.height = Math.max(1, Math.floor(height));
  const octx = off.getContext("2d");
  if (!octx) return [];

  const isMobile = width < 640;
  const maxWidthRatio = word.length > 3 ? 0.22 : 0.3;
  const fontSize = Math.round(Math.min(width * maxWidthRatio, height * 0.34, 240));
  const centerY = height * (isMobile ? 0.34 : 0.4);

  octx.fillStyle = "#ffffff";
  octx.font = `900 ${fontSize}px ${fontSpec}`;
  octx.textAlign = "center";
  octx.textBaseline = "middle";
  octx.fillText(word, width * 0.5, centerY);

  const pixels = octx.getImageData(0, 0, off.width, off.height).data;
  const rawTargets: ParticleTarget[] = [];
  const gap = isMobile ? 5 : 6;

  for (let y = 0; y < off.height; y += gap) {
    for (let x = 0; x < off.width; x += gap) {
      if (pixels[(y * off.width + x) * 4 + 3] > 140) {
        rawTargets.push({ x, y });
      }
    }
  }

  const maxCount = isMobile ? 720 : 1150;
  if (rawTargets.length <= maxCount) return rawTargets;

  const step = rawTargets.length / maxCount;
  const sampled: ParticleTarget[] = [];
  for (let i = 0; i < maxCount; i++) {
    sampled.push(rawTargets[Math.floor(i * step)]);
  }
  return sampled;
}

function buildSwarm(
  targets: ParticleTarget[],
  existing: SwarmParticle[],
  width: number,
  height: number,
  paletteLen: number
): SwarmParticle[] {
  const isMobile = width < 640;
  const spread = Math.min(width, height) * 0.08;

  return targets.map((t, i) => {
    const size = isMobile ? 1.1 + Math.random() * 0.9 : 1.35 + Math.random() * 1.15;

    if (i < existing.length) {
      const p = existing[i];
      p.x = Math.max(0, Math.min(width, p.x));
      p.y = Math.max(0, Math.min(height, p.y));
      p.tx = t.x;
      p.ty = t.y;
      p.size = size;
      return p;
    }

    const angle = Math.random() * Math.PI * 2;
    const offset = Math.random() * spread;
    return {
      x: t.x + Math.cos(angle) * offset,
      y: t.y + Math.sin(angle) * offset,
      vx: (Math.random() - 0.5) * 90,
      vy: (Math.random() - 0.5) * 90,
      tx: t.x,
      ty: t.y,
      size,
      colorIndex: i % paletteLen,
    };
  });
}

function drawParticlesFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  dt: number,
  particles: SwarmParticle[],
  rings: ShockRing[],
  pointer: { x: number; y: number; active: boolean },
  palette: readonly string[],
  isDark: boolean
): void {
  ctx.clearRect(0, 0, width, height);

  const repulseRadius = width < 640 ? 85 : 135;
  const damp = Math.pow(0.8, dt * 60);

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.vx += (p.tx - p.x) * 28 * dt;
    p.vy += (p.ty - p.y) * 28 * dt;

    if (pointer.active) {
      const dx = p.x - pointer.x;
      const dy = p.y - pointer.y;
      const dist = Math.hypot(dx, dy);
      if (dist < repulseRadius && dist > 0.5) {
        const force = (1 - dist / repulseRadius) * 1850 * dt;
        const nx = dx / dist;
        const ny = dy / dist;
        p.vx += nx * force - ny * force * 0.42;
        p.vy += ny * force + nx * force * 0.42;
      }
    }

    p.vx *= damp;
    p.vy *= damp;
    p.x += p.vx * dt;
    p.y += p.vy * dt;

    const speed = Math.hypot(p.vx, p.vy);
    const r = p.size + Math.min(2.1, speed * 0.0042);

    ctx.fillStyle = palette[p.colorIndex % palette.length];
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = rings.length - 1; i >= 0; i--) {
    const ring = rings[i];
    ring.r += dt * 440;
    ring.alpha = Math.max(0, 1 - ring.r / ring.maxR) * 0.5;
    if (ring.alpha <= 0.01 || ring.r >= ring.maxR) {
      rings.splice(i, 1);
      continue;
    }
    ctx.strokeStyle = isDark
      ? `rgba(56, 189, 248, ${ring.alpha})`
      : `rgba(2, 132, 199, ${ring.alpha})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
    ctx.stroke();
  }

  if (pointer.active) {
    const aura = ctx.createRadialGradient(
      pointer.x,
      pointer.y,
      2,
      pointer.x,
      pointer.y,
      repulseRadius * 0.72
    );
    aura.addColorStop(0, isDark ? "rgba(56, 189, 248, 0.14)" : "rgba(2, 132, 199, 0.12)");
    aura.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(pointer.x, pointer.y, repulseRadius * 0.72, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function KineticParticle404() {
  const { theme, mounted } = useTheme();
  const activeTheme: Theme = mounted ? theme : "dark";

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const themeRef = useRef<Theme>(activeTheme);
  const particlesRef = useRef<SwarmParticle[]>([]);
  const ringsRef = useRef<ShockRing[]>([]);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const sizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const fontSpecRef = useRef<string>("sans-serif");
  const morphIdxRef = useRef<number>(0);

  const [wordIndex, setWordIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useLayoutEffect(() => {
    themeRef.current = activeTheme;
  }, [activeTheme]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const detonateAt = useCallback((cx?: number, cy?: number) => {
    const { w, h } = sizeRef.current;
    if (w <= 0 || h <= 0) return;

    const originX = cx ?? w * 0.5;
    const originY = cy ?? h * (w < 640 ? 0.36 : 0.4);
    const particles = particlesRef.current;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const dx = p.x - originX;
      const dy = p.y - originY;
      const dist = Math.hypot(dx, dy) + 1;
      const power = Math.min(920, 24000 / (dist + 26));
      p.vx += (dx / dist) * power + (Math.random() - 0.5) * 110;
      p.vy += (dy / dist) * power + (Math.random() - 0.5) * 110;
    }

    ringsRef.current.push({
      x: originX,
      y: originY,
      r: 12,
      maxR: Math.min(w, h) * 0.38,
      alpha: 0.5,
    });
  }, []);

  const handleCycleMorph = useCallback(() => {
    const nextIdx = (morphIdxRef.current + 1) % MORPH_WORDS.length;
    morphIdxRef.current = nextIdx;
    setWordIndex(nextIdx);

    const { w, h } = sizeRef.current;
    if (w <= 0 || h <= 0) return;

    const word = MORPH_WORDS[nextIdx];
    const palette = getPalette(themeRef.current);
    const targets = sampleParticleTargets(word, w, h, fontSpecRef.current);
    const swarm = buildSwarm(targets, particlesRef.current, w, h, palette.length);

    for (let i = 0; i < swarm.length; i++) {
      swarm[i].vx += (Math.random() - 0.5) * 240;
      swarm[i].vy += (Math.random() - 0.5) * 240;
    }
    particlesRef.current = swarm;
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const intervalId = window.setInterval(() => {
      if (!document.hidden) {
        handleCycleMorph();
      }
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, [handleCycleMorph, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const outfit = getComputedStyle(document.documentElement)
      .getPropertyValue("--font-outfit")
      .trim();
    fontSpecRef.current = outfit
      ? `${outfit}, -apple-system, BlinkMacSystemFont, sans-serif`
      : `"Outfit", "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif`;

    let rafId = 0;
    let last = performance.now();
    let disposed = false;

    const resize = () => {
      if (disposed) return;
      const w = canvas.parentElement?.clientWidth ?? 0;
      const h = canvas.parentElement?.clientHeight ?? 0;
      if (w <= 0 || h <= 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sizeRef.current = { w, h };
      rectRef.current = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const word = MORPH_WORDS[morphIdxRef.current];
      const palette = getPalette(themeRef.current);
      const targets = sampleParticleTargets(word, w, h, fontSpecRef.current);
      particlesRef.current = buildSwarm(
        targets,
        particlesRef.current,
        w,
        h,
        palette.length
      );
    };

    const tick = (now: number) => {
      rafId = 0;
      if (disposed || document.hidden) return;

      const dt = Math.min(0.032, Math.max(0.001, (now - last) / 1000));
      last = now;

      const { w, h } = sizeRef.current;
      if (w > 0 && h > 0) {
        const isDark = themeRef.current === "dark";
        drawParticlesFrame(
          ctx,
          w,
          h,
          dt,
          particlesRef.current,
          ringsRef.current,
          pointerRef.current,
          getPalette(themeRef.current),
          isDark
        );
      }

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (disposed || rafId || document.hidden) return;
      last = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const onVis = () => {
      if (!document.hidden) startLoop();
    };

    resize();
    startLoop();

    if (document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          if (!disposed) resize();
        })
        .catch(() => {});
    }

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reducedMotion]);

  const updatePointer = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = rectRef.current ?? canvas.getBoundingClientRect();
    rectRef.current = rect;
    pointerRef.current.x = clientX - rect.left;
    pointerRef.current.y = clientY - rect.top;
    pointerRef.current.active = true;
  };

  return (
    <main className="relative flex-1 min-h-[calc(100vh-4.5rem)] w-full overflow-hidden bg-theme-base text-theme-primary flex flex-col justify-between pt-20 sm:pt-24 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8">
      {/* Blueprint Hairline Backdrop */}
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-225 h-115"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 50% 35%, var(--color-accent-subtle) 0%, transparent 72%)",
          }}
        />
        <div className="absolute inset-0 opacity-65 blueprint-grid-24" />
      </div>

      {/* Interactive Particle Sculpture Canvas */}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          onPointerEnter={(e) => {
            rectRef.current = e.currentTarget.getBoundingClientRect();
            updatePointer(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (e.pointerType !== "touch") {
              updatePointer(e.clientX, e.clientY);
            }
          }}
          onPointerDown={(e) => {
            rectRef.current = e.currentTarget.getBoundingClientRect();
            updatePointer(e.clientX, e.clientY);
            const rect = rectRef.current;
            detonateAt(e.clientX - rect.left, e.clientY - rect.top);
          }}
          onPointerLeave={() => {
            pointerRef.current.active = false;
            rectRef.current = null;
          }}
          className="absolute inset-0 z-10 w-full h-full block touch-pan-y cursor-crosshair"
        />
      )}

      {/* Top Subtle Status & Morph Readout */}
      <div className="relative z-20 max-w-7xl mx-auto w-full flex items-center justify-between gap-3 pointer-events-none">
        <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-theme-accent">
          Status // 404 · Route Unresolved
        </span>

        {!reducedMotion && (
          <span className="font-mono text-[11px] text-theme-muted tabular-nums">
            FORM: {MORPH_WORDS[wordIndex]}
          </span>
        )}
      </div>

      {/* Reduced-Motion Fallback Sculpture */}
      {reducedMotion && (
        <div className="relative z-20 my-auto text-center select-none">
          <div className="text-7xl sm:text-9xl font-black font-sans tracking-tighter text-theme-accent">
            404
          </div>
        </div>
      )}

      {/* Lower Open Editorial Overlay (Zero Heavy Boxes) */}
      <div className="relative z-20 max-w-xl mx-auto w-full mt-auto pt-40 sm:pt-56 text-center pointer-events-none">
        <h1 className="text-2xl sm:text-4xl font-black font-sans tracking-tight text-theme-primary mb-2.5 heading-display">
          Page Shattered Into Particles
        </h1>

        <p className="text-xs sm:text-sm text-theme-secondary font-light leading-relaxed mb-6">
          {reducedMotion
            ? "The requested route or case study could not be found in this architecture."
            : "Move your cursor across the field, click anywhere for a shockwave, or jump back to safety."}
        </p>

        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3">
          <CoordinateInkButton
            href="/"
            label="Return Home"
            variant="primary"
            size="md"
            rounded="full"
            icon={<Home size={14} />}
            iconPosition="left"
          />

          <CoordinateInkButton
            href="/projects"
            label="All Projects"
            variant="secondary"
            size="md"
            rounded="full"
            icon={<Layers size={14} />}
            iconPosition="left"
          />
        </div>
      </div>
    </main>
  );
}

export default KineticParticle404;
