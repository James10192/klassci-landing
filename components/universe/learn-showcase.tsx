"use client";

import {useId,useState} from "react";
import NextLink from "next/link";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right";
import Video from "lucide-react/dist/esm/icons/video";
import BookOpen from "lucide-react/dist/esm/icons/book-open";
import ChartNoAxesColumn from "lucide-react/dist/esm/icons/chart-no-axes-column";
import Check from "lucide-react/dist/esm/icons/check";
import FileText from "lucide-react/dist/esm/icons/file-text";
import {WewrLogo,WewrMark} from "@/components/lms/wewr-brand";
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
  <g stroke="#F9F1E1" opacity=".7" strokeWidth="1.5" fill="none"><path d="M12 145H247M54 9V174"/><path d="m242 141 5 4-5 4M50 14l4-5 4 5"/></g>
  <path d="M22 170 223 24" fill="none" stroke="#FFC665" strokeWidth="4" strokeLinecap="round"/>
  <path d="M143 83v62M54 83h89" stroke="#FBF5E9" strokeWidth="1.5" strokeDasharray="4 5" opacity=".7"/>
  <circle cx="143" cy="83" r="7" fill="#FFC665" stroke="#271B36" strokeWidth="2"/>
  <circle cx="223" cy="24" r="5" fill="#FBF5E9"/>
 </svg>;
}

function PreviewPage({mode,locale}:{mode:Mode;locale:Locale}){
 const t=copy[locale],fr=locale==="fr";
 if(mode==="live") return <article className="relative isolate grid min-h-[17rem] content-center items-center gap-3 overflow-hidden rounded-tl-[2.4rem] rounded-tr-lg rounded-bl-lg rounded-br-[2.4rem] bg-[#271B36] px-5 py-5 text-white shadow-[0_18px_45px_#271b3630] sm:grid-cols-[minmax(0,1fr)_minmax(0,.95fr)] sm:p-7">
  <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 -z-10 size-64 rounded-full border border-[#FFC665]/[.35]"/>
  <div className="min-w-0">
   <div className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-[#FFC665]"><span className="rounded-full border border-[#FFC665]/60 px-2 py-1">{t.chapter}</span><Video className="size-4 shrink-0" aria-hidden="true"/></div>
   <p className="text-xs font-medium text-[#F3EADB]">{fr?"Leçon":"Lesson"}</p>
   <h3 className="mt-1 font-sans text-[clamp(1.5rem,2.8vw,2.45rem)] font-semibold leading-[1.04] tracking-tight" style={{color:"#FBF5E9"}}>{t.lesson}</h3>
   <p className="mt-5 font-mono text-sm text-[#FFC665]">f(x) = 2x + 1</p>
  </div>
  <LessonGraph/>
  <p className="col-span-full flex items-center gap-2 border-t border-white/20 pt-3 text-xs leading-snug text-[#FBF5E9]"><span className="size-2 shrink-0 rounded-full bg-[#FFC665]"/>{t.hint}</p>
 </article>;
 if(mode==="resources") return <article className="relative isolate min-h-[17rem] rounded-tl-[2.4rem] rounded-tr-lg rounded-bl-lg rounded-br-[2.4rem] border border-[#D9CBB9] bg-[#FFFCF5] px-5 py-5 shadow-[0_18px_45px_#271b361a] sm:p-7">
  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#594B62]">{fr?"Leçon · Bibliothèque":"Lesson · Library"}</p>
  <h3 className="mt-2 text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold leading-tight tracking-tight" style={{color:"#271B36"}}>{t.support}</h3>
  <ol className="mt-4 space-y-1.5">{t.docs.map((doc,i)=><li key={doc} className="flex min-w-0 items-center gap-3 border-b border-[#D9CBB9] py-2.5 last:border-b-0">
   <span className={"grid size-10 shrink-0 place-items-center rounded-[10px] "+(i===1?"bg-[#271B36] text-[#FFC665]":"bg-[#F6E5C4] text-[#271B36]")}><FileText className="size-5" aria-hidden="true"/></span>
   <div className="min-w-0"><p className="text-sm font-semibold leading-tight text-[#271B36]">{doc}</p><p className="mt-1 text-[11px] text-[#594B62]">{i===1?(fr?"Exercice":"Exercise"):(fr?"PDF · exemple":"PDF · example")}</p></div>
   <span aria-hidden="true" className="ml-auto font-mono text-xs text-[#594B62]">0{i+1}</span>
  </li>)}</ol>
 </article>;
 return <article className="min-h-[17rem] rounded-tl-[2.4rem] rounded-tr-lg rounded-bl-lg rounded-br-[2.4rem] border border-[#D9CBB9] bg-[#FFFCF5] px-5 py-5 shadow-[0_18px_45px_#271b361a] sm:p-7">
  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#594B62]">{fr?"Leçon · Suivi":"Lesson · Follow-up"}</p>
  <h3 className="mt-2 text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold leading-tight tracking-tight" style={{color:"#271B36"}}>{t.progress}</h3>
  <ol className="relative mt-5 space-y-4 before:absolute before:bottom-5 before:left-[17px] before:top-5 before:w-px before:bg-[#D9CBB9] before:content-['']">
   {t.tasks.map((task,i)=><li className="relative flex min-w-0 items-center gap-3" key={task}>
    <span className={"grid size-9 shrink-0 place-items-center rounded-full border "+(i<2?"border-[#271B36] bg-[#271B36] text-[#FFC665]":"border-[#D9CBB9] bg-[#FBF5E9] text-[#594B62]")} aria-hidden="true">{i<2?<Check className="size-4"/>:<span className="font-mono text-xs">03</span>}</span>
    <div className="min-w-0"><p className="text-sm font-semibold leading-snug text-[#271B36]">{task}</p><p className="mt-1 text-xs text-[#594B62]">{i<2?t.done:t.todo}</p></div>
   </li>)}
  </ol>
 </article>;
}

export function LearnShowcase({locale}:{locale:Locale}){
 const fr=locale==="fr",t=copy[locale];
 const [mode,setMode]=useState<Mode>("live");
 const modeIndex=modes.indexOf(mode);
 return <section id="learn" aria-labelledby="wewr-home-title" data-testid="home-learn" style={{"--text":"#271B36","--text-secondary":"#594B62"} as React.CSSProperties} className="relative isolate overflow-hidden border-y border-[#E1D5C3] bg-[#FBF5E9] py-12 text-[#271B36] sm:py-16 lg:py-20">
  <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-12">
   <div className="mb-9 flex flex-wrap items-center justify-between gap-3 border-b border-[#D8CCBE] pb-4 sm:mb-12">
    <WewrLogo className="h-11 w-[9.5rem] max-w-full text-[#271B36] sm:h-12 sm:w-[10.5rem]"/>
    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-[#594B62]"><span className="size-2 rounded-full bg-[#271B36]"/>KLASSCI Learn</p>
   </div>
   <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,.78fr)_minmax(0,1.22fr)] lg:items-center lg:gap-[7%]">
    <Reveal className="min-w-0">
     <p className="mb-5 flex w-fit items-center gap-3 border-b border-[#B89C6E] pb-2 font-mono text-xs font-bold uppercase tracking-wider text-[#594B62]"><span className="size-1.5 rounded-full bg-[#9B6920]"/>{fr?"Cours en ligne":"Online learning"}</p>
     <h2 id="wewr-home-title" data-gsap-title className="font-sans text-[clamp(2.15rem,3.9vw,3.25rem)] font-semibold leading-[1.05] tracking-[-.045em]" style={{fontFamily:"var(--font-plex-sans),system-ui,sans-serif",color:"#271B36"}}>{fr?<><span className="block">La classe continue.</span><span className="block">Même à distance.</span></>:<><span className="block">The class continues.</span><span className="block">Even at a distance.</span></>}</h2>
     <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-[#594B62] sm:text-lg">{fr?"Un espace de cours en ligne pour que les établissements puissent organiser les séances, partager leurs supports et accompagner le parcours des étudiants.":"An online classroom for institutions to organise sessions, share learning materials and support each student's learning journey."}</p>
     <NextLink href={`/${locale}/lms`} className="mt-7 inline-flex min-h-12 items-center gap-5 rounded-full bg-[#271B36] py-2 pl-5 pr-2 text-sm font-semibold text-white transition-colors hover:bg-[#49395A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#271B36]">{fr?"Découvrir Wewr":"Explore Wewr"}<span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#FFC665] text-[#271B36]"><ArrowUpRight className="size-4" aria-hidden="true"/></span></NextLink>
    </Reveal>
    <div data-gsap-stage className="relative isolate min-w-0 pt-5">
     <div aria-hidden="true" className="pointer-events-none absolute -right-[4%] -top-[3%] -z-10 h-[65%] w-[64%] rounded-[50%_50%_12%_50%] border border-[#D4B174] bg-[#FFC665]/[.45]" data-gsap-scrub="image"/>
     <div aria-hidden="true" className="pointer-events-none absolute bottom-[24%] left-[-3%] -z-10 h-[55%] w-[65%] rotate-[-4deg] rounded-[25%_50%_50%_8%] border border-[#BFA682] bg-[#F0DFBF]"/>
     <div data-gsap-scrub="scale" data-testid="learn-scroll-scene" className="relative min-w-0">
      <div data-testid="home-learning-vision" data-gsap-no-scroll className="min-w-0">
       <div className="mb-3 flex min-w-0 items-end justify-between gap-3 px-1">
        <div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-wider text-[#594B62]">{t.class}</p><p className="mt-1 font-sans text-lg font-bold leading-tight text-[#271B36] sm:text-xl">{t.course}</p></div>
        <span className="shrink-0 rounded-full border border-[#C7AE82] bg-[#FBF5E9] px-2.5 py-1.5 text-[10px] font-semibold text-[#594B62]">{t.example}</span>
       </div>
       <div className="relative isolate min-h-0">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-[5%] inset-y-[4%] -z-10 translate-x-1.5 translate-y-2 rotate-[3deg] rounded-[1.6rem] border border-[#D5B989] bg-[#F1D9AD]"/>
        <div data-testid="learn-mode-content" aria-live="polite" aria-atomic="true" className="min-w-0">
         <PreviewPage mode={mode} locale={locale}/>
        </div>
       </div>
       <div className="mt-4 grid min-w-0 grid-cols-3 gap-1.5 sm:gap-2" role="group" aria-label={fr?"Explorer l’aperçu de cours":"Explore the classroom preview"}>
        {modes.map((key,i)=>{
         const Icon=icons[key],selected=mode===key;
         return <button type="button" key={key} data-testid={`learn-view-${key}`} aria-pressed={selected} onClick={()=>setMode(key)} className={"group relative flex min-h-[4.5rem] min-w-0 flex-col items-start justify-center gap-1.5 rounded-xl border p-2 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#271B36] motion-reduce:transition-none sm:p-3 "+(selected?"border-[#271B36] bg-[#271B36] text-[#FBF5E9]":"border-[#D8CCBE] bg-[#FBF5E9] text-[#271B36] hover:border-[#271B36]")}>
          <span className="flex w-full items-center justify-between gap-1"><Icon className={"size-4 shrink-0 "+(selected?"text-[#FFC665]":"text-[#594B62]")} aria-hidden="true"/><span aria-hidden="true" className={"font-mono text-[10px] font-semibold "+(selected?"text-[#FFC665]":"text-[#594B62]")}>0{i+1}</span></span>
          <span className="text-[11px] font-semibold leading-tight [overflow-wrap:anywhere] sm:text-xs">{t[key]}</span>
         </button>;
        })}
       </div>
       <div className="mt-3 flex flex-wrap items-start justify-between gap-3 border-t border-[#D8CCBE] pt-3">
        <p className="max-w-[41ch] text-[11px] leading-relaxed text-[#594B62]">{t.disclaimer}</p>
        <div aria-hidden="true" className="flex shrink-0 items-center gap-1.5 pt-1">{modes.map((key,i)=><span key={key} className={"h-1.5 rounded-full transition-[width] motion-reduce:transition-none "+(modeIndex===i?"w-7 bg-[#271B36]":"w-2 bg-[#C3AE92]")}/>)}</div>
       </div>
      </div>
     </div>
    </div>
   </div>
   <div aria-hidden="true" className="mt-8 flex items-center gap-3 border-t border-[#D8CCBE] pt-4 text-[#594B62] sm:mt-12"><span className="h-px flex-1 bg-[#D8CCBE]"/><WewrMark className="size-8 shrink-0 text-[#A88A60]"/><span className="h-px flex-1 bg-[#D8CCBE]"/></div>
  </div>
 </section>;
}
