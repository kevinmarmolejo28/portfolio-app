import { useTranslations } from "next-intl";

import { SKILL_GROUPS } from "@/app/_data/skills";
import { Reveal } from "./reveal";
import { TechBadge } from "./tech-badge";

export function Skills() {
  const t = useTranslations("skills");

  return (
    <div className="container py-9 lg:py-16">
      <div className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="font-display text-h2 font-semibold">{t("title")}</h2>
          <p className="mt-1.5 text-muted-foreground">{t("lead")}</p>
        </Reveal>

        <div>
          {SKILL_GROUPS.map((group, index) => (
            <Reveal
              key={group.id}
              delay={index * 0.07}
              className="grid gap-2 border-t border-border py-4 last:border-b lg:grid-cols-[170px_1fr] lg:gap-6"
            >
              <h3 className="pt-1 text-overline font-semibold uppercase text-accent">
                {t(`groups.${group.key}`)}
              </h3>
              <ul className="flex flex-wrap gap-1.5">
                {group.technologies.map((name) => (
                  <li key={name}>
                    <TechBadge>{name}</TechBadge>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
