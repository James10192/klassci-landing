"use client";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import Pause from "lucide-react/dist/esm/icons/pause";
import Play from "lucide-react/dist/esm/icons/play";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import { StoryProofGallery } from "./story-proof-gallery";
import type { StoryKey } from "@/lib/marketing/home-story";

const roles=["finance","scolarite","enseignement","gouvernance"] as const;
const copy={
 fr:{finance:{role:"Comptabilité",question:"A-t-elle payé ?",detail:"Un paiement retrouvé, un montant vérifiable."},scolarite:{role:"Scolarité",question:"Quelle décision a prise le jury ?",detail:"Les résultats et la décision du jury documentés."},enseignement:{role:"Pédagogie",question:"Combien d’heures reste-t-il ?",detail:"Le volume prévu est comparé au réalisé."},gouvernance:{role:"Direction",question:"Qui a changé cette moyenne ?",detail:"L’historique permet de retracer la modification."}},
 en:{finance:{role:"Accounting",question:"Has she paid?",detail:"A traceable payment and a verifiable amount."},scolarite:{role:"Academic office",question:"What did the jury decide?",detail:"Documented results and jury decisions."},enseignement:{role:"Teaching",question:"How many hours remain?",detail:"Planned and completed teaching hours compared."},gouvernance:{role:"Leadership",question:"Who changed this grade?",detail:"The activity history traces the change."}}
};

/** Fictional case study only. Each role reveals a different answer and the actual
 * screenshot modal. Pausing on interaction prevents a dialog being unmounted. */
export function HeroExplorer({locale}:{locale:"fr"|"en"}){
 const fr=locale==="fr",reduced=useReducedMotion();
 const [index,setIndex]=useState(0),[playing,setPlaying]=useState(true),[hovered,setHovered]=useState(false),[focused,setFocused]=useState(false);
 const role=roles[index],item=copy[locale][role],running=playing&&!hovered&&!focused&&!reduced;
 useEffect(()=>{
   if(!running)return;
   const timer=window.setInterval(()=>setIndex(i=>(i+1)%roles.length),6500);
   return ()=>window.clearInterval(timer);
 },[running]);
 const select=(i:number)=>{setIndex(i);setPlaying(false)};
 return <div data-testid="hero-editorial-feature" className="hero-dossier editorial-feature relative isolate min-w-0 px-3 pb-4 pt-10 text-[#101c35] sm:px-5 sm:pb-5 sm:pt-12"
  onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}}>
  <div className="flex flex-wrap items-center justify-between gap-3">
   <div className="flex min-w-0 items-center gap-3">
    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#0453cb] text-sm font-semibold text-white">AK</div>
    <div className="min-w-0"><span className="block font-semibold leading-tight text-[#101c35]">Aïcha K.</span><span className="text-[11px] font-medium text-[#526987]">{fr?"Établissement de démonstration":"Demonstration institution"}</span></div>
   </div>
   <span className="rounded-full border border-[#d1e1f5] bg-[#eef5ff] px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#0453cb]">{fr?"Dossier fictif":"Fictional record"}</span>
  </div>
  <div role="group" aria-label={fr?"Choisir un service":"Choose a department"} className="mt-3 grid grid-cols-2 gap-1 rounded-lg border border-[#b7cdeb] bg-[#d9e7fc] p-1 sm:grid-cols-4">
   {roles.map((key,i)=><button key={key} type="button" data-testid={`hero-role-${key}`} aria-pressed={role===key} onClick={()=>select(i)} className={"relative flex min-h-11 items-center justify-center rounded-lg px-1.5 py-2 text-center text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent "+(role===key?"bg-white text-[#0340a0] shadow-sm":"text-[#526987] hover:bg-white/60")}>{copy[locale][key].role}</button>)}
  </div>
  <div className="mt-3" onPointerDownCapture={()=>setPlaying(false)}>
    <div className="mb-2 min-h-[3.1rem]" aria-live={playing?"off":"polite"}>
      <span className="block text-lg font-semibold leading-snug text-[#101c35] sm:text-xl">{item.question}</span>
      <span className="mt-1 block text-sm text-[#526987]">{item.detail}</span>
    </div>
    <StoryProofGallery key={role} story={role} locale={locale} mode="hero"/>
  </div>
  <div className="mt-2 flex flex-wrap items-center justify-between gap-1 border-t border-[#bdceea] pt-2">
    <a href={`#probleme-${role}`} className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-[#0453cb] underline-offset-4 hover:underline">{fr?"Découvrir ce parcours":"Explore this workflow"}<ArrowRight className="h-4 w-4" aria-hidden/></a>
    <button type="button" data-testid="hero-explorer-play" aria-label={playing?(fr?"Mettre en pause le défilement":"Pause rotation"):(fr?"Reprendre le défilement":"Resume rotation")} onClick={()=>setPlaying(p=>!p)} className="grid h-11 w-11 place-items-center rounded-full border border-[#c2d4eb] text-[#0340a0] hover:bg-[#e6efff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent motion-reduce:hidden">{playing?<Pause className="h-4 w-4" aria-hidden/>:<Play className="h-4 w-4" aria-hidden/>}</button>
  </div>
 </div>;
}
