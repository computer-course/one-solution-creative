"use client";
import { useEffect, useRef, useState } from "react";

/** Static SVG shown first, when WebGL is unavailable, and as the no-JS fallback. */
function Fallback() {
  return (
    <svg className="hero-fallback" viewBox="0 0 480 480" aria-hidden="true">
      <g fill="none" stroke="var(--border-strong)" strokeWidth="1">
        <ellipse cx="240" cy="240" rx="200" ry="74" transform="rotate(-24 240 240)" />
        <ellipse cx="240" cy="240" rx="168" ry="60" transform="rotate(38 240 240)" stroke="var(--brand)" />
        <ellipse cx="240" cy="240" rx="136" ry="120" />
        <path d="M240 240 96 150M240 240l150-104M240 240l122 132M240 240 122 364M96 150l26 214M390 136l-28 236" strokeDasharray="3 5" />
      </g>
      <path d="M240 168l62 36v72l-62 36-62-36v-72Z" fill="var(--surface)" stroke="var(--border-strong)" />
      <path d="M240 168v72l62 36M240 240l-62 36" fill="none" stroke="var(--border-strong)" />
      <path d="M240 168l62 36-62 36-62-36Z" fill="var(--brand-soft)" stroke="var(--border-strong)" />
      <circle cx="96" cy="150" r="7" fill="var(--brand)" />
      <circle cx="390" cy="136" r="5" fill="var(--navy)" />
      <circle cx="362" cy="372" r="7" fill="var(--brand)" />
      <circle cx="122" cy="364" r="5" fill="var(--navy)" />
    </svg>
  );
}

export function HeroVisual({ compact }: { compact?: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const run = async () => {
      try {
        const { mountScene } = await import("@/lib/heroScene"); // three.js is code-split out of the main bundle
        if (cancelled || !canvas.current || !host.current) return;
        dispose = mountScene(canvas.current, host.current, { compact, reducedMotion });
        setReady(true);
      } catch {
        setReady(false); // WebGL unavailable → keep the SVG fallback
      }
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    const idle = w.requestIdleCallback ? w.requestIdleCallback(run, { timeout: 1500 }) : window.setTimeout(run, 200);
    return () => {
      cancelled = true;
      w.cancelIdleCallback ? w.cancelIdleCallback(idle) : clearTimeout(idle);
      dispose?.();
    };
  }, [compact]);

  return (
    <div ref={host} className={`hero-visual${compact ? " compact" : ""}`} data-ready={ready || undefined} aria-hidden="true">
      <Fallback />
      <canvas ref={canvas} />
    </div>
  );
}
