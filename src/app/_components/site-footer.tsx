import { useTranslations } from "next-intl";

export function SiteFooter() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t border-border">
      <div className="container flex flex-wrap justify-between gap-3 py-6 text-body-sm text-muted-foreground">
        <span>{t("copyright", { year: new Date().getFullYear() })}</span>
        <span>{t("builtWith")}</span>
      </div>
    </footer>
  );
}
