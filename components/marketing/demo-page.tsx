"use client";

import {useTranslations} from "next-intl";
import {SiteNav} from "@/components/sections/site-nav";
import {Logo} from "@/components/ui/logo";
import {Footer} from "@/components/sections/footer";
import {navigationMarketing} from "@/lib/navigation";

const copy = {
  fr: {
    title: "Rencontrons-nous pour une démonstration.",
    intro: "Découvrez KLASSCI pendant un rendez-vous en ligne, sans questionnaire de qualification préalable.",
    unavailable: "La réservation en ligne n’est pas encore disponible. Contactez notre équipe pour convenir d’un créneau.",
    email: "Contacter par e-mail",
    student: "Étudiant ou parent ? Accéder aux inscriptions",
    heading: "Réserver une démonstration",
  },
  en: {
    title: "Let's meet for a demonstration.",
    intro: "Discover KLASSCI during an online appointment, without a preliminary qualification questionnaire.",
    unavailable: "Online booking is not available yet. Contact our team to arrange a time.",
    email: "Contact by email",
    student: "Student or parent? Go to admissions",
    heading: "Book a demonstration",
  },
};

export function DemoPage({locale}: {locale: "fr" | "en"}) {
  const t = copy[locale], nav = useTranslations("nav");
  const mail = "mailto:klassci@africandigitconsulting.com";
  return <>
    <SiteNav logo={<Logo/>} seuilLiens="xl" libelles={{ouvrirMenu:nav("menuOpen"),fermerMenu:nav("menuClose")}} liens={navigationMarketing(locale)}
      action={({fermerMenu}) => <a onClick={fermerMenu} href={mail} className="inline-flex min-h-11 items-center rounded bg-accent px-3 text-sm font-semibold text-white">{t.email}</a>}/>
    <main className="bg-bg pt-20 text-text">
      <section className="container grid gap-8 py-12 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">KLASSCI</p>
          <h1 className="mt-4 font-serif text-[clamp(2.15rem,5vw,4rem)] font-light leading-tight">{t.title}</h1>
          <p className="mt-5 text-lg text-text-secondary">{t.intro}</p>
          <a href={`/${locale}/inscription`} className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline">{t.student}</a>
        </div>
        <div data-testid="demo-unavailable" className="min-w-0 rounded-xl border border-border bg-bg-card p-6 md:p-9">
          <h2 className="font-serif text-2xl">{t.heading}</h2>
          <p className="mt-4 text-text-secondary">{t.unavailable}</p>
          <a href={mail} className="mt-5 inline-flex min-h-11 items-center rounded bg-accent px-4 text-sm font-semibold text-white">{t.email}</a>
        </div>
      </section>
    </main>
    <Footer/>
  </>;
}
