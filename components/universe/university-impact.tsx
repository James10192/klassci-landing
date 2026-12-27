"use client";

import { useLocale, useTranslations } from "next-intl";

import { editorialAssets } from "@/lib/marketing/editorial-assets";
import { SdgImpactGrid } from "@/components/universe/sdg-impact-grid";

interface SdgItem {
  number: string;
  name: string;
  text: string;
}

export function UniversityImpact({scope="university"}: {scope?:"university"|"home"}) {
  const locale=useLocale()==="en"?"en":"fr";
  const home=scope==="home";
  const t = useTranslations("universityImpact");
  const sdgs = t.raw("sdg.items") as SdgItem[];

  return (
    <section id="impact" className="container scroll-mt-24 py-20" data-testid={home?"home-sdg-impact":undefined} aria-labelledby="university-sdg-title">
      <header className="mb-10 max-w-3xl">
        <p className="text-sm text-text-muted">{t("sdg.eyebrow")}</p>
        <h2 data-gsap-title id="university-sdg-title" className="leading-display mt-4 font-sans text-4xl font-semibold text-accent lg:text-5xl">
          {home?(locale==="fr"?"Une éducation plus durable, plus inclusive.":"A more sustainable, inclusive education."):t("sdg.title")}
        </h2>
        <p className="mt-5 leading-relaxed text-text-secondary">{home?(locale==="fr"?"Notre ambition : contribuer à neuf Objectifs de développement durable des Nations Unies en facilitant la dématérialisation, l’accès à l’éducation et une gouvernance responsable.":"Our ambition is to contribute to nine United Nations Sustainable Development Goals through paperless workflows, accessible education and responsible governance."):t("sdg.intro")}</p>
      </header>
      <SdgImpactGrid items={sdgs} variant="university" editorial={home} imageOverrides={editorialAssets.sdgs} />
    </section>
  );
}
