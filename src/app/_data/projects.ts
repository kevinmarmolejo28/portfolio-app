import type { Project } from "@/types";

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
      src: "/videos/interactive-catalog.mp4",
      poster: "/images/projects/interactive-catalog-poster.webp",
    },
    technologies: ["HTML", "CSS", "Three.js", "PHP"],
  },
  {
    id: "block-race",
    number: "03",
    key: "blockRace",
    media: {
      kind: "video",
      src: "/videos/block-race.mp4",
      poster: "/images/projects/block-race-poster.webp",
    },
    technologies: ["HTML", "CSS", "Three.js"],
  },
  {
    id: "hot-rod",
    number: "04",
    key: "hotRod",
    media: {
      kind: "video",
      src: "/videos/hot-rod.mp4",
      poster: "/images/projects/hot-rod-poster.webp",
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
