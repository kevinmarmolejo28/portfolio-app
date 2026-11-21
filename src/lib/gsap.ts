import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register plugins once; every component imports gsap from here.
gsap.registerPlugin(useGSAP, ScrollTrigger);

// Motion only runs for people who have not asked for reduced motion.
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, useGSAP };
