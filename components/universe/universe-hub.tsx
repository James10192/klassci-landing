"use client";

import Image from "next/image";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import ChevronDown from "lucide-react/dist/esm/icons/chevron-down";
import GraduationCap from "lucide-react/dist/esm/icons/graduation-cap";
import Laptop from "lucide-react/dist/esm/icons/laptop";
import School from "lucide-react/dist/esm/icons/school";
import { m } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useState, type ReactNode } from "react";

import { Logo } from "@/components/ui/logo";
import { SiteNav } from "@/components/sections/site-nav";
import { UniverseContactDialog } from "@/components/universe/universe-contact-dialog";
import { SceneProduit } from "@/components/vitrine/scene-produit";
import { Link } from "@/i18n/navigation";
import { track } from "@/lib/analytics/track";
import { navigationMarketing } from "@/lib/navigation";
import { solutionPath } from "@/lib/marketing/solutions";

type DoorKey = "universite" | "grande-ecole" | "college" | "lms";
type DoorIcon = typeof GraduationCap;

const DOORS: Array<{
  key: DoorKey;
  href: "/universite" | "/grande-ecole" | "/college" | "/lms";
  Icon: DoorIcon;
  image: string;
  tone: string;
  accent: string;
}> = [
  {
    key: "universite",
    href: "/universite",
    Icon: GraduationCap,
    image: "/img/dashboard/01-dashboard.png",
    tone: "from-[#0453cb]/70 to-[#0b1f45]/55",
    accent: "#0453cb",
  },
  {
    key: "grande-ecole",
    href: "/grande-ecole",
    Icon: GraduationCap,
    image: "/img/dashboard/04-results.png",
    tone: "from-[#0b1f45]/70 to-[#0453cb]/40",
    accent: "#0453cb",
  },
  {
    key: "college",
    href: "/college",
    Icon: School,
    image: "/img/college/current-dashboard.png",
    tone: "from-[#f58220]/50 to-[#0453cb]/40",
    accent: "#f58220",
  },
  {
    key: "lms",
    href: "/lms",
    Icon: Laptop,
    image: "/img/impact/virtual-class.svg",
    tone: "from-[#0453cb]/50 to-[#f58220]/30",
    accent: "#0453cb",
  },
];

/**
 * Le bandeau des etablissements arrive en PROP et non par un import : il est
 * rendu sur le serveur, ou vivent les adresses des instances, et traverse cette
 * frontiere deja construit.
 */
export function UniverseHub({ bandeauEtablissements }: { bandeauEtablissements?: ReactNode }) {
  const t = useTranslations("welcome");
  const nav = useTranslations("nav");
  const locale = useLocale() as "fr" | "en";
  const [contactOpen, setContactOpen] = useState(false);
  const [activeDoor, setActiveDoor] = useState<DoorKey | null>(null);
  const mainDoors = DOORS.filter((door) => door.key !== "lms");
  const virtualDoor = DOORS.find((door) => door.key === "lms");
  const ouvrirContact = useCallback((location: "hub_nav_contact" | "hub_hero_demo" | "hub_benefits_demo" = "hub_nav_contact") => {
    setContactOpen(true);
    track("cta_click", { location, locale });
  }, [locale]);

  return (
    <main className="min-h-screen overflow-hidden scroll-smooth bg-bg text-text">
      <SiteNav
        logo={<Logo className="[&_img]:h-9" />}
        libelles={{ ouvrirMenu: nav("menuOpen"), fermerMenu: nav("menuClose") }}
        seuilLiens="xl"
        liens={navigationMarketing(locale)}
        action={({ fermerMenu, contexte }) => (
          <button
            type="button"
            onClick={() => {
              fermerMenu();
              ouvrirContact();
            }}
            className={
              contexte === "barre"
                ? "inline-flex min-h-11 items-center whitespace-nowrap rounded border border-accent bg-accent px-3 text-sm font-medium text-white transition-all hover:bg-accent-hover"
                : "min-h-11 font-serif text-[1.75rem] font-light text-accent"
            }
          >
            {t("conversion.nav")}
          </button>
        )}
      />

      <UniverseContactDialog open={contactOpen} onClose={() => setContactOpen(false)} />

      <section className="relative flex items-center pt-20 lg:min-h-[78vh]">
        <div className="absolute inset-0 opacity-70" aria-hidden>
          <div className="hub-grid absolute inset-0" />
          <div className="hub-stage absolute inset-x-0 top-20 mx-auto h-[42rem] max-w-5xl" />
        </div>

        <div className="container relative z-10 grid gap-8 py-10 lg:gap-12 lg:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="animate-fade-up">
            <p className="mb-5 inline-flex rounded border border-border bg-bg-card px-3 py-1 text-xs font-medium text-text-secondary shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
              {t("kicker")}
            </p>
            <h1 className="max-w-[17ch] font-serif text-[clamp(2.2rem,5.7vw,4.5rem)] font-light leading-[1.06] text-text">
              {t("title")}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg">
              {t("subtitle")}
            </p>
            <p className="mt-4 max-w-md text-sm text-text-secondary">
              {t("footNote")}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button type="button" data-testid="home-demo" onClick={() => ouvrirContact("hub_hero_demo")} className="inline-flex min-h-11 items-center justify-center gap-2 rounded bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover">
                {t("conversion.primary")} <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
              <a href="#univers" className="inline-flex min-h-11 items-center justify-center gap-2 rounded border border-border-strong bg-bg-card px-5 text-sm font-semibold text-text hover:border-accent">
                {t("conversion.explore")} <ChevronDown className="h-4 w-4" aria-hidden />
              </a>
              {/* La porte des familles. Elle ne vivait que dans la barre de
                  navigation, c'est-a-dire nulle part sur mobile tant que le
                  menu reste ferme. */}
              <a
                href={`/${locale}/inscription`}
                onClick={() => track("cta_click", { location: "hub_inscription", locale })}
                aria-label={nav("inscriptionAria")}
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent underline-offset-4 hover:underline"
              >
                <GraduationCap className="h-4 w-4" aria-hidden />
                {t("conversion.student")}
              </a>
            </div>
          </div>

          <SceneProduit
            etiquettes={{
              pilotage: t("demo.pilotage"),
              caisse: t("demo.caisse"),
              mobile: t("demo.mobile"),
            }}
          />
        </div>
      </section>

      {bandeauEtablissements}

      <section aria-labelledby="benefices-kl" className="container py-14 md:py-20">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">{t("benefits.eyebrow")}</p>
          <h2 id="benefices-kl" className="mt-3 font-serif text-3xl font-light leading-tight md:text-5xl">{t("benefits.title")}</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">{t("benefits.intro")}</p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {(["finance", "academic", "governance"] as const).map((key, index) => (
            <article key={key} className="flex flex-col rounded-lg border border-border bg-bg-card p-6 md:p-7">
              <span aria-hidden className="font-mono text-sm text-accent">0{index + 1}</span>
              <h3 className="mt-5 font-serif text-2xl font-light leading-tight">{t(`benefits.${key}.title`)}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-text-secondary">{t(`benefits.${key}.description`)}</p>
              <p className="mt-5 border-t border-border pt-4 text-sm font-medium text-text">{t(`benefits.${key}.outcome`)}</p>
              <Link href={solutionPath(key === "academic" ? "scolarite" : key === "governance" ? "gouvernance" : "finance")} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline">{locale === "en" ? "Explore this solution" : "Découvrir cette solution"} <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </article>
          ))}
        </div>
        <button type="button" onClick={() => ouvrirContact("hub_benefits_demo")} className="mt-7 inline-flex min-h-11 items-center gap-2 rounded border border-accent px-4 text-sm font-semibold text-accent hover:bg-accent hover:text-white">{t("conversion.primary")} <ArrowRight className="h-4 w-4" aria-hidden /></button>
      </section>

      <section className="container pb-12"><div className="grid gap-5 rounded-xl border border-border bg-bg-card p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8"><div><p className="font-mono text-xs uppercase tracking-wider text-accent">{locale==="fr"?"Outil gratuit":"Free tool"}</p><h2 className="mt-3 font-serif text-2xl font-light md:text-3xl">{locale==="fr"?"Où en êtes-vous dans votre transformation numérique ?":"How far along is your digital transformation?"}</h2><p className="mt-3 text-sm text-text-secondary">{locale==="fr"?"12 questions, six dimensions et des recommandations immédiates, sans inscription.":"12 questions, six dimensions and immediate recommendations, no registration."}</p></div><Link href="/diagnostic" className="inline-flex min-h-11 items-center gap-2 rounded bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover">{locale==="fr"?"Faire le diagnostic":"Start assessment"}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden/></Link></div></section>
      <section className="container pb-12"><h2 className="font-serif text-2xl font-light md:text-3xl">{locale==="fr"?"Calculez avec vos propres hypothèses":"Calculate with your own assumptions"}</h2><div className="mt-4 grid gap-3 md:grid-cols-2"><a href={`/${locale}/outils/recettes`} className="flex items-center justify-between gap-3 rounded-xl border border-border bg-bg-card p-5 text-sm font-semibold text-accent hover:underline">{locale==="fr"?"Simulateur de recettes scolaires":"School fee collection simulator"}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden/></a><a href={`/${locale}/outils/charge-administrative`} className="flex items-center justify-between gap-3 rounded-xl border border-border bg-bg-card p-5 text-sm font-semibold text-accent hover:underline">{locale==="fr"?"Estimateur de charge administrative":"Administrative workload estimator"}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden/></a></div></section>
      <section className="container pb-12"><div className="rounded-xl border border-border bg-bg-card p-6 md:p-8"><h2 className="font-serif text-2xl font-light">{locale==="fr"?"Préparez votre démonstration":"Prepare your demonstration"}</h2><p className="mt-3 text-sm text-text-secondary">{locale==="fr"?"Présentez votre établissement et vos besoins à notre équipe.":"Tell our team about your institution and needs."}</p><a href={`/${locale}/demonstration`} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded bg-accent px-4 py-2 text-sm font-semibold text-white">{locale==="fr"?"Découvrir le parcours de démonstration":"Explore the demonstration pathway"}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden/></a></div></section>
      <section id="univers" className="relative z-10 scroll-mt-20 px-4 pb-20 md:px-6">
        <div className="container mb-7 flex items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-text-muted">{t("selector.eyebrow")}</p>
            <h2 className="mt-2 font-serif text-3xl font-light text-accent md:text-5xl">{t("selector.title")}</h2>
          </div>
          <p className="hidden max-w-sm text-sm leading-relaxed text-text-secondary md:block">{t("selector.intro")}</p>
        </div>

        <div className="mx-auto grid max-w-[118rem] grid-cols-1 gap-3 lg:grid-cols-3">
          {mainDoors.map(({ key, href, Icon, image, tone, accent }) => {
            const isActive = activeDoor === key;
            const isMuted = activeDoor !== null && !isActive;
            // Native navigation for the dedicated school route: avoid stale
            // canonical tags observed during early App Router transitions.
            const DoorLink = key === "grande-ecole" ? "a" : Link;

            return (
              <m.article
                key={key}
                onMouseEnter={() => setActiveDoor(key)}
                onMouseLeave={() => setActiveDoor(null)}
                onFocus={() => setActiveDoor(key)}
                onBlur={() => setActiveDoor(null)}
                className="group relative min-h-[28rem] overflow-hidden rounded-lg border border-border bg-[#08152d] shadow-[0_24px_75px_rgba(4,83,203,0.14)] outline-none [transform-style:preserve-3d] min-w-0"
              >
                {/* Le parent porte deja `relative overflow-hidden` : `fill`
                    fonctionne sans changer le balisage, et l'image passe enfin
                    par l'optimiseur — 726 ko de PNG deviennent 8 ko d'AVIF. */}
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  quality={70}
                  className={[
                    "object-cover object-top transition duration-700",
                    isMuted ? "scale-[1.01] opacity-45 grayscale" : "scale-100 opacity-75 group-hover:scale-[1.055] group-hover:opacity-95",
                  ].join(" ")}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,21,45,0.04),rgba(8,21,45,0.86))]" />
                <div className={`absolute inset-0 bg-gradient-to-br ${tone} transition-opacity duration-500 ${isActive ? "opacity-20" : "opacity-50"}`} />

                <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                  <span className="rounded border border-white/25 bg-white/15 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {t(`doors.${key}.tag`)}
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/30 bg-white/15 text-white backdrop-blur-sm">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                </div>

                <div className="relative flex h-full min-h-[28rem] flex-col justify-end p-5 text-white md:p-6">
                  <p className="mb-3 max-w-sm font-mono text-[0.72rem] uppercase tracking-[0.08em] text-white/70">
                    {t(`doors.${key}.power`)}
                  </p>
                  <h2 className="max-w-[14ch] font-serif text-3xl font-light leading-tight text-white xl:text-4xl">
                    {t(`doors.${key}.name`)}
                  </h2>
                  <p className="mt-5 max-w-xl text-sm font-medium leading-relaxed text-white/90 md:text-base">
                    {t(`doors.${key}.desc`)}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="rounded border border-white/22 bg-white/12 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                      {t(`doors.${key}.metric`)}
                    </span>
                    <span className="rounded border border-white/22 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-sm">
                      {key === "college" ? t("selector.compatibleCollege") : t("selector.compatibleUniversity")}
                    </span>
                  </div>
                  <DoorLink
                    href={key === "grande-ecole" ? `/${locale}${href}` : href}
                    className="mt-7 inline-flex min-h-11 w-fit items-center gap-2 rounded border border-white/28 bg-white px-4 text-sm font-semibold text-[#08152d] transition-all group-hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    style={{ boxShadow: `0 16px 35px ${accent}2d` }}
                  >
                    {t(`doors.${key}.cta`)}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </DoorLink>
                </div>
              </m.article>
            );
          })}
        </div>

        {virtualDoor && (
          <div className="container mt-4">
            <Link
              href={virtualDoor.href}
              className="group grid gap-4 rounded-lg border border-border bg-bg-card p-4 shadow-[0_18px_50px_rgba(0,0,0,0.06)] transition-all hover:-translate-y-0.5 hover:border-border-strong md:grid-cols-[auto_1fr_auto] md:items-center md:p-5"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded border border-border bg-bg-alt text-accent">
                <virtualDoor.Icon className="h-5 w-5" aria-hidden />
              </span>
              <span>
                <span className="block font-mono text-[0.72rem] uppercase tracking-[0.08em] text-text-muted">{t("selector.virtualTag")}</span>
                <span className="mt-1 block font-serif text-2xl font-light text-text">{t("selector.virtualTitle")}</span>
                <span className="mt-1 block text-sm leading-relaxed text-text-secondary">{t("selector.virtualText")}</span>
              </span>
              <span className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent">
                {t("selector.virtualPrimary")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </div>
        )}
      </section>

      <style jsx>{`
        .hub-grid {
          background-image:
            linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: radial-gradient(circle at 50% 35%, black, transparent 70%);
          opacity: 0.28;
        }

        .hub-stage {
          background: linear-gradient(135deg, rgba(4, 83, 203, 0.14), rgba(245, 130, 32, 0.12));
          clip-path: polygon(8% 10%, 92% 0, 100% 72%, 18% 100%);
        }

      `}</style>
    </main>
  );
}
