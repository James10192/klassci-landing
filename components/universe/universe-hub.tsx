"use client";

import Image from "next/image";
import { editorialAssets } from "@/lib/marketing/editorial-assets";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import ChevronDown from "lucide-react/dist/esm/icons/chevron-down";
import GraduationCap from "lucide-react/dist/esm/icons/graduation-cap";
import { useLocale, useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { Logo } from "@/components/ui/logo";
import { SiteNav } from "@/components/sections/site-nav";
import { FluidBento } from "@/components/universe/fluid-bento";
import { m } from "framer-motion";
import {ScrollProgress, Reveal} from "@/components/universe/story-motion";
import { HeroExplorer } from "@/components/universe/hero-explorer";
import { ConnectedSchool, HiddenCost } from "@/components/universe/home-narrative";
import { StoryChapter } from "@/components/universe/story-chapter";
import { UniversityImpact } from "@/components/universe/university-impact";
import { HeroBento } from "@/components/universe/hero-bento";
import { demoPath } from "@/lib/marketing/demo-booking";
import { homeStory, storyKeys, type StoryKey } from "@/lib/marketing/home-story";
import { track } from "@/lib/analytics/track";
import { navigationMarketing } from "@/lib/navigation";

const DOORS = [
  {key:"universite",href:"/universite"},
  {key:"grande-ecole",href:"/grande-ecole"},
  {key:"college",href:"/college"},
  {key:"lms",href:"/lms"},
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

  return (
    <main className="editorial-home min-h-screen overflow-clip bg-bg text-text">
      <ScrollProgress/>
      <SiteNav logo={<Logo className="[&_img]:h-9"/>} libelles={{ouvrirMenu:nav("menuOpen"),fermerMenu:nav("menuClose")}}
        seuilLiens="xl" liens={navigationMarketing(locale)}
        action={({fermerMenu,contexte})=><a href={demo} onClick={()=>{fermerMenu();trackDemo("hub_nav_contact")}}
          className={contexte==="barre"?"inline-flex min-h-11 items-center whitespace-nowrap rounded border border-accent bg-accent px-3 text-sm font-medium text-white hover:bg-accent-hover":"min-h-11 font-serif text-[1.75rem] font-light text-accent"}>{t("conversion.nav")}</a>}/>

      <section className="narrative-hero relative isolate overflow-hidden pt-20 pb-10 text-white lg:pt-[4.75rem]" data-testid="editorial-hero">
        <div className={wide+" relative pt-8 pb-7 md:pt-10 md:pb-10"}>
          <div className="relative isolate grid items-center gap-10 py-5 lg:grid-cols-[minmax(0,1.03fr)_minmax(0,.97fr)] lg:gap-14 lg:py-8">
            <Reveal className="min-w-0">
              <p className="mb-5 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[.13em] text-white"><i className="h-2 w-2 rounded-full bg-[#f58220]" aria-hidden/>{s.kicker}</p>
              <h1 className="max-w-[14ch] font-sans text-[clamp(2.9rem,5.75vw,5.9rem)] font-semibold leading-[.99] tracking-[-.055em] text-white [overflow-wrap:anywhere]" style={{color:"#fff",fontFamily:"var(--font-plex-sans), system-ui, sans-serif"}}>{locale==="fr"?<>Une école.<br/><span className="text-[#ffc18a]">Des réponses.</span></>:<>One school.<br/><span className="text-[#ffc18a]">Clear answers.</span></>}</h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#f2f6ff] md:text-lg">{s.lead}</p>
              <div className="mt-7 grid max-w-[28rem] gap-3">
                <a href={demo} data-testid="home-demo" onClick={()=>trackDemo("hub_hero_demo")} className="group flex min-h-14 items-center justify-between gap-4 rounded-full bg-white px-5 py-2 text-base font-semibold text-[#09264e] transition hover:bg-blue-50">{s.demo}<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f58220] text-[#101c35] transition group-hover:translate-x-1"><ArrowRight className="h-5 w-5" aria-hidden/></span></a>
                <a href="#benefices-kl" className="inline-flex min-h-11 w-fit items-center gap-3 text-sm font-semibold text-white hover:underline"><ChevronDown className="h-5 w-5 rounded-full bg-[#f58220] p-0.5 text-[#101c35]" aria-hidden/>{s.discover}</a>
              </div>
              <a href={`/${locale}/inscription`} onClick={()=>track("cta_click",{location:"hub_inscription",locale})} aria-label={nav("inscriptionAria")}
                className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white hover:underline"><GraduationCap className="h-4 w-4" aria-hidden/>{s.student}</a>
            </Reveal>
            <Reveal delay={.1} className="min-w-0">
              <HeroExplorer locale={locale}/>

            </Reveal>
          </div>
        </div>
      </section>
      {bandeauEtablissements}
      <section className="bg-white py-14 text-[#101c35] md:py-20" data-testid="problem-questions">
        <div className={wide}>
          <Reveal className="relative grid items-end gap-4 sm:grid-cols-[1fr_auto]"><div><p className="text-xs font-semibold uppercase tracking-widest text-[#0453cb]">{locale==="fr"?"Dans vos couloirs, chaque jour":"In your corridors, every day"}</p><h2 className="mt-4 max-w-3xl font-sans text-[clamp(2.3rem,4.3vw,4rem)] font-semibold leading-tight tracking-tight" style={{color:"#101c35"}}>{locale==="fr"?"Ces questions vous sont familières ?":"Do these questions sound familiar?"}</h2></div>{editorialAssets.portrait&&<Image src={editorialAssets.portrait} alt="" width={300} height={270} className="h-36 w-44 object-contain object-bottom sm:h-44 sm:w-56"/>}</Reveal>
          <div className="mt-6 md:mt-7">
            <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-[.12em] text-[#101c35]" style={{fontFamily:"var(--font-plex-sans), system-ui, sans-serif",fontWeight:600}}>{s.choose}</h2>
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
              <p className="text-sm font-medium text-[#45536c]">{scene.role}</p>
              <a href={`#probleme-${selected}`} data-testid="home-scene-link" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent underline underline-offset-4">{s.explore}<ArrowRight className="h-4 w-4" aria-hidden/></a>
            </div>
          </div>
        </div>
      </section>
      <ConnectedSchool locale={locale}/>
      <HiddenCost locale={locale}/>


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
            <HeroBento label={t("selector.eyebrow")} conceptLabel={s.vision} cards={DOORS.map(({key,href})=>({key,href:`/${locale}${href}`,label:t(`doors.${key}.name`),detail:t(`doors.${key}.desc`),conceptual:key==="lms"}))}/>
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
