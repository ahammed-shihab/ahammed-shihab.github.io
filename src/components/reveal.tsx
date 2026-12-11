"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Delay in ms, used to stagger siblings */
  delay?: number;
  /** Vertical travel in px */
  y?: number;
  className?: string;
};

/**
 * Reveals content as it enters the viewport.
 *
 * Content renders visible by default so the page is never blank without JS.
 * Only elements that start below the fold are hidden and animated in.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 18,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Already in view on mount — leave it alone, no flash of movement.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) return;

    setHidden(true);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHidden(false);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: hidden ? 0 : 1,
        transform: hidden ? `translateY(${y}px)` : "none",
        transition: `opacity 0.8s var(--ease-out-expo) ${delay}ms, transform 0.8s var(--ease-out-expo) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
