"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Direction = "up" | "left" | "right" | "scale";

/* Starting offset per direction; gsap.from animates back to identity. */
const fromVars: Record<Direction, gsap.TweenVars> = {
  up: { y: 36 },
  left: { x: -56 },
  right: { x: 56 },
  scale: { scale: 0.92, y: 28 },
};

/**
 * Scroll-triggered entrance via GSAP ScrollTrigger.
 * Content is visible by default (no-JS safe) — gsap.from hides it only when
 * JS runs, then animates it in when the element enters the viewport.
 * `stagger` (seconds) animates direct children one after another instead of
 * the wrapper as a single block.
 */
export default function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  direction = "up",
  stagger = 0,
  className = "",
  style,
}: {
  children: React.ReactNode;
  as?: keyof React.JSX.IntrinsicElements;
  delay?: number; // ms, kept for backwards compatibility
  direction?: Direction;
  stagger?: number; // seconds between direct children
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(stagger ? Array.from(el.children) : el, {
          ...fromVars[direction],
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          delay: delay / 1000,
          stagger,
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        });
      });
    },
    { scope: ref }
  );

  const Component = Tag as React.ElementType;
  return (
    <Component ref={ref} className={className || undefined} style={style}>
      {children}
    </Component>
  );
}
