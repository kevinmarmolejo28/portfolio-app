import { useTranslations } from "next-intl";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Wordmark } from "@/components/wordmark";
import { site } from "@/lib/site";

import { ScrollProgress } from "./scroll-progress";
import { SectionLink } from "./section-link";

const LINKS = ["about", "skills", "projects", "contact"] as const;

export function SiteNav() {
  const t = useTranslations("nav");

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <nav className="container relative flex h-16 items-center justify-between gap-4">
        <SectionLink section="about" aria-label={t("home")} className="text-foreground">
          <Wordmark label={t("home")} />
        </SectionLink>

        <ul className="hidden items-center gap-6 md:flex">
          {LINKS.map((section) => (
            <li key={section}>
              <SectionLink
                section={section}
                className="text-body-sm text-foreground transition-colors hover:text-accent"
              >
                {t(section)}
              </SectionLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button asChild variant="outline" className="hidden sm:inline-flex">
            <a href={site.linkedin} target="_blank" rel="noreferrer">
              {t("linkedin")}
            </a>
          </Button>
          <ThemeToggle toLightLabel={t("toLight")} toDarkLabel={t("toDark")} />
        </div>
        <ScrollProgress />
      </nav>
    </header>
  );
}
