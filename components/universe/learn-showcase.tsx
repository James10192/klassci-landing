"use client";
import NextLink from "next/link";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right";
import {LearnClassroomPreview} from "@/components/lms/learn-classroom-preview";
import {Reveal} from "./story-motion";

export function LearnShowcase({locale}:{locale:"fr"|"en"}){
 const fr=locale==="fr";
 return <section id="learn" data-testid="home-learn" data-gsap-stage className="learn-showcase relative isolate overflow-hidden bg-[#e9f1ff] py-14 text-[#101c35] sm:py-20">
  <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-12">
   <Reveal className="grid items-end gap-5 lg:grid-cols-[1.12fr_.88fr]">
    <div><p className="inline-flex items-center gap-2 rounded-full border border-[#9ebce6] bg-white px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wide text-[#0340a0]"><span className="size-2 rounded-full bg-[#f58220]"/>{fr?"KLASSCI Learn · en développement":"KLASSCI Learn · in development"}</p>
    <h2 data-gsap-title className="mt-5 font-sans text-[clamp(2.3rem,5.45vw,5.3rem)] font-semibold leading-[1.03] tracking-[-.045em] text-[#10233f]" style={{fontFamily:"var(--font-plex-sans), system-ui, sans-serif"}}>{fr?<>La classe continue.<br/><span className="text-[#0453cb]">Même à distance.</span></>:<>The class continues.<br/><span className="text-[#0453cb]">Even at a distance.</span></>}</h2></div>
    <div className="pb-1"><p className="max-w-lg text-base leading-relaxed text-[#435a7a] sm:text-lg">{fr?"Un espace de cours en ligne pour que les établissements puissent organiser les séances, partager leurs supports et accompagner le parcours des étudiants.":"An online classroom for institutions to organise sessions, share learning materials and support each student's learning journey."}</p><NextLink href={`/${locale}/lms`} className="mt-5 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#0453cb] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0340a0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0453cb]">{fr?"Découvrir KLASSCI Learn":"Explore KLASSCI Learn"}<ArrowUpRight className="size-4 shrink-0" aria-hidden/></NextLink></div>
   </Reveal>
   <div className="learn-stage relative isolate mx-auto mt-9 overflow-hidden rounded-[1.75rem] bg-[#0a2853] px-3 pb-5 pt-8 sm:px-9 sm:pb-9 sm:pt-12 lg:px-[10%] lg:py-14">
     <div className="learn-stage-orbit absolute -right-20 -top-20 -z-10 aspect-square w-[43%] rounded-full border border-[#88b6f7]/50 bg-[#0453cb]/55" aria-hidden data-gsap-scrub="image"/>
     <div className="absolute -bottom-28 -left-16 -z-10 aspect-square w-[32%] rounded-full border-[2rem] border-[#f58220]/25" aria-hidden/>
     <div className="relative z-10 min-w-0" data-gsap-scrub="scale" data-testid="learn-scroll-scene"><LearnClassroomPreview locale={locale}/></div>
     <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 text-xs text-[#d2e3ff] sm:mt-6"><span className="inline-block size-2 rounded-full bg-[#f58220]"/>{fr?"Explorez les trois vues de la maquette":"Explore the three views of the concept"}</div>
   </div>
  </div>
 </section>
}
