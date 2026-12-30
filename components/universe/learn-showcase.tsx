"use client";

import {useId,useState} from "react";
import NextLink from "next/link";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right";
import Video from "lucide-react/dist/esm/icons/video";
import BookOpen from "lucide-react/dist/esm/icons/book-open";
import ChartNoAxesColumn from "lucide-react/dist/esm/icons/chart-no-axes-column";
import Check from "lucide-react/dist/esm/icons/check";
import FileText from "lucide-react/dist/esm/icons/file-text";
import {EdukweLogo,EdukweMark} from "@/components/lms/edukwe-brand";
import {Reveal} from "./story-motion";

type Locale="fr"|"en";
const modes=["live","resources","activity"] as const;
type Mode=typeof modes[number];
const icons={live:Video,resources:BookOpen,activity:ChartNoAxesColumn};

const copy={
 fr:{
  live:"Classe en direct",resources:"Supports de cours",activity:"Activité & progression",
  course:"Algorithmique",chapter:"Chapitre 02",lesson:"Comprendre les fonctions",
  class:"Licence 1 · Cours du semestre",hint:"Une séance au programme de la classe",
  docs:["Introduction aux fonctions","Exercices d’application","Fiche de synthèse"],
  tasks:["Lire le support","Participer à la séance","Faire l’exercice"],
  support:"Les ressources de la séance",progress:"Le parcours de l’étudiant",
  done:"Terminé",todo:"À faire",example:"Aperçu interactif",
  disclaimer:"Données d’exemple. Aucun cours réel ni inscription dans cette simulation.",
 },
 en:{
  live:"Live class",resources:"Course materials",activity:"Activity & progress",
  course:"Algorithms",chapter:"Chapter 02",lesson:"Understanding functions",
  class:"Year 1 · Semester class",hint:"A session on the class schedule",
  docs:["Introduction to functions","Practice exercises","Summary sheet"],
  tasks:["Read the material","Attend the session","Complete the exercise"],
  support:"Session resources",progress:"The student’s learning pathway",
  done:"Done",todo:"To do",example:"Interactive preview",
  disclaimer:"Example data. No live course or enrolment in this simulation.",
 }
} as const;

function LessonGraph(){
 const patternId=useId();
 return <svg aria-hidden="true" viewBox="0 0 260 188" className="mx-auto w-full max-w-[15rem] overflow-visible">
  <defs><pattern id={patternId} width="23" height="23" patternUnits="userSpaceOnUse"><path d="M23 0H0V23" fill="none" stroke="#fff" strokeOpacity=".11"/></pattern></defs>
  <rect x="12" y="9" width="235" height="165" rx="7" fill={`url(#${patternId})`}/>
  <g stroke="#DAE4FF" opacity=".7" strokeWidth="1.5" fill="none"><path d="M12 145H247M54 9V174"/><path d="m242 141 5 4-5 4M50 14l4-5 4 5"/></g>
  <path d="M22 170 223 24" fill="none" stroke="#FFC18B" strokeWidth="4" strokeLinecap="round"/>
  <path d="M143 83v62M54 83h89" stroke="#F8FAFF" strokeWidth="1.5" strokeDasharray="4 5" opacity=".7"/>
  <circle cx="143" cy="83" r="7" fill="#FFC18B" stroke="#171A30" strokeWidth="2"/>
  <circle cx="223" cy="24" r="5" fill="#F8FAFF"/>
 </svg>;
}

function PreviewPage({mode,locale}:{mode:Mode;locale:Locale}){
 const t=copy[locale],fr=locale==="fr";
 if(mode==="live") return <article className="relative isolate grid min-h-[17rem] content-center items-center gap-3 overflow-hidden rounded-tl-[2.4rem] rounded-tr-lg rounded-bl-lg rounded-br-[2.4rem] bg-[#171A30] px-5 py-5 text-white shadow-[0_18px_45px_#171a3030] sm:grid-cols-[minmax(0,1fr)_minmax(0,.95fr)] sm:p-7">
  <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 -z-10 size-64 rounded-full border border-[#FFC18B]/[.35]"/>
  <div className="min-w-0">
   <div className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-[#FFC18B]"><span className="rounded-full border border-[#FFC18B]/60 px-2 py-1">{t.chapter}</span><Video className="size-4 shrink-0" aria-hidden="true"/></div>
   <p className="text-xs font-medium text-[#EEF2FB]">{fr?"Leçon":"Lesson"}</p>
   <h3 className="leading-display mt-1 font-sans text-[clamp(1.5rem,2.8vw,2.45rem)] font-semibold tracking-tight" style={{color:"#F8FAFF"}}>{t.lesson}</h3>
   <p className="mt-5 font-mono text-sm text-[#FFC18B]">f(x) = 2x + 1</p>
  </div>
  <LessonGraph/>
  <p className="col-span-full flex items-center gap-2 border-t border-white/20 pt-3 text-xs leading-snug text-[#F8FAFF]"><span className="size-2 shrink-0 rounded-full bg-[#FFC18B]"/>{t.hint}</p>
 </article>;
 if(mode==="resources") return <article className="relative isolate min-h-[17rem] rounded-tl-[2.4rem] rounded-tr-lg rounded-bl-lg rounded-br-[2.4rem] border border-[#CBD5ED] bg-[#FFFFFF] px-5 py-5 shadow-[0_18px_45px_#171a301a] sm:p-7">
  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#49536B]">{fr?"Leçon · Bibliothèque":"Lesson · Library"}</p>
  <h3 className="leading-display mt-2 text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold tracking-tight" style={{color:"#171A30"}}>{t.support}</h3>
  <ol className="mt-4 space-y-1.5">{t.docs.map((doc,i)=><li key={doc} className="flex min-w-0 items-center gap-3 border-b border-[#CBD5ED] py-2.5 last:border-b-0">
   <span className={"grid size-10 shrink-0 place-items-center rounded-[10px] "+(i===1?"bg-[#171A30] text-[#FFC18B]":"bg-[#DAE4FF] text-[#171A30]")}><FileText className="size-5" aria-hidden="true"/></span>
   <div className="min-w-0"><p className="text-sm font-semibold leading-tight text-[#171A30]">{doc}</p><p className="mt-1 text-[11px] text-[#49536B]">{i===1?(fr?"Exercice":"Exercise"):(fr?"PDF · exemple":"PDF · example")}</p></div>
   <span aria-hidden="true" className="ml-auto font-mono text-xs text-[#49536B]">0{i+1}</span>
  </li>)}</ol>
 </article>;
 return <article className="min-h-[17rem] rounded-tl-[2.4rem] rounded-tr-lg rounded-bl-lg rounded-br-[2.4rem] border border-[#CBD5ED] bg-[#FFFFFF] px-5 py-5 shadow-[0_18px_45px_#171a301a] sm:p-7">
  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#49536B]">{fr?"Leçon · Suivi":"Lesson · Follow-up"}</p>
  <h3 className="leading-display mt-2 text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold tracking-tight" style={{color:"#171A30"}}>{t.progress}</h3>
  <ol className="relative mt-5 space-y-4 before:absolute before:bottom-5 before:left-[17px] before:top-5 before:w-px before:bg-[#CBD5ED] before:content-['']">
   {t.tasks.map((task,i)=><li className="relative flex min-w-0 items-center gap-3" key={task}>
    <span className={"grid size-9 shrink-0 place-items-center rounded-full border "+(i<2?"border-[#171A30] bg-[#171A30] text-[#FFC18B]":"border-[#CBD5ED] bg-[#F8FAFF] text-[#49536B]")} aria-hidden="true">{i<2?<Check className="size-4"/>:<span className="font-mono text-xs">03</span>}</span>
    <div className="min-w-0"><p className="text-sm font-semibold leading-snug text-[#171A30]">{task}</p><p className="mt-1 text-xs text-[#49536B]">{i<2?t.done:t.todo}</p></div>
   </li>)}
  </ol>
 </article>;
}

export function LearnShowcase({locale}:{locale:Locale}){
 const fr=locale==="fr",t=copy[locale];
 const [mode,setMode]=useState<Mode>("live");
 const modeIndex=modes.indexOf(mode);
 return <section id="learn" aria-labelledby="edukwe-home-title" data-testid="home-learn" className="edukwe-showcase relative isolate overflow-hidden border-y border-border bg-bg py-12 text-text sm:py-16 lg:py-20">
  <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-12">
   <div className="mb-9 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 sm:mb-12">
    <EdukweLogo className="h-11 w-[9.5rem] max-w-full text-text sm:h-12 sm:w-[10.5rem]"/>
    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-text-secondary"><span className="size-2 rounded-full bg-accent"/>{fr?"Cours en ligne":"Online learning"}</p>
   </div>
   <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,.78fr)_minmax(0,1.22fr)] lg:items-center lg:gap-[7%]">
    <Reveal className="min-w-0">
     <p className="mb-5 flex w-fit items-center gap-3 border-b border-border pb-2 font-mono text-xs font-bold uppercase tracking-wider text-text-secondary"><span className="size-1.5 rounded-full bg-[#2039C9]"/>{fr?"Cours en ligne":"Online learning"}</p>
     <h2 id="edukwe-home-title" data-gsap-title className="leading-display font-sans text-[clamp(2.15rem,3.9vw,3.25rem)] font-semibold tracking-[-.045em]" style={{fontFamily:"var(--font-plex-sans),system-ui,sans-serif",color:"var(--text)"}}>{fr?<><span className="block">La classe continue.</span><span className="block">Même à distance.</span></>:<><span className="block">The class continues.</span><span className="block">Even at a distance.</span></>}</h2>
     <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-text-secondary sm:text-lg">{fr?"Un espace de cours en ligne pour que les établissements puissent organiser les séances, partager leurs supports et accompagner le parcours des étudiants.":"An online classroom for institutions to organise sessions, share learning materials and support each student's learning journey."}</p>
     <NextLink href={`/${locale}/lms`} className="mt-7 inline-flex min-h-12 items-center gap-5 rounded-full bg-accent py-2 pl-5 pr-2 text-sm font-semibold text-white dark:text-[#171A30] transition-colors hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">{fr?"Découvrir EDUKWE":"Explore EDUKWE"}<span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#FFC18B] text-[#171A30]"><ArrowUpRight className="size-4" aria-hidden="true"/></span></NextLink>
    </Reveal>
    <div data-gsap-stage className="relative isolate min-w-0 pt-5">
     <div aria-hidden="true" className="pointer-events-none absolute -right-[4%] -top-[3%] -z-10 h-[65%] w-[64%] rounded-[50%_50%_12%_50%] border border-[#B8C7F1] bg-[#FFC18B]/[.45]" data-gsap-scrub="image"/>
     <div aria-hidden="true" className="pointer-events-none absolute bottom-[24%] left-[-3%] -z-10 h-[55%] w-[65%] rotate-[-4deg] rounded-[25%_50%_50%_8%] border border-[#CBD5ED] bg-[#DAE4FF]"/>
     <div data-gsap-scrub="scale" data-testid="learn-scroll-scene" className="relative min-w-0">
      <div data-testid="home-learning-vision" data-gsap-no-scroll className="edukwe-preview-light min-w-0">
       <div className="mb-3 flex min-w-0 items-end justify-between gap-3 px-1">
        <div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">{t.class}</p><p className="mt-1 font-sans text-lg font-bold leading-tight text-text sm:text-xl">{t.course}</p></div>
        <span className="shrink-0 rounded-full border border-[#B8C7F1] bg-[#F8FAFF] px-2.5 py-1.5 text-[10px] font-semibold text-[#49536B]">{t.example}</span>
       </div>
       <div className="relative isolate min-h-0">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-[5%] inset-y-[4%] -z-10 translate-x-1.5 translate-y-2 rotate-[3deg] rounded-[1.6rem] border border-[#B8C7F1] bg-[#DAE4FF]"/>
        <div data-testid="learn-mode-content" aria-live="polite" aria-atomic="true" className="min-w-0">
         <PreviewPage mode={mode} locale={locale}/>
        </div>
       </div>
       <div className="mt-4 grid min-w-0 grid-cols-3 gap-1.5 sm:gap-2" role="group" aria-label={fr?"Explorer l’aperçu de cours":"Explore the classroom preview"}>
        {modes.map((key,i)=>{
         const Icon=icons[key],selected=mode===key;
         return <button type="button" key={key} data-testid={`learn-view-${key}`} aria-pressed={selected} onClick={()=>setMode(key)} className={"group relative flex min-h-[4.5rem] min-w-0 flex-col items-start justify-center gap-1.5 rounded-xl border p-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171A30] sm:p-3 "+(selected?"border-[#171A30] bg-[#171A30] text-[#F8FAFF]":"border-[#CBD5ED] bg-[#F8FAFF] text-[#171A30] hover:border-[#171A30]")}>
          <span className="flex w-full items-center justify-between gap-1"><Icon className={"size-4 shrink-0 "+(selected?"text-[#FFC18B]":"text-[#49536B]")} aria-hidden="true"/><span aria-hidden="true" className={"font-mono text-[10px] font-semibold "+(selected?"text-[#FFC18B]":"text-[#49536B]")}>0{i+1}</span></span>
          <span className="text-[11px] font-semibold leading-tight [overflow-wrap:anywhere] sm:text-xs">{t[key]}</span>
         </button>;
        })}
       </div>
       <div className="mt-3 flex flex-wrap items-start justify-between gap-3 border-t border-[#CBD5ED] pt-3">
        <p className="max-w-[41ch] text-[11px] leading-relaxed text-text-secondary">{t.disclaimer}</p>
        <div aria-hidden="true" className="flex shrink-0 items-center gap-1.5 pt-1">{modes.map((key,i)=><span key={key} className={"h-1.5 rounded-full transition-[width] motion-reduce:transition-none "+(modeIndex===i?"w-7 bg-[#171A30]":"w-2 bg-[#B8C7F1]")}/>)}</div>
       </div>
      </div>
     </div>
    </div>
   </div>
   <div aria-hidden="true" className="mt-8 flex items-center gap-3 border-t border-border pt-4 text-text-secondary sm:mt-12"><span className="h-px flex-1 bg-[#CBD5ED]"/><EdukweMark className="size-8 shrink-0 text-[#2039C9]"/><span className="h-px flex-1 bg-[#CBD5ED]"/></div>
  </div>
 </section>;
}
