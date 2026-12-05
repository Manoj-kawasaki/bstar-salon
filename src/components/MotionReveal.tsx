"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface MotionRevealProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
  duration?: number;
  delay?: number;
  selector?: string;
}

/**
 * Reusable GSAP ScrollTrigger reveal wrapper.
 * Animates GPU-composited transform & opacity only when prefers-reduced-motion is no-preference,
 * keeping SSR content 100% visible for SEO crawlers and reduced-motion users.
 */
export default function MotionReveal({
  children,
  className = "",
  stagger = 0.08,
  y = 22,
  duration = 0.7,
  delay = 0,
  selector = "[data-reveal-item]",
}: MotionRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = el.querySelectorAll(selector);
        const animateTargets = targets.length > 0 ? targets : el;

        gsap.fromTo(
          animateTargets,
          { y, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration,
            delay,
            stagger: targets.length > 0 ? stagger : 0,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
