import type { SkillGroup } from "@/types";

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    key: "frontend",
    technologies: ["TypeScript", "React", "Next.js", "Tailwind", "GSAP", "HTML", "CSS"],
  },
  {
    id: "backend",
    key: "backend",
    technologies: ["Node.js", "Python", "Firebase", "Firestore", "MySQL", "MongoDB"],
  },
  {
    id: "ai",
    key: "ai",
    technologies: ["Claude", "Claude Code", "OpenAI Codex", "AI agents"],
  },
  {
    id: "platform",
    key: "platform",
    technologies: ["Stripe", "MercadoPago", "Vercel", "Cloudflare R2"],
  },
  {
    id: "media",
    key: "media",
    technologies: ["Three.js", "Unity", "Unreal", "Maya", "Photoshop", "After Effects"],
  },
];

export const MARQUEE_TECHNOLOGIES = [
  "TypeScript",
  "Next.js",
  "React",
  "Node.js",
  "Firebase",
  "Claude",
  "OpenAI Codex",
  "Stripe",
  "Vercel",
  "Tailwind",
  "Python",
  "Three.js",
];
