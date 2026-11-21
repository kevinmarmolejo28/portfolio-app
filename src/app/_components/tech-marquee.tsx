import { useTranslations } from "next-intl";

import { MARQUEE_TECHNOLOGIES } from "@/app/_data/skills";

// Slow strip of technologies; pauses on hover, static for reduced motion.
export function TechMarquee() {
  const t = useTranslations("marquee");

  const items = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 gap-10 pr-10">
      {MARQUEE_TECHNOLOGIES.map((name) => (
        <li
          key={name}
          className="flex items-center gap-10 font-mono text-overline uppercase text-muted-foreground after:text-accent after:content-['·']"
        >
          {name}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      role="region"
      aria-label={t("label")}
      className="group overflow-hidden border-b border-border py-3"
    >
      <div className="flex w-max group-hover:[animation-play-state:paused] motion-safe:animate-marquee">
        {items(false)}
        {items(true)}
      </div>
    </div>
  );
}
