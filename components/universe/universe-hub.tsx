"use client";

import Image from "next/image";
import { editorialAssets } from "@/lib/marketing/editorial-assets";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import ChevronDown from "lucide-react/dist/esm/icons/chevron-down";
import GraduationCap from "lucide-react/dist/esm/icons/graduation-cap";
import { useLocale, useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { Logo } from "@/components/ui/logo";
import { MarketingNav } from "@/components/marketing/marketing-nav";
import {DiagnosticClosing} from "@/components/marketing/diagnostic-closing";
import {DiagnosticApproach} from "@/components/marketing/diagnostic-approach";
import NextLink from "next/link";
import { ProblemFolders } from "@/components/universe/problem-folders";
import { Reveal } from "@/components/universe/story-motion";
import { HeroExplorer } from "@/components/universe/hero-explorer";
import { ConnectedSchool } from "@/components/universe/home-narrative";
import { PerspectiveTextBridge } from "@/components/universe/perspective-text-bridge";
import { StoryChapter } from "@/components/universe/story-chapter";
import { UniversityImpact } from "@/components/universe/university-impact";
import { HeroBento } from "@/components/universe/hero-bento";
import { demoPath } from "@/lib/marketing/demo-booking";
import { homeStory, storyKeys, type StoryKey } from "@/lib/marketing/home-story";
import { track } from "@/lib/analytics/track";
import { navigationMarketing } from "@/lib/navigation";
import {LearnShowcase} from "./learn-showcase";
import {ClientTestimonial} from "./client-testimonial";
import { WhatsAppContact } from "./whatsapp-contact";

const DOORS = [
  {key:"universite",href:"/universite"},
  {key:"grande-ecole",href:"/grande-ecole"},
  {key:"college",href:"/college"},
  {key:"lms",href:"/lms"},
] as const;


const wide = "mx-auto w-full max-w-[92rem] px-5 sm:px-8 lg:px-12";

export function UniverseHub({bandeauEtablissements,whatsapp}:{bandeauEtablissements?:ReactNode;whatsapp?:string}) {
  const locale = useLocale() === "en" ? "en" : "fr";
  const t = useTranslations("welcome");
  const nav = useTranslations("nav");
  const s = homeStory[locale];
  const [selected, setSelected] = useState<StoryKey>("finance");
  const demo = demoPath(locale);
  const trackDemo = (location: "hub_nav_contact" | "hub_hero_demo" | "hub_benefits_demo") => track("cta_click", {location, locale});
  const scene = s.scenes[selected];

  return (
    <main className="editorial-home min-h-screen overflow-clip bg-bg text-text">
      <MarketingNav locale={locale} location="hub_nav_contact"/>

      <section className="relative pt-[5rem] pb-8 text-white lg:pt-[5.5rem]" data-testid="editorial-hero">
        <div className={wide+" relative"}>
          <div data-gsap-hero-stage className="editorial-main-stage relative isolate grid items-center gap-7 px-5 py-9 sm:px-8 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,.96fr)] lg:gap-10 lg:px-14 lg:py-14">
            <Reveal className="min-w-0">
              <p className="mb-5 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[.13em] text-white"><i className="h-2 w-2 rounded-full bg-[#f58220]" aria-hidden/>{s.kicker}</p>
              <h1 className="leading-display max-w-[13ch] font-sans text-[clamp(2.75rem,5.5vw,5.75rem)] font-semibold tracking-[-.055em] text-white [overflow-wrap:anywhere]" style={{color:"#fff",fontFamily:"var(--font-plex-sans), system-ui, sans-serif"}}>{locale==="fr"?<>Une école.<br/><span className="text-white">Des réponses.</span></>:<>One school.<br/><span className="text-white">Clear answers.</span></>}</h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#f2f6ff] md:text-lg">{s.lead}</p>
              <div className="mt-7 grid max-w-[28rem] gap-3">
                <NextLink href={demo} data-testid="home-demo" onClick={()=>trackDemo("hub_hero_demo")} className="group flex min-h-14 items-center justify-between gap-4 rounded-full bg-white px-5 py-2 text-base font-semibold text-[#09264e] transition hover:bg-blue-50">{s.demo}<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f58220] text-[#101c35] transition group-hover:translate-x-1"><ArrowRight className="h-5 w-5" aria-hidden/></span></NextLink>
                <a href="#benefices-kl" className="inline-flex min-h-11 w-fit items-center gap-3 text-sm font-semibold text-white hover:underline"><ChevronDown className="h-5 w-5 rounded-full bg-[#f58220] p-0.5 text-[#101c35]" aria-hidden/>{s.discover}</a>
              </div>
              <NextLink href={`/${locale}/inscription`} onClick={()=>track("cta_click",{location:"hub_inscription",locale})} aria-label={nav("inscriptionAria")}
                className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white hover:underline"><GraduationCap className="h-4 w-4" aria-hidden/>{s.student}</NextLink>
            </Reveal>
            <Reveal delay={.1} className="min-w-0">
              <div data-gsap-hero-visual><HeroExplorer locale={locale}/></div>

            </Reveal>
          </div>
        </div>
      </section>
      {bandeauEtablissements}
      <section className="bg-white py-14 text-[#101c35] md:py-20" data-testid="problem-questions">
        <div className={wide}>
          <Reveal className="relative grid items-end gap-4 sm:grid-cols-[1fr_auto]"><div><p className="text-xs font-semibold uppercase tracking-widest text-[#0453cb]">{locale==="fr"?"Dans vos couloirs, chaque jour":"In your corridors, every day"}</p><h2 data-gsap-title className="leading-display mt-4 max-w-3xl font-sans text-[clamp(2.3rem,4.3vw,4rem)] font-semibold tracking-tight" style={{color:"#101c35"}}>{locale==="fr"?"Ces questions vous sont familières ?":"Do these questions sound familiar?"}</h2></div>{editorialAssets.portrait&&<Image src={editorialAssets.portrait} alt="" width={300} height={416} className="h-40 w-auto justify-self-end object-contain object-bottom sm:h-60 lg:h-64"/>}</Reveal>
          <div className="mt-6 md:mt-7">
            <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-[.12em] text-[#101c35]" style={{fontFamily:"var(--font-plex-sans), system-ui, sans-serif",fontWeight:600}}>{s.choose}</h2>
            <ProblemFolders locale={locale} selected={selected} onSelect={key=>{setSelected(key);track("home_situation_select",{situation:key,locale})}}/>
            <div className="mt-4 flex min-h-12 flex-wrap items-center justify-between gap-x-5 gap-y-1" aria-live="polite" id="home-scene-preview" data-testid="home-scene-preview">
              <p className="text-sm font-medium text-[#45536c]">{scene.role}</p>
              <a href={`#probleme-${selected}`} data-testid="home-scene-link" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#0340a0] underline underline-offset-4">{s.explore}<ArrowRight className="h-4 w-4" aria-hidden/></a>
            </div>
          </div>
          <Reveal className="mt-7 border-t border-[#d7e4f6] pt-7 md:mt-10 md:pt-9">
            <aside data-testid="home-administrative-cost-cta" aria-labelledby="administrative-cost-heading" className="grid items-center gap-5 lg:grid-cols-[minmax(0,1fr)_auto]">
              <div className="max-w-3xl">
                <h3 id="administrative-cost-heading" data-gsap-title className="leading-display font-sans text-[clamp(1.5rem,2.65vw,2.35rem)] font-semibold tracking-tight text-[#101c35]">
                  {locale==="fr"?"Combien d’heures perdez-vous chaque année à rechercher, ressaisir et vérifier les mêmes informations ?":"How many hours do you lose each year searching for, re-entering and checking the same information?"}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#45536c]">
                  {locale==="fr"?"Estimez la charge annuelle de vos équipes et le temps qu’elles pourraient récupérer.":"Estimate your team's annual workload and how much time they could regain."}
                </p>
              </div>
              <NextLink href={`/${locale}/outils/charge-administrative`} data-testid="home-administrative-cost-link" onClick={()=>track("cta_click",{location:"hub_administrative_cost",locale})} className="group inline-flex min-h-14 w-fit max-w-full items-center justify-between gap-4 rounded-full bg-[#0453cb] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0340a0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0453cb]">
                <span>{locale==="fr"?"Calculer mes heures perdues":"Calculate my lost hours"}</span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f58220] text-[#101c35] transition-transform group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden><ArrowRight className="h-5 w-5"/></span>
              </NextLink>
            </aside>
          </Reveal>
        </div>
      </section>
      <PerspectiveTextBridge locale={locale}/>
      <ConnectedSchool locale={locale}/>


      <div id="benefices-kl" className="scroll-mt-20">
        {storyKeys.map(key=><StoryChapter key={key} story={key} locale={locale} demo={demo} onDemo={()=>trackDemo("hub_benefits_demo")}/>)}
      </div>

      <ClientTestimonial locale={locale}/>

      <LearnShowcase locale={locale}/>
      <section className="border-y border-[#d7e4f6] bg-[#f0f5ff] py-12"><div className={wide+" grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center"}><div><p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0453cb]">Nanan · IA</p><h2 data-gsap-title className="leading-display mt-3 text-[clamp(1.8rem,3vw,3.2rem)] font-semibold " style={{color:"#10233f"}}>{locale==="fr"?"Posez la question. Gardez la décision.":"Ask the question. Keep the decision."}</h2><p className="mt-3 max-w-xl leading-relaxed" style={{color:"#40536f"}}>{locale==="fr"?"Découvrez l’assistante de KLASSCI pour les équipes de l’enseignement supérieur. Elle vous aide à retrouver les informations et préparer vos opérations selon les droits de votre compte.":"Discover KLASSCI’s assistant for higher education teams. It helps retrieve information and prepare operations within your account permissions."}</p></div><NextLink href={`/${locale}/nanan`} className="inline-flex min-h-12 w-fit items-center gap-3 rounded-full bg-[#0453cb] px-5 text-sm font-semibold text-white">{locale==="fr"?"Découvrir Nanan":"Explore Nanan"}<ArrowRight className="size-4" aria-hidden/></NextLink></div></section>

      <section id="univers" className="scroll-mt-20 border-t border-border bg-bg-alt py-16 md:py-24" aria-labelledby="identity-heading">
        <div className={wide}>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">{t("selector.eyebrow")}</p>
          <h2 data-gsap-title id="identity-heading" className="leading-display mt-4 max-w-3xl font-sans text-[clamp(2.4rem,5vw,4.5rem)] font-semibold ">{s.identity}</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-text-secondary">{s.identityIntro}</p>
          <div className="mt-8">
            <HeroBento label={t("selector.eyebrow")} conceptLabel={s.vision} cards={DOORS.map(({key,href})=>({key,href:`/${locale}${href}`,label:t(`doors.${key}.name`),detail:t(`doors.${key}.desc`),conceptual:key==="lms"}))}/>
          </div>
        </div>
      </section>

      <div className="border-t border-border bg-bg"><UniversityImpact scope="home"/></div>

      <section className={wide+" py-14 md:py-20"} aria-labelledby="optional-heading">
        <h2 data-gsap-title id="optional-heading" className="leading-display font-sans text-3xl font-semibold md:text-4xl">{s.optional}</h2>
        <p className="mt-3 text-text-secondary">{s.optionalIntro}</p>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {["/diagnostic","/outils/recettes","/outils/charge-administrative"].map((href,i)=><NextLink key={href} data-tool-scroll href={`/${locale}${href}`} className="flex min-h-16 items-center justify-between gap-3 rounded-xl border border-border bg-bg-card p-4 text-sm font-semibold text-accent dark:text-accent-hover hover:underline">{s.tools[i]}<span data-tool-arrow className="shrink-0" aria-hidden><ArrowRight className="h-4 w-4"/></span></NextLink>)}
        </div>
      </section>
      <DiagnosticApproach locale={locale}/>
      <DiagnosticClosing locale={locale}/>
      <WhatsAppContact href={whatsapp} locale={locale}/>
    </main>
  );
}
