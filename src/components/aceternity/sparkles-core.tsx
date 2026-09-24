"use client";

import React, { useId, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type Particle = {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  color: string;
};

interface SparklesCoreProps {
  id?: string;
  className?: string;
  background?: string;
  minSize?: number;
  maxSize?: number;
  particleDensity?: number;
  particleColor?: string;
  particleColors?: string[];
}

function randomInRange(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function generateParticles(
  count: number,
  minSize: number,
  maxSize: number,
  colors: string[]
): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: randomInRange(0, 100),
    y: randomInRange(0, 100),
    size: randomInRange(minSize, maxSize),
    opacity: randomInRange(0.3, 1),
    duration: randomInRange(2, 6),
    delay: randomInRange(0, 4),
    color: colors[Math.floor(Math.random() * colors.length)],
  }));
}

export function SparklesCore({
  id,
  className,
  background = "transparent",
  minSize = 0.4,
  maxSize = 1.4,
  particleDensity = 80,
  particleColor,
  particleColors,
}: SparklesCoreProps) {
  const generatedId = useId();
  const uid = id ?? generatedId;

  const colors = particleColors ?? [particleColor ?? "#7dd3fc"];

  const [particles, setParticles] = useState<Particle[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setParticles(generateParticles(particleDensity, minSize, maxSize, colors));
  }, [particleDensity, minSize, maxSize]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!mounted) return null;

  return (
    <div
      className={cn("relative w-full h-full", className)}
      style={{ background }}
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`${uid}-fade`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id={`${uid}-mask`}>
            <rect
              width="100%"
              height="100%"
              fill={`url(#${uid}-fade)`}
            />
          </mask>
        </defs>
        <g mask={`url(#${uid}-mask)`}>
          <AnimatePresence>
            {particles.map((p) => (
              <motion.circle
                key={p.id}
                cx={`${p.x}%`}
                cy={`${p.y}%`}
                r={p.size}
                fill={p.color}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, p.opacity, 0],
                  scale: [0, 1, 0],
                  cx: [`${p.x}%`, `${p.x + randomInRange(-2, 2)}%`, `${p.x}%`],
                  cy: [`${p.y}%`, `${p.y + randomInRange(-2, 2)}%`, `${p.y}%`],
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: [0.25, 1, 0.5, 1],
                }}
              />
            ))}
          </AnimatePresence>
        </g>
      </svg>
    </div>
  );
}
