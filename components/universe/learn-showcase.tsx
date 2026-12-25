"use client";
import NextLink from "next/link";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right";
import {LearnClassroomPreview} from "@/components/lms/learn-classroom-preview";
import {Reveal} from "./story-motion";
import {WewrLogo} from "@/components/lms/wewr-brand";

export function LearnShowcase({locale}:{locale:"fr"|"en"}){
 const fr=locale==="fr";
 return <section id="learn" data-testid="home-learn" data-gsap-stage className="learn-showcase relative isolate overflow-hidden bg-[#FBF5E9] py-14 text-[#271B36] sm:py-20">
  <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-12">
   <Reveal className="grid items-end gap-5 lg:grid-cols-[1.12fr_.88fr]">
    <div><div className="flex flex-wrap items-end gap-3"><WewrLogo className="h-14 w-44 max-w-full text-[#271B36] sm:h-16 sm:w-52"/><p className="pb-1 text-xs font-semibold uppercase tracking-wider" style={{color:"#594B62"}}>KLASSCI Learn</p></div>
    <h2 data-gsap-title className="mt-5 font-sans text-[clamp(2.3rem,5.45vw,5.3rem)] font-semibold leading-[1.03] tracking-[-.045em] text-[#271B36]" style={{fontFamily:"var(--font-plex-sans), system-ui, sans-serif",color:"#271B36"}}>{fr?<>La classe continue.<br/><span className="text-[#271B36]">Même à distance.</span></>:<>The class continues.<br/><span className="text-[#271B36]">Even at a distance.</span></>}</h2></div>
    <div className="pb-1"><p className="max-w-lg text-base leading-relaxed sm:text-lg" style={{color:"#594B62"}}>{fr?"Un espace de cours en ligne pour que les établissements puissent organiser les séances, partager leurs supports et accompagner le parcours des étudiants.":"An online classroom for institutions to organise sessions, share learning materials and support each student's learning journey."}</p><NextLink href={`/${locale}/lms`} className="mt-5 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#271B36] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#49395A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#271B36]">{fr?"Découvrir Wewr":"Explore Wewr"}<ArrowUpRight className="size-4 shrink-0" aria-hidden/></NextLink></div>
   </Reveal>
   <div className="learn-stage relative isolate mx-auto mt-9 overflow-hidden rounded-[1.75rem] bg-[#271B36] px-3 pb-5 pt-8 sm:px-9 sm:pb-9 sm:pt-12 lg:px-[10%] lg:py-14">
     <div className="learn-stage-orbit absolute -right-20 -top-20 -z-10 aspect-square w-[43%] rounded-full border border-[#FFC665]/50 bg-[#FFC665]/20" aria-hidden data-gsap-scrub="image"/>
     <div className="absolute -bottom-28 -left-16 -z-10 aspect-square w-[32%] rounded-full border-[2rem] border-[#FFC665]/25" aria-hidden/>
     <div className="relative z-10 min-w-0" data-gsap-scrub="scale" data-testid="learn-scroll-scene"><LearnClassroomPreview locale={locale}/></div>
     <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 text-xs text-[#FBF5E9] sm:mt-6"><span className="inline-block size-2 rounded-full bg-[#FFC665]"/>{fr?"Explorez les trois vues de cet exemple":"Explore the three views of this example"}</div>
   </div>
  </div>
 </section>
}
