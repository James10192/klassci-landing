"use client";
import NextLink from "next/link";
import {useLocale} from "next-intl";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import {StoryProofGallery} from "@/components/universe/story-proof-gallery";
import {track} from "@/lib/analytics/track";

export function Hero(){
 const locale=useLocale()==="en"?"en":"fr",fr=locale==="fr";
 return <section className="relative isolate overflow-hidden bg-[#081b3d] pt-24 pb-14 text-white sm:pt-28 lg:pt-32 lg:pb-20" aria-labelledby="hero-title">
  <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,#1545a2_0%,transparent_55%)]"/>
  <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-15" style={{backgroundImage:"linear-gradient(90deg,#8cbafd 1px,transparent 1px),linear-gradient(#8cbafd 1px,transparent 1px)",backgroundSize:"64px 64px",maskImage:"linear-gradient(to left,black,transparent)"}}/>
  <div className="mx-auto grid max-w-[92rem] min-w-0 items-center gap-9 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.03fr)_minmax(0,.97fr)] lg:gap-12 lg:px-12">
   <div className="min-w-0">
    <span className="inline-flex items-center gap-2 rounded-full border border-[#7fabe9]/55 bg-[#102f58] px-3 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#dbe8ff]"><span className="size-2 rounded-full bg-[#f58220]"/>{fr?"KLASSCI Université · LMD":"KLASSCI University · LMD"}</span>
    <h1 id="hero-title" className="leading-display mt-6 max-w-[14ch] font-sans text-[clamp(2.6rem,5.5vw,5.1rem)] font-semibold tracking-[-.045em]" style={{color:"#fff"}}>{fr?<>Du semestre à la décision du jury. <span className="text-[#ffc18a]">Un parcours lisible.</span></>:<>From semester to exam board decision. <span className="text-[#ffc18a]">One clear record.</span></>}</h1>
    <p className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg" style={{color:"#dceaff"}}>{fr?"UE, crédits, résultats, rattrapages et suivi des étudiants : rapprochez les informations de chaque équipe pour mieux organiser les parcours LMD.":"Modules, credits, results, resits and student follow-up: bring information together so each team can manage LMD pathways."}</p>
    <div className="mt-5 flex flex-wrap gap-2">{(fr?["Semestres","UE et crédits","Délibérations"]:["Semesters","Modules & credits","Exam boards"]).map(s=><span key={s} className="rounded-full border border-[#6d97d2]/65 px-3 py-1.5 text-xs font-semibold text-[#e6efff]">{s}</span>)}</div>
    <div className="mt-7 flex flex-wrap gap-3">
     <NextLink href={`/${locale}/demonstration`} onClick={()=>track("cta_click",{location:"hero_primary",locale})} className="inline-flex min-h-14 items-center gap-3 rounded-full bg-white px-5 text-sm font-semibold text-[#081b3d]">{fr?"Réserver un diagnostic gratuit":"Book a free consultation"}<ArrowRight className="size-5" aria-hidden/></NextLink>
     <a href="#fonctionnalites" onClick={()=>track("cta_click",{location:"hero_secondary",locale})} className="inline-flex min-h-14 items-center gap-2 rounded-full border border-[#8fb3e5] px-5 text-sm font-semibold text-white">{fr?"Explorer les fonctionnalités":"Explore features"}</a>
    </div>
    <NextLink href={`/${locale}/grande-ecole`} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#ffc18a] underline underline-offset-4">{fr?"Vous dirigez une grande école BTS ?":"Running a BTS higher education school?"}<ArrowRight className="size-4" aria-hidden/></NextLink>
   </div>
   <div data-gsap-stage className="relative min-w-0">
    <div data-gsap-scrub="scale" className="min-w-0 rounded-[1.75rem] border border-[#8fb3e5]/50 bg-[#f6f8fc] p-4 text-[#10233f] shadow-[0_24px_70px_#020c2099] sm:p-7">
     <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#d4e0ef] pb-4"><div><p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#0453cb]">{fr?"Exemple d'un parcours universitaire":"Example university workflow"}</p><h2 className="mt-2 text-2xl font-semibold" style={{color:"#10233f"}}>{fr?"De la note au PV":"From grade to minutes"}</h2></div><span className="rounded-full bg-[#e4efff] px-3 py-1.5 text-xs font-semibold text-[#0453cb]">LMD</span></div>
     <StoryProofGallery story="scolarite" locale={locale} mode="hero"/>
     <div className="grid grid-cols-3 gap-2 border-t border-[#d4e0ef] pt-4">{(fr?["Évaluation","Résultats","Jury"]:["Assessment","Results","Exam board"]).map((s,i)=><div key={s} className="rounded-lg bg-[#e7efff] p-2 text-center text-xs font-semibold text-[#10233f]"><span className="mb-1 block font-mono text-[10px] text-[#0453cb]">0{i+1}</span>{s}</div>)}</div>
    </div>
   </div>
  </div>
 </section>
}
