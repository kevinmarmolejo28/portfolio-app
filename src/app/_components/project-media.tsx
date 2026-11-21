"use client";

import { VideoOff } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { type ReactNode, useState } from "react";

import { Button } from "@/components/ui/button";
import type { ProjectMedia as Media } from "@/types";

interface ProjectMediaProps {
  media: Media;
  title: string;
  site?: string;
}

// Every project sits in the same browser window so screenshots from different sites read as one set.
function BrowserFrame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex items-center gap-1.5 border-b border-border bg-muted px-3 py-2">
        <span aria-hidden="true" className="size-2.5 rounded-full bg-border" />
        <span aria-hidden="true" className="size-2.5 rounded-full bg-border" />
        <span aria-hidden="true" className="size-2.5 rounded-full bg-border" />
        <figcaption className="ml-2 truncate font-mono text-caption text-muted-foreground">
          {label}
        </figcaption>
      </div>
      {children}
    </figure>
  );
}

export function ProjectMedia({ media, title, site }: ProjectMediaProps) {
  const t = useTranslations("projects");
  const [failed, setFailed] = useState(false);
  const label = site ? new URL(site).host : title;

  if (media.kind === "image") {
    return (
      <BrowserFrame label={label}>
        <Image
          src={media.src}
          alt={title}
          width={media.width}
          height={media.height}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="aspect-[16/10] w-full object-cover object-top"
        />
      </BrowserFrame>
    );
  }

  // If the file ever fails to load, say so in one line instead of a blank frame.
  if (failed) {
    return (
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-muted px-4 py-3">
        <VideoOff aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        <p className="text-body-sm text-muted-foreground">
          {site ? t("videoError") : t("videoErrorNoSite")}
        </p>
        {site && (
          <Button asChild variant="outline" size="sm" className="ml-auto">
            <a href={site} target="_blank" rel="noreferrer">
              {t("openSite")}
            </a>
          </Button>
        )}
      </div>
    );
  }

  return (
    <BrowserFrame label={label}>
      <video
        src={media.src}
        poster={media.poster}
        muted
        loop
        autoPlay
        playsInline
        preload="metadata"
        aria-label={title}
        onError={() => setFailed(true)}
        className="aspect-[16/10] w-full bg-muted object-cover"
      />
    </BrowserFrame>
  );
}
