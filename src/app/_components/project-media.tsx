"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { VideoOff } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { ProjectMedia as Media } from "@/types";

interface ProjectMediaProps {
  media: Media;
  title: string;
  site?: string;
}

export function ProjectMedia({ media, title, site }: ProjectMediaProps) {
  const t = useTranslations("projects");
  const [failed, setFailed] = useState(false);

  if (media.kind === "image") {
    return (
      <Image
        src={media.src}
        alt={title}
        width={media.width}
        height={media.height}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="aspect-[16/10] w-full rounded-lg border border-border object-cover"
      />
    );
  }

  // The demo is hosted elsewhere; when it is gone, say so in one line instead of a blank frame.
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
    <video
      src={media.src}
      muted
      loop
      autoPlay
      playsInline
      preload="metadata"
      aria-label={title}
      onError={() => setFailed(true)}
      className="aspect-[16/10] w-full rounded-lg border border-border bg-muted object-cover"
    />
  );
}
