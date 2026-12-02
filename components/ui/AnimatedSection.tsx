"use client";

import React, { useEffect, useRef } from "react";

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}

export default function AnimatedSection({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    // Keep server-rendered content visible even when JavaScript cannot initialize.
    if (
      !element ||
      !("IntersectionObserver" in window) ||
      typeof element.animate !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const transforms = {
      up: "translateY(32px)",
      down: "translateY(-32px)",
      left: "translateX(32px)",
      right: "translateX(-32px)",
      none: "scale(0.95)",
    };
    let animation: Animation | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animation = element.animate(
            [
              { opacity: 0, transform: transforms[direction] },
              { opacity: 1, transform: "none" },
            ],
            { duration: 700, delay, easing: "ease-out", fill: "backwards" }
          );
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      animation?.cancel();
    };
  }, [delay, direction]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
