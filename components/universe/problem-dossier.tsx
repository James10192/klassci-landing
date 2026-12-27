"use client";

import {useId,useRef} from "react";
import {gsap} from "gsap";
import {useGSAP} from "@gsap/react";
import X from "lucide-react/dist/esm/icons/x";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import Check from "lucide-react/dist/esm/icons/check";
import Image from "next/image";
import {homeStory,storyKeys,type StoryKey} from "@/lib/marketing/home-story";
import {storyProofs} from "@/lib/marketing/story-proofs";

gsap.registerPlugin(useGSAP);

export function ProblemDossier({story,locale,open,onClose,opener}:{story:StoryKey;locale:"fr"|"en";open:boolean;onClose:()=>void;opener:React.RefObject<HTMLButtonElement|null>}){
 const dialogRef=useRef<HTMLDialogElement>(null),paper=useRef<HTMLDivElement>(null);
 const titleId=useId(),fr=locale==="fr",s=homeStory[locale],scene=s.scenes[story],proof=storyProofs[story][story==="finance"?1:0];
 useGSAP(()=>{
  if(!open||!dialogRef.current||!paper.current)return;
  const dialog=dialogRef.current,previous=document.body.style.overflow;
  if(!dialog.open)dialog.showModal();
  document.body.style.overflow="hidden";
  if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
   const tl=gsap.timeline({defaults:{ease:"power3.out"}});
   tl.fromTo(paper.current,{scale:.79,y:120,rotateX:12,opacity:0},{scale:1,y:0,rotateX:0,opacity:1,duration:.52,transformOrigin:"50% 100%"},"open");
   tl.fromTo("[data-dossier-reveal]",{y:22,opacity:0},{y:0,opacity:1,duration:.36,stagger:.07},"open+=.22");
  }
  return ()=>{if(dialog.open)dialog.close();document.body.style.overflow=previous;opener.current?.focus({preventScroll:true});};
 },{scope:dialogRef,dependencies:[open,story],revertOnUpdate:true});
 return <dialog ref={dialogRef} aria-labelledby={titleId} data-testid="problem-dossier-dialog" onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}}
 className="problem-dossier-dialog m-auto max-h-[90dvh] w-[min(94vw,66rem)] max-w-none overflow-visible border-0 bg-transparent p-0 text-[#101c35] backdrop:bg-[#081a3a]/75 backdrop:backdrop-blur-[3px]">
  <div ref={paper} className="max-h-[90dvh] overflow-y-auto overscroll-contain rounded-2xl border border-[#c7d8ef] bg-[#f6f9ff] shadow-[0_22px_90px_#05183280]">
   <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#c7d8ef] bg-[#0453cb] px-4 py-3 text-white sm:px-7">
     <span className="font-mono text-xs font-semibold uppercase tracking-wider">{fr?"Dossier":"Case"} 0{storyKeys.indexOf(story)+1} · {scene.role}</span>
     <button type="button" data-testid="problem-dossier-close" onClick={onClose} autoFocus aria-label={fr?"Fermer le dossier":"Close case"} className="grid size-11 shrink-0 place-items-center rounded-full border border-white/60 text-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><X className="size-5" aria-hidden/></button>
   </header>
   <div className="grid min-w-0 gap-6 p-4 sm:p-7 lg:grid-cols-[minmax(0,.92fr)_minmax(0,1.08fr)] lg:items-start">
     <div className="min-w-0"><h2 id={titleId} data-dossier-reveal className="leading-display text-[clamp(1.75rem,3.4vw,2.95rem)] font-semibold tracking-tight text-[#101c35]" style={{fontFamily:"var(--font-plex-sans), system-ui, sans-serif"}}>{scene.headline}</h2>
       <p data-dossier-reveal className="mt-4 text-sm leading-relaxed text-[#465a77]">{scene.pain}</p>
       <div data-dossier-reveal className="mt-5 border-l-4 border-[#f58220] pl-4"><span className="block text-xs font-semibold uppercase tracking-wide text-[#0340a0]">{s.after}</span><p className="mt-2 text-sm leading-relaxed text-[#101c35]">{scene.response}</p></div>
       <ul data-dossier-reveal className="mt-5 space-y-2">{scene.moves.map(item=><li key={item} className="flex items-start gap-2 text-sm font-semibold"><Check className="mt-0.5 size-4 shrink-0 text-[#0453cb]" aria-hidden/>{item}</li>)}</ul>
     </div>
     <figure data-dossier-reveal className="min-w-0 rounded-xl border border-[#c7d8ef] bg-white p-3 sm:p-4">
       <div className="overflow-hidden rounded-lg border border-[#d6e2f2] bg-[#edf2fa]">
        {open&&<Image src={`/img/proofs/${proof.id}.webp`} data-testid="dossier-proof" alt={proof[locale]} width={proof.width} height={proof.height} unoptimized className="max-h-[38vh] w-full object-contain"/>}
       </div>
       <figcaption className="mt-3 text-xs leading-relaxed text-[#465a77]"><strong className="block text-[#0340a0]">{fr?"Capture réelle · démonstration":"Actual product screenshot · demo"} — {proof[locale]}</strong>{fr?proof.frDetail:proof.enDetail}</figcaption>
       <a href={`#probleme-${story}`} data-testid="problem-dossier-detail" onClick={e=>{e.preventDefault();onClose();requestAnimationFrame(()=>{location.hash=`probleme-${story}`})}} className="mt-4 inline-flex min-h-12 w-full items-center justify-between gap-2 rounded-xl bg-[#0453cb] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0340a0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0453cb]">{fr?"Découvrir le parcours complet":"Explore the full workflow"}<ArrowRight className="size-4 shrink-0" aria-hidden/></a>
     </figure>
   </div>
  </div>
 </dialog>
}
