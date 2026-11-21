"use client";

import { useRef } from "react";

import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

// 2px accent line under the nav that follows the reading position.
export function ScrollProgress() {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.to(el, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });
    });
    return () => mm.revert();
  });

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-accent motion-reduce:hidden"
    />
  );
}
