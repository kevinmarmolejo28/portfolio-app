import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

import { Reveal } from "./reveal";

export function Contact() {
  const t = useTranslations("contact");

  return (
    <div className="container border-t border-border py-9 lg:py-16">
      <Reveal>
        <p className="text-overline font-semibold uppercase text-accent">{t("overline")}</p>
        <p className="mb-5 mt-2 font-display text-[2.6rem] font-bold leading-none tracking-[-0.04em] lg:text-[4.6rem]">
          {t("statement")}
        </p>
        <a
          href={`mailto:${site.email}`}
          className="mb-5 inline-block break-all font-display text-[1.3rem] text-accent underline underline-offset-[6px] transition-colors hover:text-foreground lg:text-[2rem]"
        >
          {site.email}
        </a>
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild variant="outline">
            <a href={site.linkedin} target="_blank" rel="noreferrer">
              {t("linkedin")}
            </a>
          </Button>
          <span className="font-mono text-caption text-muted-foreground">{t("location")}</span>
        </div>
      </Reveal>
    </div>
  );
}
