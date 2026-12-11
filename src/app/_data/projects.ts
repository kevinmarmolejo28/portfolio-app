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
    id: "turboheadshots",
    number: "02",
    key: "turboHeadshots",
    media: {
      kind: "image",
      src: "/images/projects/turboheadshots.webp",
      width: 1600,
      height: 1000,
    },
    technologies: ["Next.js", "React", "TypeScript", "Tailwind", "AI workflows", "Stripe"],
    site: "https://www.turboheadshots.com",
  },
  {
    id: "passport-photo",
    number: "03",
    key: "passportPhoto",
    media: {
      kind: "image",
      src: "/images/projects/passport-photo.webp",
      width: 1600,
      height: 1000,
    },
    technologies: ["Next.js", "React", "TypeScript", "Tailwind", "AI workflows", "Stripe"],
    site: "https://www.passport-photo.us",
  },
  {
    id: "myfreeqr",
    number: "04",
    key: "myFreeQr",
    media: { kind: "image", src: "/images/projects/myfreeqr.webp", width: 1600, height: 1000 },
    technologies: ["HTML", "CSS", "Materialize", "JavaScript", "React", "Firebase"],
    site: "https://myfreeqr.com",
  },
  {
    id: "the-nft-generator",
    number: "05",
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
  {
    id: "interactive-catalog",
    number: "06",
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
    number: "07",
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
    number: "08",
    key: "hotRod",
    media: {
      kind: "video",
      src: "/videos/hot-rod.mp4",
      poster: "/images/projects/hot-rod-poster.webp",
    },
    technologies: ["Maya", "Photoshop", "Premiere"],
  },
];
