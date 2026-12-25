"use client";

import BookOpen from "lucide-react/dist/esm/icons/book-open";
import { useLocale, useTranslations } from "next-intl";
import { useCallback } from "react";

import type {LienNav} from "@/components/sections/site-nav";
import {MarketingNav} from "@/components/marketing/marketing-nav";
import { Logo } from "@/components/ui/logo";
import { navigationMarketing } from "@/lib/navigation";
import type { CtaLocation } from "@/lib/analytics/events";
import { track } from "@/lib/analytics/track";

/**
 * La barre de l'édition Université.
 *
 * Elle ne décrit plus que ses liens : la coquille — hauteur, fond, réglages,
 * menu mobile — est celle de tout le site (`SiteNav`).
 *
 * Les ancres restent ici et n'ont pas été remplacées par les liens vers les
 * autres univers : cette page compte dix-sept sections, et « Tarifs » ou
 * « FAQ » y sont la seule façon d'atteindre le bas sans faire défiler une
 * minute. Le passage d'un univers à l'autre se fait par « Accueil », qui est
 * précisément la page faite pour ça.
 */
export function Nav() {
  const t = useTranslations("nav");
  const locale = useLocale() as "fr" | "en";

  const suivre = useCallback(
    (endroit: CtaLocation) => () => track("cta_click", { location: endroit, locale }),
    [locale],
  );

  const liens: LienNav[] = [
    { cle: "features", libelle: t("features"), href: "#fonctionnalites" },
    { cle: "pricing", libelle: t("pricing"), href: "#tarifs" },
    { cle: "faq", libelle: t("faq"), href: "#faq" },
    {
      cle: "docs",
      libelle: t("docs"),
      href: `/${locale}/docs`,
      icone: BookOpen,
      iconeDansLaBarre: true,
      onClick: suivre("nav_docs"),
    },
  ];

  return (
    <MarketingNav locale={locale} context={liens}/>
  );
}
