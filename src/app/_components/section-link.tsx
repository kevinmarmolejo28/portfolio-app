"use client";

import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

const NAV_HEIGHT = 64;

// Scrolls to a section without writing a hash into the URL. The href stays as a no-JS fallback.
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = el.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
  window.scrollTo({ top: Math.max(top, 0), behavior: reduced ? "auto" : "smooth" });
}

interface SectionLinkProps extends Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "onClick"
> {
  section: string;
  children: ReactNode;
}

export function SectionLink({ section, children, ...props }: SectionLinkProps) {
  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    scrollToSection(section);
  }
  return (
    <a href={`#${section}`} onClick={onClick} {...props}>
      {children}
    </a>
  );
}
