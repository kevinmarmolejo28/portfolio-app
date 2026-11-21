import type { Project } from "@/types";

const STORAGE = "https://firebasestorage.googleapis.com/v0/b/kev-portfolio.appspot.com/o";

export const PROJECTS: Project[] = [
  {
    id: "qr-koala",
    number: "01",
    key: "qrKoala",
    media: { kind: "image", src: "/images/projects/qr-koala.webp", width: 1600, height: 1000 },
    technologies: ["Next.js", "React", "TypeScript", "Tailwind", "Firebase", "Stripe"],
    site: "https://www.qrcode-koala.com",
  },
  {
    id: "interactive-catalog",
    number: "02",
    key: "interactiveCatalog",
    media: {
      kind: "video",
      src: `${STORAGE}/Taltek.mp4?alt=media&token=994fcf72-1ec5-4328-ae30-1e57db71077b`,
    },
    technologies: ["HTML", "CSS", "Three.js", "PHP"],
  },
  {
    id: "block-race",
    number: "03",
    key: "blockRace",
    media: {
      kind: "video",
      src: `${STORAGE}/Simulador%20RoboticaForKids.mp4?alt=media&token=c7deab43-bbf6-414a-a1fa-6762a1a76680`,
    },
    technologies: ["HTML", "CSS", "Three.js"],
  },
  {
    id: "hot-rod",
    number: "04",
    key: "hotRod",
    media: {
      kind: "video",
      src: `${STORAGE}/Hot-Rod1-360.mp4?alt=media&token=8aff88ba-5998-40de-8603-af692c391865`,
    },
    technologies: ["Maya", "Photoshop", "Premiere"],
  },
  {
    id: "myfreeqr",
    number: "05",
    key: "myFreeQr",
    media: { kind: "image", src: "/images/projects/myfreeqr.webp", width: 1600, height: 1000 },
    technologies: ["HTML", "CSS", "Materialize", "JavaScript", "React", "Firebase"],
    site: "https://myfreeqr.com",
  },
  {
    id: "the-nft-generator",
    number: "06",
    key: "nftGenerator",
    media: {
      kind: "image",
      src: "/images/projects/the-nft-generator.webp",
      width: 1600,
      height: 1000,
    },
    technologies: ["HTML", "CSS", "Tailwind", "JavaScript", "React", "Next.js", "Firebase"],
    site: "https://the-nft-generator.com",
  },
];
