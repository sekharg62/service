"use client";

import type { CSSProperties, ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

type HeroSectionShellProps = {
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
};

function clampPct(n: number) {
  return Math.min(100, Math.max(0, n));
}

export function HeroSectionShell({
  children,
  className,
  "aria-label": ariaLabel,
}: HeroSectionShellProps) {
  const reduceMotionRef = useRef(false);
  const rafRef = useRef(0);
  const pendingRef = useRef({ x: 50, y: 40 });

  const [pos, setPos] = useState({ x: 50, y: 40 });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMotionRef.current = mq.matches;
    const sync = () => {
      reduceMotionRef.current = mq.matches;
    };
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const flush = useCallback(() => {
    rafRef.current = 0;
    setPos(pendingRef.current);
  }, []);

  const updatePointer = useCallback(
    (clientX: number, clientY: number, rect: DOMRect) => {
      if (reduceMotionRef.current) return;
      pendingRef.current = {
        x: clampPct(((clientX - rect.left) / Math.max(rect.width, 1)) * 100),
        y: clampPct(((clientY - rect.top) / Math.max(rect.height, 1)) * 100),
      };
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(flush);
      }
    },
    [flush],
  );

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    updatePointer(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect());
  };

  const onTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    const t = e.touches[0];
    if (!t) return;
    updatePointer(t.clientX, t.clientY, e.currentTarget.getBoundingClientRect());
  };

  const onLeave = () => {
    pendingRef.current = { x: 50, y: 36 };
    if (!reduceMotionRef.current) setPos(pendingRef.current);
  };

  const style = {
    "--nc-grid-x": `${pos.x}%`,
    "--nc-grid-y": `${pos.y}%`,
  } as CSSProperties;

  return (
    <section
      aria-label={ariaLabel}
      className={className}
      style={style}
      onMouseMove={onMouseMove}
      onMouseLeave={onLeave}
      onTouchMove={onTouchMove}
    >
      {children}
    </section>
  );
}
