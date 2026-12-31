"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { EdukweMark } from "./edukwe-brand";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import BookOpen from "lucide-react/dist/esm/icons/book-open";
import CheckCircle from "lucide-react/dist/esm/icons/check-circle";
import FileText from "lucide-react/dist/esm/icons/file-text";
import Monitor from "lucide-react/dist/esm/icons/monitor";
import Video from "lucide-react/dist/esm/icons/video";
import ChartNoAxesColumn from "lucide-react/dist/esm/icons/chart-no-axes-column";

type Locale="fr"|"en";
const modes=["live","resources","activity"] as const;
type Mode=typeof modes[number];
const icons={live:Video,resources:BookOpen,activity:ChartNoAxesColumn};
const copy={
 fr:{badge:"Aperçu interactif",course:"Algorithmique",class:"Licence 1 · Cours du semestre",live:"Classe en direct",resources:"Supports de cours",activity:"Activité & progression",slide:"Comprendre les fonctions",section:"Chapitre 02",share:"Support de cours",liveHint:"Une séance au programme de la classe",support:"Ressources de la séance",docs:["Introduction aux fonctions","Exercices d’application","Fiche de synthèse"],status:"Suivi d’un parcours d’exemple",tasks:["Lire le support","Participer à la séance","Faire l’exercice"],done:"Terminé",todo:"À faire",disclaimer:"Données d’exemple. Aucun cours réel ni inscription dans cette simulation."},
 en:{badge:"Interactive preview",course:"Algorithms",class:"Year 1 · Semester class",live:"Live class",resources:"Course materials",activity:"Activity & progress",slide:"Understanding functions",section:"Chapter 02",share:"Shared lesson material",liveHint:"A session on the class schedule",support:"Session resources",docs:["Introduction to functions","Practice exercises","Summary sheet"],status:"An example learning pathway",tasks:["Read the material","Attend the session","Complete the exercise"],done:"Done",todo:"To do",disclaimer:"Example data. No live course or enrolment in this simulation."}
} as const;

/** A labelled interactive preview; not a real LMS account or video. */
export function LearnClassroomPreview({locale}:{locale:Locale}){
 const t=copy[locale],fr=locale==="fr";
 const [mode,setMode]=useState<Mode>("live");
 const panel=useRef<HTMLDivElement>(null);
 const interacted=useRef(false);
 useEffect(()=>{
  if(!interacted.current||!panel.current||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const el=panel.current;
  const ctx=gsap.context(()=>gsap.fromTo(el,{x:12},{x:0,duration:.4,ease:"power3.out",clearProps:"transform"}),el);
  return ()=>ctx.revert();
 },[mode]);
 return <div data-testid="home-learning-vision" data-gsap-no-scroll style={{"--text":"#171A30","--text-secondary":"#49536B"} as React.CSSProperties} className="learn-preview relative min-w-0 overflow-hidden rounded-[1.25rem] border border-[#CBD5ED] bg-[#F8FAFF] text-[#171A30] shadow-[0_20px_60px_#171A3045]">
   <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#CBD5ED] bg-white px-3 py-3 sm:px-5">
     <div className="flex min-w-0 items-center gap-2"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#DAE4FF] text-[#171A30]"><EdukweMark className="size-6"/></span><div><span className="block text-xs font-bold leading-tight">edukwe</span><span className="text-[10px] text-[#49536B]">{t.class}</span></div></div>
     <span className="text-[10px] font-semibold uppercase tracking-wide text-[#303E63]">{t.badge}</span>
   </div>
   <div className="grid min-w-0 xl:grid-cols-[minmax(0,.84fr)_minmax(0,1.16fr)]">
    <div className="min-w-0 border-b border-[#CBD5ED] bg-[#EEF2FB] p-3 sm:p-4 xl:border-b-0 xl:border-r">
     <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#49536B]">{fr?"Espace de cours":"Course space"}</p>
     <h3 className="mt-2 text-lg font-bold leading-tight text-[#171A30] sm:text-xl">{t.course}</h3>
     <div className="mt-3 grid gap-1.5 sm:grid-cols-3 xl:grid-cols-1" role="group" aria-label={fr?"Explorer l’aperçu de cours":"Explore the classroom preview"}>
      {modes.map(key=>{const Icon=icons[key];return <button key={key} type="button" data-testid={`learn-view-${key}`} aria-pressed={mode===key} onClick={()=>{interacted.current=true;setMode(key)}} className={"flex min-h-11 min-w-0 items-center gap-2 rounded-lg px-2 py-2.5 text-left text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171A30] "+(mode===key?"bg-[#171A30] text-white":"border border-[#CBD5ED] bg-white text-[#171A30] hover:bg-[#DAE4FF]")}><Icon className="size-4 shrink-0" aria-hidden/><span className="min-w-0">{t[key]}</span><ArrowRight className="ml-auto hidden size-3 shrink-0 xl:block" aria-hidden/></button>})}
     </div>
     <p className="mt-4 hidden text-[11px] leading-relaxed text-[#49536B] xl:block">{t.disclaimer}</p>
    </div>
    <div className="min-w-0 p-3 sm:p-5" ref={panel} data-testid="learn-mode-content" aria-live="polite">
     {mode==="live"?<><div className="mb-3 flex items-center justify-between gap-2"><span className="inline-flex items-center gap-2 text-xs font-semibold text-[#303E63]"><Monitor className="size-4 shrink-0" aria-hidden/>{t.share}</span><span className="rounded-full bg-[#DAE4FF] px-2 py-1 text-[10px] font-semibold text-[#303E63]">{t.section}</span></div>
     <div className="learn-whiteboard relative isolate grid min-h-[10.5rem] items-center gap-2 overflow-hidden rounded-xl bg-[#171A30] p-4 text-white 2xl:grid-cols-[minmax(0,1fr)_minmax(0,.95fr)] sm:p-5">
       <div><span className="block text-[10px] font-bold uppercase tracking-widest text-[#FFC18B]">{fr?"Leçon":"Lesson"}</span><strong className="mt-2 block text-[clamp(1.25rem,2.5vw,2rem)] leading-tight text-white">{t.slide}</strong><span className="mt-3 block font-mono text-sm text-[#F8FAFF]">f(x) = 2x + 1</span></div>
       <svg viewBox="0 0 140 112" aria-hidden="true" className="mx-auto h-24 w-full max-w-[9.5rem] text-[#F8FAFF] sm:h-32"><defs><pattern id="learn-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#ffffff1f"/></pattern></defs><rect width="140" height="112" rx="7" fill="url(#learn-grid)"/><path d="M10 92H132M38 6V105" stroke="#F8FAFF" strokeWidth="1.4" fill="none"/><path d="M20 106L120 14" stroke="#FFC18B" strokeWidth="3" strokeLinecap="round"/><circle cx="78" cy="53" r="4" fill="#fff"/><path d="M78 53V92M38 53H78" stroke="#F8FAFF" strokeDasharray="3 4" opacity=".8"/></svg>
     </div>
     <div className="mt-3 flex items-center gap-2 border-t border-[#CBD5ED] pt-3 text-xs text-[#49536B]"><Video className="size-4 shrink-0 text-[#171A30]" aria-hidden/><span>{t.liveHint}</span></div></>:
     mode==="resources"?<><span className="font-semibold text-[#171A30]">{t.support}</span><div className="mt-4 grid gap-2">{t.docs.map((d,i)=><div key={d} className="flex items-center gap-3 rounded-lg border border-[#CBD5ED] bg-white p-3"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#DAE4FF] text-[#171A30]"><FileText className="size-4" aria-hidden/></span><div className="min-w-0"><strong className="block text-sm">{d}</strong><span className="text-xs text-[#49536B]">{i===1?(fr?"Exercice":"Exercise"):"PDF · "+(fr?"exemple":"example")}</span></div></div>)}</div></>:
     <><span className="font-semibold text-[#171A30]">{t.status}</span><div className="mt-4 grid grid-cols-3 gap-1.5" aria-hidden>{[0,1,2].map(i=><span key={i} className={"h-2 rounded-full "+(i<2?"bg-[#171A30]":"bg-[#DAE4FF]")}/>)}</div><ol className="mt-4 space-y-2">{t.tasks.map((d,i)=><li key={d} className="flex min-h-11 items-center justify-between gap-2 rounded-lg border border-[#CBD5ED] bg-white px-3 py-2 text-xs"><span className="flex items-center gap-2 font-semibold"><CheckCircle className={"size-4 shrink-0 "+(i<2?"text-[#171A30]":"text-[#7583A0]")} aria-hidden/>{d}</span><span className="text-[#49536B]">{i<2?t.done:t.todo}</span></li>)}</ol></>}
     <p className="mt-4 text-[11px] text-[#49536B] xl:hidden">{t.disclaimer}</p>
    </div>
   </div>
 </div>
}
