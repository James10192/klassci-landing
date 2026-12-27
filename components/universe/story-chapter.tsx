"use client";
import NextLink from "next/link";

import Image from "next/image";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import Play from "lucide-react/dist/esm/icons/play";
import { homeStory, storyKeys, type StoryKey } from "@/lib/marketing/home-story";
import { editorialAssets } from "@/lib/marketing/editorial-assets";
import { storyTutorials } from "@/lib/marketing/story-tutorials";
import { StoryProofGallery } from "./story-proof-gallery";
import { Reveal, SceneParallax, ChapterProgress } from "./story-motion";
import { track } from "@/lib/analytics/track";

type Props={story:StoryKey;locale:"fr"|"en";demo:string;onDemo:()=>void};
const destinations:Record<StoryKey,string>={finance:"/solutions/finance",scolarite:"/solutions/scolarite",gouvernance:"/solutions/gouvernance",enseignement:"/solutions/scolarite"};
const sectionName={
  fr:{finance:"La transparence financière",scolarite:"La confiance académique",gouvernance:"La responsabilité",enseignement:"Le suivi pédagogique"},
  en:{finance:"Financial transparency",scolarite:"Academic confidence",gouvernance:"Accountability",enseignement:"Teaching oversight"},
};
const wide="mx-auto w-full max-w-[92rem] px-5 sm:px-8 lg:px-12";

function ContextPhoto({story,locale}: Pick<Props,"story"|"locale">) {
  const image=editorialAssets.situations[story];
  if(!image)return null;
  return <div className="relative aspect-[4/3] min-h-[13rem] overflow-hidden rounded-2xl bg-[#e6efff] sm:aspect-[16/10]" data-testid={`context-photo-${story}`}>
    <SceneParallax><Image src={image} alt="" fill sizes="(max-width:1023px) 90vw, 60vw" className="object-cover" quality={80}/></SceneParallax>
    <span className="absolute bottom-3 left-3 rounded-full bg-[#081b3d]/90 px-3 py-1.5 text-[11px] font-medium text-white">{locale==="fr"?"Mise en situation":"Illustrative scene"}</span>
  </div>;
}

function StoryHeading({story,locale,dark=false,wideHeading=false}:Pick<Props,"story"|"locale">&{dark?:boolean;wideHeading?:boolean}){
  const s=homeStory[locale],item=s.scenes[story];
  return <div data-testid={`story-problem-${story}`} className={story==="gouvernance"?"grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,.95fr)] lg:items-center":"min-w-0"}>
    <div>
    <p className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[.13em]" style={{color:dark?"#f9c08d":"#0453cb"}}><span className="inline-block h-2 w-2 rounded-full bg-[#f58220]"/>0{storyKeys.indexOf(story)+1} / {sectionName[locale][story]}</p>
    <h2 data-gsap-title id={`story-title-${story}`} className={"leading-display mt-5 font-sans font-semibold tracking-[-.04em] text-[clamp(2.05rem,3.6vw,3.75rem)] "+(wideHeading?"max-w-[24ch]":"max-w-[17ch]")} style={{color:dark?"#fff":"#101c35",fontFamily:"var(--font-plex-sans), system-ui, sans-serif"}}>{item.headline.replace(/ \?$/,"\u00a0?")}</h2>
    <p className="mt-4 max-w-[57ch] text-[15px] leading-relaxed md:text-lg" style={{color:dark?"#d9e6fa":"#45536c"}}>{item.pain}</p>
    <p className="mt-4 text-xs font-semibold" style={{color:dark?"#d9e6fa":"#45536c"}}>{item.role}</p>
    </div>
    {editorialAssets.situations[story]&&<div className={story==="gouvernance"?"min-w-0":"mt-6"}><ContextPhoto story={story} locale={locale}/></div>}
  </div>;
}

function Steps({story,locale,mode}:Pick<Props,"story"|"locale">&{mode:"line"|"timeline"|"dark"|"strip"}){
  const s=homeStory[locale],item=s.scenes[story],dark=mode==="dark";
  const horizontal=mode==="timeline"||mode==="strip";
  return <div data-testid={`story-practical-${story}`} className="min-w-0">
    <p className="mb-3 text-[11px] font-semibold uppercase tracking-[.12em]" style={{color:dark?"#ffc58f":"#0453cb"}}>{s.practical}</p>
    <ol className={horizontal?"grid gap-5 md:grid-cols-3":"space-y-2"}>
      {item.moves.map((move,i)=><li key={move} data-story-step className={horizontal?"relative border-t-2 border-[#0453cb]/25 pt-5":"relative flex gap-3 border-t pt-3 pb-2 "+(dark?"border-white/20":"border-[#b9c8dc]")}>
        <span data-step-rule aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left bg-[#f58220]"/>
        <span aria-hidden className={horizontal?"mb-3 block font-mono text-xs font-semibold text-[#0453cb]":"shrink-0 pt-0.5 font-mono text-xs font-semibold"} style={!horizontal?{color:dark?"#ffc58f":"#0453cb"}:undefined}>0{i+1}</span>
        <div data-step-content><p className="text-base font-semibold leading-tight" style={{color:dark?"#fff":"#101c35"}}>{move}</p><p className="mt-1 text-sm leading-relaxed" style={{color:dark?"#d9e6fa":"#45536c"}}>{item.details[i]}</p></div>
      </li>)}
    </ol>
  </div>;
}

function StoryOutcome({story,locale,demo,onDemo,dark=false,inline=false}:Props&{dark?:boolean;inline?:boolean}){
  const s=homeStory[locale],item=s.scenes[story],tutorial=storyTutorials[locale][story];
  return <div data-story-result data-testid={`story-outcome-${story}`} className={inline?"flex flex-wrap items-center justify-between gap-4":"space-y-4"}>
    <div className="max-w-lg"><span data-result-rule aria-hidden className="mb-3 block h-0.5 w-16 origin-left rounded-full bg-[#f58220]"/><p className="text-lg font-semibold leading-snug sm:text-xl" style={{color:dark?"#fff":"#101c35"}}>{item.outcome}</p></div>
    <div className="flex flex-wrap items-center gap-3">
      {tutorial&&<a href={tutorial} target="_blank" rel="noopener noreferrer" data-testid={`story-tutorial-${story}`} onClick={()=>track("home_tutorial_click",{situation:story,locale})} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline" style={{color:dark?"#fff":"#0453cb"}}><Play className="h-4 w-4" aria-hidden/>{s.watchTutorial}</a>}
      <NextLink href={demo} onClick={onDemo} className={"group inline-flex min-h-12 items-center justify-between gap-5 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors "+(dark?"bg-white text-[#101c35] hover:bg-[#e6efff]":"bg-[#0453cb] text-white hover:bg-[#0340a0]")}>{s.demo}<ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-1" aria-hidden/></NextLink>
    </div>
  </div>;
}

function Response({story,locale,dark=false}:Pick<Props,"story"|"locale">&{dark?:boolean}){
  const s=homeStory[locale],item=s.scenes[story];
  return <div>
    <p className="text-[11px] font-semibold uppercase tracking-[.12em]" style={{color:dark?"#ffc58f":"#0453cb"}}>{s.after}</p>
    <p className="mt-3 text-base leading-relaxed" style={{color:dark?"#e2edff":"#26374f"}}>{item.response}</p>
    <NextLink href={`/${locale}${destinations[story]}`} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline" style={{color:dark?"#fff":"#0453cb"}}>{item.link}<ArrowRight className="h-4 w-4" aria-hidden/></NextLink>
  </div>;
}

export function StoryChapter(props:Props){
  const {story,locale}=props;
  const gallery=<div data-testid={`story-solution-${story}`} className="min-w-0"><StoryProofGallery story={story} locale={locale}/></div>;
  const section={id:`probleme-${story}`,"data-testid":`home-problem-${story}`,"data-story-scroll":story,"aria-labelledby":`story-title-${story}`};
  if(story==="finance")return <section {...section} data-layout="finance-console" className="scroll-mt-20 border-t border-[#d8e0eb] bg-white py-12 text-[#101c35] md:py-18 lg:py-20">
    <div className={wide}>
      <ChapterProgress>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)] lg:items-start">
          <Reveal><StoryHeading story={story} locale={locale}/><div className="mt-8 border-t border-[#d8e0eb] pt-7"><Response story={story} locale={locale}/></div></Reveal>
          <Reveal direction="right" delay={.1} className="min-w-0">{gallery}</Reveal>
        </div>
      </ChapterProgress>
      <Reveal delay={.15} className="mt-12 border-t border-[#d8e0eb] pt-8"><Steps story={story} locale={locale} mode="strip"/></Reveal>
      <div className="mt-8 flex items-center gap-5 border-t border-[#d8e0eb] pt-7"><div className="w-1 shrink-0 self-stretch rounded-full bg-[#f58220]"/><div className="flex-1"><StoryOutcome {...props} inline/></div></div>
    </div>
  </section>;

  if(story==="scolarite")return <section {...section} data-layout="jury-dossier" className="scroll-mt-20 overflow-hidden border-t border-[#d8e0eb] bg-[#f3f6fb] py-12 text-[#101c35] md:py-18 lg:py-20">
    <div className={wide}>
      <Reveal>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,.7fr)] lg:items-end">
          <StoryHeading story={story} locale={locale} wideHeading/>
          <div className="border-l-2 border-[#f58220] pl-5 lg:mb-2"><Response story={story} locale={locale}/></div>
        </div>
      </Reveal>
      <Reveal delay={.12} className="mt-9 sm:mt-12 lg:mt-14">{gallery}</Reveal>
      <Reveal delay={.1} className="mt-10"><Steps story={story} locale={locale} mode="timeline"/></Reveal>
      <div className="mt-10 rounded-2xl border border-[#d0dbea] bg-white p-5 sm:p-7"><StoryOutcome {...props} inline/></div>
    </div>
  </section>;

  if(story==="gouvernance")return <section {...section} data-layout="audit-investigation" className="scroll-mt-20 relative isolate overflow-hidden bg-[#081b3d] py-12 text-white md:py-18 lg:py-20">
    <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_45%,#163f81_0%,transparent_65%)]"/>
    <div className={wide}>
      <Reveal><StoryHeading story={story} locale={locale} dark wideHeading/></Reveal>
      <div className="mt-10 grid gap-9 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,.6fr)] lg:items-center">
        <Reveal direction="left" className="min-w-0">{gallery}</Reveal>
        <Reveal direction="right" delay={.1} className="min-w-0"><Response story={story} locale={locale} dark/><div className="mt-6"><Steps story={story} locale={locale} mode="dark"/></div></Reveal>
      </div>
      <div className="mt-9 border-t border-white/25 pt-8"><StoryOutcome {...props} dark inline/></div>
    </div>
  </section>;

  return <section {...section} data-layout="teaching-planning" className="scroll-mt-20 overflow-hidden bg-white py-12 text-[#101c35] md:py-18 lg:py-20">
    <div className={wide}>
      <Reveal>
        <div className="rounded-[1.75rem] border border-[#cdddf4] bg-[#e6efff] px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
          <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)]"><StoryHeading story={story} locale={locale} wideHeading/><div className="rounded-xl border border-[#c8d7ed] bg-white/80 p-5"><Steps story={story} locale={locale} mode="line"/></div></div>
          <div className="mt-9 border-t border-[#b9cbe4] pt-7">{gallery}</div>
        </div>
      </Reveal>
      <Reveal delay={.12} className="mt-9 grid gap-7 lg:grid-cols-2 lg:items-end"><Response story={story} locale={locale}/><div className="border-l-2 border-[#f58220] pl-5"><StoryOutcome {...props}/></div></Reveal>
    </div>
  </section>;
}
