"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRef } from "react";

import { Button } from "@/components/ui/button";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { site } from "@/lib/site";

import { SectionLink } from "./section-link";

type HeroProps = {
  // Computed on the server so the static HTML and hydration agree.
  yearsOfExperience: number;
};

export function Hero({ yearsOfExperience }: HeroProps) {
  const t = useTranslations("hero");
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const ease = "power3.out";
        gsap
          .timeline({ defaults: { ease } })
          .from("[data-hero=overline]", { y: 18, autoAlpha: 0, duration: 0.6 })
          .from("[data-hero=name]", { y: 18, autoAlpha: 0, duration: 0.6 }, "-=0.45")
          .from("[data-hero=figure]", { y: 28, autoAlpha: 0, duration: 0.9 }, "-=0.4")
          .from("[data-hero=arc]", { scale: 0.92, autoAlpha: 0, duration: 1.2 }, "<")
          .from(
            "[data-hero=copy] > *",
            { y: 18, autoAlpha: 0, duration: 0.6, stagger: 0.07 },
            "-=0.9",
          )
          .from("[data-hero=hint]", { autoAlpha: 0, duration: 0.6 }, "-=0.3");

        // Parallax on an inner wrapper so it never fights the entrance tween.
        gsap.to("[data-hero=parallax]", {
          y: () => (root.current?.offsetHeight ?? 0) * 0.06,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative overflow-hidden border-b border-border">
      <div className="container relative pt-7 lg:min-h-[720px] lg:pt-14">
        <p
          data-hero="overline"
          className="text-center font-sans text-overline font-semibold uppercase text-accent lg:text-left"
        >
          {t("overline")}
        </p>
        <h1
          data-hero="name"
          className="relative z-10 mt-2 text-center font-display text-[clamp(3.4rem,11vw,8.2rem)] font-bold leading-[.92] tracking-[-0.045em] lg:text-left"
        >
          {t("firstName")}
          <br />
          {t("lastName")}
        </h1>

        {/* Figure, disc and arc: in flow on mobile, pinned to the hero's bottom-right from lg. */}
        <div className="relative mt-4 overflow-hidden lg:pointer-events-none lg:absolute lg:inset-0 lg:mt-0 lg:overflow-visible">
          <span
            aria-hidden="true"
            className="absolute bottom-[-60px] left-1/2 z-0 size-[300px] -translate-x-1/2 rounded-full bg-muted lg:-right-4 lg:bottom-[-110px] lg:left-auto lg:size-[560px] lg:translate-x-0"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-[-75px] left-1/2 z-0 size-[330px] -translate-x-1/2 rotate-[-30deg] lg:-right-12 lg:bottom-[-140px] lg:left-auto lg:size-[620px] lg:translate-x-0 lg:rotate-[-20deg]"
          >
            <span
              data-hero="arc"
              className="block size-full rounded-full border-2 border-transparent border-t-accent lg:border-r-accent"
            />
          </span>
          <div
            data-hero="figure"
            className="relative z-20 mx-auto -mb-px w-[250px] lg:absolute lg:bottom-0 lg:right-16 lg:mx-0 lg:w-[400px]"
          >
            <div data-hero="parallax">
              <Image
                src="/images/kevin-marmolejo-cutout.webp"
                alt={t("photoAlt")}
                width={1045}
                height={1493}
                priority
                sizes="(min-width: 1024px) 400px, 250px"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>

        <div data-hero="copy" className="relative z-30 mt-5 pb-7 lg:mt-7 lg:max-w-[520px] lg:pb-14">
          <p className="text-body-lg text-muted-foreground">{t("lead")}</p>
          <div className="mt-6 flex gap-3">
            <Button asChild className="flex-1 lg:flex-none">
              <a href={`mailto:${site.email}`}>{t("emailMe")}</a>
            </Button>
            <Button asChild variant="outline" className="flex-1 lg:flex-none">
              <SectionLink section="projects">{t("seeProjects")}</SectionLink>
            </Button>
          </div>
          <dl className="mt-6 flex gap-7 border-t border-border pt-4">
            {(["years", "products", "city"] as const).map((stat) => (
              <div key={stat}>
                <dd className="font-display text-[1.4rem] font-semibold leading-tight tabular">
                  {t(`stats.${stat}Value`, { years: yearsOfExperience })}
                </dd>
                <dt className="text-caption text-muted-foreground">{t(`stats.${stat}Label`)}</dt>
              </div>
            ))}
          </dl>
        </div>
        <span
          data-hero="hint"
          className="absolute bottom-4 left-4 z-30 hidden text-overline uppercase text-muted-foreground lg:block"
        >
          {t("scroll")}
        </span>
      </div>
    </div>
  );
}
