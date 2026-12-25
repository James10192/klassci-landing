"use client";

import Image from "next/image";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import ChevronDown from "lucide-react/dist/esm/icons/chevron-down";
import GraduationCap from "lucide-react/dist/esm/icons/graduation-cap";
import { useLocale, useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { Logo } from "@/components/ui/logo";
import { SiteNav } from "@/components/sections/site-nav";
import { FluidBento } from "@/components/universe/fluid-bento";
import { m, useReducedMotion } from "framer-motion";
import { editorialAssets } from "@/lib/marketing/editorial-assets";
import {HeroFeatureMotion, ScrollProgress, Reveal} from "@/components/universe/story-motion";
import { StoryChapter } from "@/components/universe/story-chapter";
import { UniversityImpact } from "@/components/universe/university-impact";
import { HeroBento } from "@/components/universe/hero-bento";
import { demoPath } from "@/lib/marketing/demo-booking";
import { homeStory, storyKeys, type StoryKey } from "@/lib/marketing/home-story";
import { track } from "@/lib/analytics/track";
import { navigationMarketing } from "@/lib/navigation";

const DOORS = [
  {key:"universite",href:"/universite",image:"/img/dashboard/07-lmd.png"},
  {key:"grande-ecole",href:"/grande-ecole",image:"/img/dashboard/04-results.png"},
  {key:"college",href:"/college",image:"/img/college/current-dashboard.png"},
  {key:"lms",href:"/lms",image:"/img/impact/virtual-class.svg"},
] as const;

const FOLDER_TONES = ["bg-[#0453cb] text-white","bg-bg-card text-text border border-border","bg-[#f58220] text-[#101c35]","bg-[#e6efff] text-[#09264e]"] as const;

const wide = "mx-auto w-full max-w-[92rem] px-5 sm:px-8 lg:px-12";

function LearningVision({locale}: {locale:"fr"|"en"}) {
  const en=locale==="en";
  const content=en?{title:"Semester course",subtitle:"Class · Teaching team",items:["Live class","Course resources","Activity & progress"]}:{title:"Cours du semestre",subtitle:"Classe · Équipe pédagogique",items:["Classe en direct","Ressources du cours","Activité et progression"]};
  return <div className="rounded-xl border border-border bg-bg-alt p-4 sm:p-5" data-testid="home-learning-vision">
    <div className="rounded-lg border border-border bg-bg-card p-3 sm:p-5">
      <p className="text-xs font-semibold text-accent">{content.subtitle}</p>
      <h3 className="mt-2 font-serif text-2xl font-light">{content.title}</h3>
      <ol className="mt-3 grid gap-2">{content.items.map((label,i)=><li key={label} className="flex min-h-10 items-center gap-3 rounded-md border border-border bg-bg-alt p-2.5"><span className="font-mono text-xs text-accent">0{i+1}</span><span className="text-sm font-medium">{label}</span></li>)}</ol>
      <p className="mt-4 text-xs text-text-secondary">{en?"Illustrative concept, not a live course or booking.":"Illustration conceptuelle, aucun cours ni inscription réelle."}</p>
    </div>
  </div>;
}

export function UniverseHub({bandeauEtablissements}: {bandeauEtablissements?: ReactNode}) {
  const locale = useLocale() === "en" ? "en" : "fr";
  const t = useTranslations("welcome");
  const nav = useTranslations("nav");
  const s = homeStory[locale];
  const [selected, setSelected] = useState<StoryKey>("finance");
  const demo = demoPath(locale);
  const trackDemo = (location: "hub_nav_contact" | "hub_hero_demo" | "hub_benefits_demo") => track("cta_click", {location, locale});
  const scene = s.scenes[selected];
  const reduced=useReducedMotion();

  return (
    <main className="editorial-home min-h-screen overflow-clip bg-bg text-text">
      <ScrollProgress/>
      <SiteNav logo={<Logo className="[&_img]:h-9"/>} libelles={{ouvrirMenu:nav("menuOpen"),fermerMenu:nav("menuClose")}}
        seuilLiens="xl" liens={navigationMarketing(locale)}
        action={({fermerMenu,contexte})=><a href={demo} onClick={()=>{fermerMenu();trackDemo("hub_nav_contact")}}
          className={contexte==="barre"?"inline-flex min-h-11 items-center whitespace-nowrap rounded border border-accent bg-accent px-3 text-sm font-medium text-white hover:bg-accent-hover":"min-h-11 font-serif text-[1.75rem] font-light text-accent"}>{t("conversion.nav")}</a>}/>

      <section className="relative isolate overflow-hidden bg-bg pt-20 text-text lg:pt-[4.75rem]" data-testid="editorial-hero">
        <div className={wide+" relative pt-3 pb-12 md:pt-3 md:pb-14"}>
          <div className="editorial-main-stage relative isolate grid items-center gap-10 px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,.92fr)] lg:gap-12 lg:px-14 lg:py-9 text-white">
            <Reveal className="min-w-0">
              <p className="mb-5 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[.13em] text-white"><i className="h-2 w-2 rounded-full bg-[#f58220]" aria-hidden/>{s.kicker}</p>
              <h1 className="editorial-title max-w-[12ch] font-sans font-semibold leading-[.96] tracking-[-.055em] text-white [overflow-wrap:anywhere]" style={{color:"#fff",fontFamily:"var(--font-plex-sans), system-ui, sans-serif"}}>{s.title}</h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#f2f6ff] md:text-lg">{s.lead}</p>
              <div className="mt-7 grid max-w-[28rem] gap-3">
                <a href={demo} data-testid="home-demo" onClick={()=>trackDemo("hub_hero_demo")} className="group flex min-h-14 items-center justify-between gap-4 rounded-full bg-white px-5 py-2 text-base font-semibold text-[#09264e] transition hover:bg-blue-50">{s.demo}<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f58220] text-[#101c35] transition group-hover:translate-x-1"><ArrowRight className="h-5 w-5" aria-hidden/></span></a>
                <a href="#benefices-kl" className="inline-flex min-h-11 w-fit items-center gap-3 text-sm font-semibold text-white hover:underline"><ChevronDown className="h-5 w-5 rounded-full bg-[#f58220] p-0.5 text-[#101c35]" aria-hidden/>{s.discover}</a>
              </div>
              <a href={`/${locale}/inscription`} onClick={()=>track("cta_click",{location:"hub_inscription",locale})} aria-label={nav("inscriptionAria")}
                className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white hover:underline"><GraduationCap className="h-4 w-4" aria-hidden/>{s.student}</a>
            </Reveal>
            <Reveal delay={.1} className="min-w-0">
              <div className="editorial-feature relative isolate aspect-[6/5] overflow-visible rounded-[2rem] bg-[#e6efff] text-[#09264e]" data-testid="hero-editorial-feature">
                <span className="absolute left-6 top-[13%] z-10 rounded-full border border-[#09264e]/35 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider">{s.heroVisualLabel}</span>
                <div aria-hidden className="absolute inset-x-8 bottom-8 top-[12%] rounded-[2rem] border border-[#09264e]/15"/>
                <HeroFeatureMotion>{editorialAssets.portrait? <m.div initial={reduced?false:{y:35,scale:.96}} animate={{y:0,scale:1}} transition={{duration:.8,ease:[.22,1,.36,1]}} className="absolute inset-0"><Image src={editorialAssets.portrait} alt="" fill priority className="object-contain object-bottom" sizes="(max-width:1023px) 92vw, 48vw"/></m.div>:<m.div initial={reduced?false:{y:34,rotate:-8}} animate={{y:0,rotate:-3}} transition={{duration:.9,ease:[.22,1,.36,1]}} className="absolute inset-x-[7%] bottom-[15%] overflow-hidden rounded-xl border border-white/80 bg-white p-1.5 shadow-[0_18px_45px_#14204440]">
                  <Image src="/img/proofs/payments.webp" width={1500} height={925} alt={s.evidence} priority sizes="(max-width:1023px) 80vw,48vw" quality={80} className="h-auto w-full rounded-lg"/>
                </m.div>}</HeroFeatureMotion>
                <span className="absolute bottom-4 right-5 z-10 rounded-full bg-[#0340a0] px-4 py-2 text-xs font-semibold text-white">{editorialAssets.portrait?s.heroPortraitCaption:(locale==="fr"?"Interface réelle · démonstration":"Actual interface · demo data")}</span>
                <span aria-hidden className="absolute -bottom-5 left-5 z-10 grid h-14 w-14 place-items-center rounded-full bg-[#f58220] text-[#101c35]"><ArrowRight className="h-7 w-7 -rotate-45"/></span>
              </div>
            </Reveal>
          </div>
          <div className="mt-6 md:mt-7">
            <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-[.12em] text-text" style={{fontFamily:"var(--font-plex-sans), system-ui, sans-serif",fontWeight:600}}>{s.choose}</h2>
            <FluidBento items={storyKeys} label={s.choose} variant="scenes" testId="problem-bento" defaultActive={storyKeys.indexOf(selected)}>
              {(_,i,expanded)=>{
                const key=storyKeys[i],item=s.scenes[key];
                return <button type="button" data-testid={`home-scene-${key}`} data-featured={expanded?"true":"false"} aria-pressed={selected===key} onClick={()=>{setSelected(key);track("home_situation_select",{situation:key,locale});}}
                  className={"editorial-folder group relative isolate flex h-full w-full min-w-0 flex-col justify-between overflow-hidden rounded-[1.25rem] p-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:p-5 "+FOLDER_TONES[i]+(selected===key?" ring-2 ring-accent ring-offset-2 ring-offset-bg":"")}>
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider">0{i+1}</span>
                    <span className={"flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-current "+(selected===key?"bg-[#09264e] text-white":"")}><ArrowRight className="h-4 w-4 -rotate-45" aria-hidden/></span>
                  </span>
                  <m.span layout="position" className="mt-4 block max-w-[20ch] text-[clamp(.9rem,1.4vw,1.3rem)] font-semibold leading-tight">{item.short}</m.span>
                </button>;
              }}
            </FluidBento>
            <div className="mt-4 flex min-h-12 flex-wrap items-center justify-between gap-x-5 gap-y-1" aria-live="polite" data-testid="home-scene-preview">
              <p className="text-sm font-medium text-text-secondary">{scene.role}</p>
              <a href={`#probleme-${selected}`} data-testid="home-scene-link" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent underline underline-offset-4">{s.explore}<ArrowRight className="h-4 w-4" aria-hidden/></a>
            </div>
          </div>
        </div>
      </section>

      {bandeauEtablissements}

      <div id="benefices-kl" className="scroll-mt-20">
        {storyKeys.map(key=><StoryChapter key={key} story={key} locale={locale} demo={demo} onDemo={()=>trackDemo("hub_benefits_demo")}/>)}
      </div>

      <section data-testid="home-learn" className="border-t border-border bg-bg py-14 md:py-20">
        <div className={wide+" grid items-center gap-8 lg:grid-cols-2"}>
          <Reveal><p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">{s.vision}</p>
            <h2 className="mt-3 max-w-xl font-sans text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-tight">{locale==="fr"?"Et si le cours continuait après la salle de classe ?":"What if learning continued beyond the classroom?"}</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary">{locale==="fr"?"KLASSCI Learn vise à aider les établissements à organiser leurs cours en ligne et à partager les ressources pédagogiques.":"KLASSCI Learn aims to help institutions organise online lessons and share learning resources."}</p>
            <a href={`/${locale}/lms`} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-accent hover:underline">{locale==="fr"?"Découvrir KLASSCI Learn":"Explore KLASSCI Learn"}<ArrowRight className="h-4 w-4" aria-hidden/></a>
          </Reveal><Reveal delay={.12}><LearningVision locale={locale}/></Reveal>
        </div>
      </section>

      <section id="univers" className="scroll-mt-20 border-t border-border bg-bg-alt py-16 md:py-24" aria-labelledby="identity-heading">
        <div className={wide}>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">{t("selector.eyebrow")}</p>
          <h2 id="identity-heading" className="mt-4 max-w-3xl font-serif text-[clamp(2.4rem,5vw,4.5rem)] font-light leading-tight">{s.identity}</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-text-secondary">{s.identityIntro}</p>
          <div className="mt-8">
            <HeroBento label={t("selector.eyebrow")} conceptLabel={s.vision} cards={DOORS.map(({key,href,image})=>({key,href:`/${locale}${href}`,image,label:t(`doors.${key}.name`),detail:t(`doors.${key}.desc`),conceptual:key==="lms"}))}/>
          </div>
        </div>
      </section>

      <div className="border-t border-border bg-bg"><UniversityImpact scope="home"/></div>

      <section className={wide+" py-14 md:py-20"} aria-labelledby="optional-heading">
        <h2 id="optional-heading" className="font-serif text-3xl font-light md:text-4xl">{s.optional}</h2>
        <p className="mt-3 text-text-secondary">{s.optionalIntro}</p>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {["/diagnostic","/outils/recettes","/outils/charge-administrative"].map((href,i)=><a key={href} href={`/${locale}${href}`} className="flex min-h-16 items-center justify-between gap-3 rounded-xl border border-border bg-bg-card p-4 text-sm font-semibold text-accent hover:underline">{s.tools[i]}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden/></a>)}
        </div>
      </section>
      <section className="bg-[#0453cb] py-14 text-white md:py-20">
        <div className={wide+" grid items-end gap-8 lg:grid-cols-[1fr_auto]"}>
          <div><h2 className="max-w-4xl font-serif text-4xl font-light leading-tight text-white md:text-6xl" style={{color:"#ffffff"}}>{s.close}</h2><p className="mt-5 max-w-2xl text-lg text-slate-200">{s.closeText}</p></div>
          <a href={demo} onClick={()=>trackDemo("hub_benefits_demo")} className="inline-flex min-h-12 w-fit items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#08152d] hover:bg-blue-100">{s.demo}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden/></a>
        </div>
      </section>
    </main>
  );
}
