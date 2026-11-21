import { useTranslations } from "next-intl";

import { PROJECTS } from "@/app/_data/projects";
import { cn } from "@/lib/utils";

import { ProjectMedia } from "./project-media";
import { Reveal } from "./reveal";
import { TechBadge } from "./tech-badge";

export function Projects() {
  const t = useTranslations("projects");

  return (
    <div className="container border-t border-border py-9 lg:py-16">
      <Reveal>
        <h2 className="font-display text-h2 font-semibold">{t("title")}</h2>
        <p className="mt-1.5 text-muted-foreground">{t("lead")}</p>
      </Reveal>

      <ol className="mt-6">
        {PROJECTS.map((project, index) => {
          const title = t(`items.${project.key}.title`);
          const host = project.site ? new URL(project.site).host : null;
          return (
            <li key={project.id}>
              <Reveal
                className={cn(
                  "grid gap-4 border-t border-border py-7 lg:grid-cols-2 lg:items-center lg:gap-12 lg:py-10",
                  index % 2 === 1 && "lg:[&>*:first-child]:order-2",
                )}
              >
                <ProjectMedia media={project.media} title={title} site={project.site} />
                <div>
                  <span className="font-display text-body-sm font-bold tracking-[.06em] text-accent">
                    {project.number}
                  </span>
                  <h3 className="mb-2 mt-1.5 font-display text-[1.5rem] font-semibold leading-tight">
                    {title}
                  </h3>
                  <p className="mb-3.5 max-w-[48ch] text-muted-foreground">
                    {t(`items.${project.key}.description`)}
                  </p>
                  <ul className="flex flex-wrap gap-1.5">
                    {project.technologies.map((name) => (
                      <li key={name}>
                        <TechBadge>{name}</TechBadge>
                      </li>
                    ))}
                  </ul>
                  {project.site && host && (
                    <a
                      href={project.site}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3.5 inline-block font-medium text-accent underline underline-offset-[3px] transition-colors hover:text-foreground"
                    >
                      {t("visit", { host })}
                    </a>
                  )}
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
