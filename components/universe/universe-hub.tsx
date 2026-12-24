"use client";

import Image from "next/image";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import ChevronDown from "lucide-react/dist/esm/icons/chevron-down";
import CheckCircle from "lucide-react/dist/esm/icons/check-circle";
import Play from "lucide-react/dist/esm/icons/play";
import GraduationCap from "lucide-react/dist/esm/icons/graduation-cap";
import { useLocale, useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { Logo } from "@/components/ui/logo";
import { SiteNav } from "@/components/sections/site-nav";
import { FluidBento } from "@/components/universe/fluid-bento";
import { m } from "framer-motion";
import {HeroAtmosphere, ScrollProgress, Reveal, ParallaxMedia, SceneParallax, ChapterProgress} from "@/components/universe/story-motion";
import { UniversityImpact } from "@/components/universe/university-impact";
import { HeroBento } from "@/components/universe/hero-bento";
import { demoPath } from "@/lib/marketing/demo-booking";
import { storyTutorials } from "@/lib/marketing/story-tutorials";
import { homeStory, storyKeys, type StoryKey } from "@/lib/marketing/home-story";
import { track } from "@/lib/analytics/track";
import { navigationMarketing } from "@/lib/navigation";

const DOORS = [
  {key:"universite",href:"/universite",image:"/img/dashboard/07-lmd.png"},
  {key:"grande-ecole",href:"/grande-ecole",image:"/img/dashboard/04-results.png"},
  {key:"college",href:"/college",image:"/img/college/current-dashboard.png"},
  {key:"lms",href:"/lms",image:"/img/impact/virtual-class.svg"},
] as const;

const VISUALS = {
  finance: {photo:"/img/scenarios/finance.svg",position:"50% 45%",image:"/img/dashboard/finance.png", width:1874,height:929, href:"/solutions/finance"},
  scolarite: {photo:"/img/scenarios/scolarite.svg",position:"50% 45%",image:"/img/dashboard/03-enrolment.png",width:1874,height:922,href:"/solutions/scolarite"},
  gouvernance: {photo:"/img/scenarios/gouvernance.svg",position:"50% 45%",image:"/img/dashboard/01-dashboard.png",width:1873,height:921,href:"/solutions/gouvernance"},
  enseignement: {photo:"/img/scenarios/enseignement.svg",position:"50% 40%",image:"/img/impact/virtual-class.svg",width:900,height:560,href:"/lms"},
} as const;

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
    <main className="min-h-screen overflow-clip bg-bg text-text">
      <ScrollProgress/>
      <SiteNav logo={<Logo className="[&_img]:h-9"/>} libelles={{ouvrirMenu:nav("menuOpen"),fermerMenu:nav("menuClose")}}
        seuilLiens="xl" liens={navigationMarketing(locale)}
        action={({fermerMenu,contexte})=><a href={demo} onClick={()=>{fermerMenu();trackDemo("hub_nav_contact")}}
          className={contexte==="barre"?"inline-flex min-h-11 items-center whitespace-nowrap rounded border border-accent bg-accent px-3 text-sm font-medium text-white hover:bg-accent-hover":"min-h-11 font-serif text-[1.75rem] font-light text-accent"}>{t("conversion.nav")}</a>}/>

      <section className="relative isolate overflow-hidden bg-[#08152d] pt-16 text-white lg:pt-24">
        <HeroAtmosphere/>
        <div className={wide+" relative grid min-h-[calc(88svh-6rem)] items-center gap-8 py-12 md:py-16 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] lg:gap-16 lg:py-16"}>
          <Reveal className="min-w-0">
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.13em] text-[#b5d2ff]">{s.kicker}</p>
            <h1 className="max-w-[18ch] font-serif text-[clamp(2.55rem,4.7vw,4.75rem)] font-light leading-[1.02] tracking-tight text-white [overflow-wrap:anywhere]" style={{color:"#fff"}}>{s.title}</h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 md:text-lg">{s.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={demo} data-testid="home-demo" onClick={()=>trackDemo("hub_hero_demo")} className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#08152d] hover:bg-blue-100">{s.demo}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden/></a>
              <a href="#benefices-kl" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-slate-400 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">{s.discover}<ChevronDown className="h-4 w-4 shrink-0" aria-hidden/></a>
            </div>
            <a href={`/${locale}/inscription`} onClick={()=>track("cta_click",{location:"hub_inscription",locale})} aria-label={nav("inscriptionAria")}
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#b5d2ff] underline-offset-4 hover:underline"><GraduationCap className="h-4 w-4" aria-hidden/>{s.student}</a>
          </Reveal>
          <Reveal className="min-w-0" delay={.08}>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.12em] text-white" style={{color:"#fff"}}>{s.choose}</h2>
            <FluidBento items={storyKeys} label={s.choose} variant="scenes" testId="problem-bento" defaultActive={storyKeys.indexOf(selected)}>
              {(_,i,expanded)=>{
                const key=storyKeys[i],item=s.scenes[key],visual=VISUALS[key];
                return <button type="button" data-testid={`home-scene-${key}`} data-featured={expanded?"true":"false"} aria-pressed={selected===key} onClick={()=>{setSelected(key);track("home_situation_select",{situation:key,locale});}}
                  className={"group relative isolate flex h-full w-full min-w-0 flex-col justify-end overflow-hidden rounded-2xl border-2 p-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:p-4 "+(selected===key?"border-white":"border-white/20 hover:border-white/80")}>
                  <m.span className="absolute inset-0 -z-10 block bg-[#142d58]" aria-hidden initial={{y:24,scale:1.12}} animate={{y:0,scale:expanded?1:1.075}} transition={{y:{duration:.75,delay:i*.08,ease:[.22,1,.36,1]},scale:{duration:.5}}}>
                    <Image src={visual.photo} alt="" fill sizes="(max-width:1023px) 48vw, 35vw" quality={75} priority={i===0} loading={i===0?undefined:"eager"}
                      style={{objectPosition:visual.position}} className="object-cover"/>
                  </m.span>
                  <span aria-hidden className="absolute inset-0 -z-[5] bg-gradient-to-t from-[#08152d] via-[#08152d]/40 to-transparent"/>
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#08152d]"><ArrowRight className="h-4 w-4" aria-hidden/></span>
                  <m.span layout="position" className="block max-w-[22ch] text-[clamp(.9rem,1.5vw,1.25rem)] font-semibold leading-snug text-white drop-shadow-md">{item.short}</m.span>
                </button>;
              }}
            </FluidBento>
            <div className="mt-5 flex min-h-16 flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-white/30 pt-4" aria-live="polite" data-testid="home-scene-preview">
              <p className="max-w-[24rem] text-sm font-semibold text-white">{scene.role}</p>
              <a href={`#probleme-${selected}`} data-testid="home-scene-link" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white underline underline-offset-4">{s.explore}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden/></a>
            </div>
          </Reveal>
        </div>
      </section>

      {bandeauEtablissements}

      <div id="benefices-kl" className="scroll-mt-20">
        {storyKeys.map((key,i)=>{
          const item=s.scenes[key],visual=VISUALS[key],concept=key==="enseignement";
          const tutorial=storyTutorials[locale][key];
          return <section key={key} id={`probleme-${key}`} data-testid={`home-problem-${key}`} aria-labelledby={`story-title-${key}`}
            className={"scroll-mt-20 border-t border-border "+(i%2===0?"bg-bg":"bg-bg-alt")}>
            <div className={wide+" py-16 md:py-24 lg:py-28"}>
              <ChapterProgress className="max-w-5xl"><Reveal className="max-w-5xl">
                <p className="font-mono text-xs uppercase tracking-[0.11em] text-text-secondary">0{i+1} / {item.role}</p>
                <h2 id={`story-title-${key}`} className="mt-4 max-w-[24ch] font-serif text-[clamp(2.15rem,4.2vw,4.35rem)] font-light leading-[1.07] tracking-tight [overflow-wrap:anywhere]">{item.headline}</h2>
              </Reveal></ChapterProgress>
              <div className="relative mt-10 grid gap-5 lg:grid-cols-2 lg:gap-6">
                <Reveal direction="left" className="min-w-0">
                  <article className="h-full overflow-hidden rounded-2xl border border-border bg-bg-card" data-testid={`story-problem-${key}`}>
                    <div className="relative isolate aspect-[16/10] overflow-hidden bg-[#08152d]">
                      <SceneParallax><Image src={visual.photo} fill alt="" sizes="(max-width:1023px) 92vw, 47vw" quality={80} className="object-cover" style={{objectPosition:visual.position}}/></SceneParallax>
                      <span className="absolute left-4 top-4 rounded-full bg-[#08152d] px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white">{s.before}</span>
                    </div>
                    <div className="p-5 sm:p-7">
                      <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary">{s.situation}</p>
                      <p className="mt-3 text-base leading-relaxed text-text md:text-lg">{item.pain}</p>
                    </div>
                  </article>
                </Reveal>
                <Reveal delay={.15} direction="right" className="min-w-0">
                  <article className="h-full overflow-hidden rounded-2xl border border-border bg-bg-card shadow-sm" data-testid={`story-solution-${key}`}>
                    <div className={"relative flex items-center justify-center overflow-hidden bg-[#eaf1ff] px-3 pt-12 pb-3 sm:px-6 sm:pb-5 "+(concept?"min-h-[22rem] lg:aspect-[16/10]":"aspect-[16/10]")}>
                      <span className="absolute left-4 top-4 rounded-full bg-[#0453cb] px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white">{concept?s.vision:s.after}</span>
                      <div className="w-full min-w-0">
                        {concept?<LearningVision locale={locale}/>:<ParallaxMedia><Image src={visual.image} width={visual.width} height={visual.height} alt={s.evidence} sizes="(max-width:1023px) 86vw, 42vw" quality={80} className="h-auto w-full rounded-lg bg-bg-alt object-contain"/></ParallaxMedia>}
                      </div>
                    </div>
                    <div className="p-5 sm:p-7">
                      <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary">{concept?s.vision:s.evidence}</p>
                      <p className="mt-3 text-base leading-relaxed text-text md:text-lg">{item.response}</p>
                      <ul className="mt-5 grid gap-2">
                        {item.moves.map(move=><li key={move} className="flex items-start gap-3 text-sm font-medium leading-relaxed"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden/>{move}</li>)}
                      </ul>
                      <div className="mt-5 flex flex-wrap gap-4">
                        <a href={`/${locale}${visual.href}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline">{item.link}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden/></a>
                        {tutorial&&<a href={tutorial} target="_blank" rel="noopener noreferrer" onClick={()=>track("home_tutorial_click",{situation:key,locale})} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-3 text-sm font-semibold text-text hover:underline" data-testid={`story-tutorial-${key}`}><Play className="h-4 w-4 shrink-0 text-accent" aria-hidden/>{s.watchTutorial}</a>}
                      </div>
                    </div>
                  </article>
                </Reveal>
              </div>
              <Reveal className="mt-8 border-l-2 border-accent pl-5">
                <p className="font-serif text-[clamp(1.45rem,2.4vw,2.1rem)] font-light leading-snug">{item.outcome}</p>
              </Reveal>
            </div>
          </section>;
        })}
      </div>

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
      <section className="bg-[#08152d] py-14 text-white md:py-20">
        <div className={wide+" grid items-end gap-8 lg:grid-cols-[1fr_auto]"}>
          <div><h2 className="max-w-4xl font-serif text-4xl font-light leading-tight text-white md:text-6xl" style={{color:"#ffffff"}}>{s.close}</h2><p className="mt-5 max-w-2xl text-lg text-slate-200">{s.closeText}</p></div>
          <a href={demo} onClick={()=>trackDemo("hub_benefits_demo")} className="inline-flex min-h-12 w-fit items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#08152d] hover:bg-blue-100">{s.demo}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden/></a>
        </div>
      </section>
    </main>
  );
}
