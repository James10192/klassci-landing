"use client";

import Image from "next/image";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {useGSAP} from "@gsap/react";
import { createRef, useMemo, useRef } from "react";
import FileSpreadsheet from "lucide-react/dist/esm/icons/file-spreadsheet";
import MessageSquare from "lucide-react/dist/esm/icons/message-square";
import FileText from "lucide-react/dist/esm/icons/file-text";
import Mail from "lucide-react/dist/esm/icons/mail";
import ClipboardList from "lucide-react/dist/esm/icons/clipboard-list";
import Files from "lucide-react/dist/esm/icons/files";
import Check from "lucide-react/dist/esm/icons/check";
import ArrowDown from "lucide-react/dist/esm/icons/arrow-down";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { Reveal } from "./story-motion";

gsap.registerPlugin(ScrollTrigger,useGSAP);
type Locale="fr"|"en";
const wide="mx-auto w-full max-w-[110rem] px-5 sm:px-8 lg:px-12";

/** Visual benchmark: GEERD's convergence scene; actual beam component from
 * Magic UI (MIT). Diagram shows consolidation of work, not external sync. */
export function ConnectedSchool({locale}:{locale:Locale}){
 const fr=locale==="fr";
 const stage=useRef<HTMLDivElement>(null),hub=useRef<HTMLDivElement>(null),hubExit=useRef<HTMLDivElement>(null),outcomePort=useRef<HTMLDivElement>(null);
 // GSAP official skills: scoped useGSAP + one top-level timeline, pin the
 // stage, never animate the pinned element itself. Mobile follows native scroll.
 useGSAP(()=>{
   const el=stage.current;
   if(!el)return;
   const mm=gsap.matchMedia(el);
   mm.add({"desktop":"(min-width:1024px) and (min-height:650px)","motion":"(prefers-reduced-motion:no-preference)","reduced":"(prefers-reduced-motion:reduce)"},ctx=>{
    if(!ctx.conditions?.motion)return;
    const desktop=Boolean(ctx.conditions?.desktop);
    const tl=gsap.timeline({defaults:{ease:"none"},scrollTrigger:{
      id:"klassci-convergence",trigger:el,start:desktop?"top 20%":"top 84%",
      end:desktop?()=>"+="+Math.max(480,Math.round(innerHeight*.70)):"bottom 32%",
      pin:desktop,scrub:.55,anticipatePin:desktop?1:0,invalidateOnRefresh:true,
      // Expose the real computed scroll interval (updated whenever GSAP
      // refreshes after resize/fonts), not a hard-coded document offset.
      onRefresh:self=>{el.dataset.flowScrollStart=String(self.start);el.dataset.flowScrollEnd=String(self.end);},
    }});
    tl.addLabel("sources",0)
      .fromTo("[data-flow-source-icon]",{scale:.85,opacity:.75},{scale:1,opacity:1,stagger:.07,duration:.38},"sources")
      .fromTo(".flow-convergence-beam",{opacity:.08},{opacity:1,stagger:.05,duration:.4},.30)
      .fromTo("[data-flow-hub-visual]",{scale:.94,opacity:.8},{scale:1,opacity:1,duration:.63,ease:"power2.out"},.46)
      .fromTo("[data-flow-check]",{scale:.7,opacity:.45},{scale:1,opacity:1,stagger:.12,duration:.42},.91)
      .fromTo("[data-flow-progress]",{scaleX:0},{scaleX:1,duration:1.85,transformOrigin:"left center"},0);
   });
   return ()=>{mm.revert();delete el.dataset.flowScrollStart;delete el.dataset.flowScrollEnd;};
 },{scope:stage});
 const sourceRefs=useMemo(()=>Array.from({length:6},()=>createRef<HTMLDivElement>()),[]);
 const fragments=[
  {Icon:FileSpreadsheet,name:fr?"Tableurs":"Spreadsheets"},
  {Icon:MessageSquare,name:fr?"WhatsApp":"WhatsApp"},
  {Icon:Mail,name:fr?"E-mails":"Email"},
  {Icon:FileText,name:fr?"PDF":"PDF"},
  {Icon:ClipboardList,name:fr?"Formulaires":"Forms"},
  {Icon:Files,name:fr?"Registres papier":"Paper registers"},
 ];
 const outcomes=fr?["Des paiements et des soldes lisibles","Des décisions et des résultats consultables","Des heures de cours suivies","Un historique des modifications","Les bons accès pour chaque équipe"]:["Clear payments and balances","Consultable decisions and results","Teaching hours tracked","A history of changes","Appropriate access for each team"];
 return <section data-testid="connected-school" id="organisation" className="connected-school relative isolate overflow-hidden bg-[#081b3d] py-14 text-white sm:py-20 lg:py-24">
  <div aria-hidden className="connection-grid absolute inset-0 -z-10"/>
  <div className={wide}>
   <Reveal><div className="grid items-end gap-5 lg:grid-cols-[1.2fr_.8fr]">
    <div><span className="font-mono text-xs font-semibold uppercase tracking-[.16em] text-[#ffc18a]">{fr?"Avant / avec KLASSCI":"Before / with KLASSCI"}</span>
    <h2 className="leading-display mt-4 font-sans text-[clamp(2.35rem,4.8vw,4.35rem)] font-semibold tracking-[-.035em] text-white" style={{color:"#fff",fontFamily:"var(--font-plex-sans), system-ui, sans-serif"}}>{fr?<>Des informations dispersées.<br className="hidden lg:block"/> <span className="text-[#ffc18a]">Une gestion centralisée.</span></>:<>Scattered information.<br className="hidden lg:block"/> <span className="text-[#ffc18a]">Centralised management.</span></>}</h2></div>
    <p className="max-w-lg text-base leading-relaxed text-[#dbe8ff] sm:text-lg">{fr?"Caisse, scolarité, enseignants et direction : chacun retrouve les informations dont il a besoin, selon ses autorisations.":"Accounting, academic staff, teachers and leadership: each finds the information they need, according to their permissions."}</p>
   </div></Reveal>
   <div ref={stage} data-testid="workflow-stage" className="flow-story-stage relative mt-10 md:mt-14">
    {/* Keep ports in stable layout coordinates, independent of animation. This
        prevents ResizeObserver measurements from baking in GSAP transforms. */}
    <div className="relative grid min-w-0 items-center gap-6 md:grid-cols-[minmax(0,.84fr)_minmax(0,1.1fr)_minmax(0,1.16fr)] md:gap-7 lg:gap-9">
     <div className="relative z-10 min-w-0">
      <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#b7cdec]">{fr?"Avant":"Before"}</p>
      <ul className="grid grid-cols-2 gap-2 md:grid-cols-1 md:gap-2">{fragments.map(({Icon,name},i)=><li key={name} data-flow-source className="relative flex min-h-[2.65rem] min-w-0 items-center gap-2 rounded-lg border border-[#6b96c5]/40 bg-[#102b50] py-1.5 pl-2 pr-2.5 shadow-[0_6px_14px_#05142b33] sm:min-h-12 sm:gap-3 sm:pl-3">
         <span data-flow-source-icon className="grid size-7 shrink-0 place-items-center rounded-md bg-[#203e65] text-[#a9ccfb] sm:size-8"><Icon className="size-4" aria-hidden/></span>
         <span className="min-w-0 text-xs font-medium leading-tight text-[#e4edfb] sm:text-sm">{name}</span>
         <div ref={sourceRefs[i]} data-flow-source-port className="pointer-events-none absolute -right-[3px] top-1/2 hidden size-[6px] -translate-y-1/2 rounded-full border border-[#e1efff] bg-[#76a6ec] md:block" aria-hidden/>
       </li>)}</ul>
     </div>
     <div className="relative z-10 flex min-w-0 flex-col items-center justify-center gap-3 py-2 md:h-full">
       <ArrowDown className="size-5 text-[#f58220] md:hidden" aria-hidden/>
       <div ref={hub} data-testid="workflow-logo" className="relative aspect-square w-28 sm:w-32 lg:w-40 xl:w-44">
         <div data-flow-hub-visual className="relative grid size-full place-items-center rounded-full border-2 border-[#d2e7ff] bg-white p-4 shadow-[0_0_0_8px_#80b2fb14,0_0_0_18px_#80b2fb0d,0_0_50px_#367cdb66]">
           <Image src="/img/logo-klassci-full.png" alt="KLASSCI" width={160} height={61} className="h-auto w-full"/>
         </div>
         <div ref={hubExit} data-flow-hub-port className="pointer-events-none absolute -right-[3px] top-1/2 hidden size-[6px] -translate-y-1/2 rounded-full border border-[#f9d3a9] bg-[#ffa761] md:block" aria-hidden />
       </div>
       <span className="pointer-events-none text-center font-mono text-[10px] font-semibold uppercase tracking-[.13em] text-[#b7cdec] md:absolute md:left-0 md:right-0 md:top-[calc(50%+4.8rem)] lg:top-[calc(50%+6rem)]">{fr?"Référentiel partagé":"Shared workspace"}</span>
       <ArrowDown className="size-5 text-[#f58220] md:hidden" aria-hidden/>
     </div>
     <div data-testid="workflow-outcomes" className="relative z-10 min-w-0 rounded-2xl border border-[#6b96c5]/40 bg-[#102748] p-4 shadow-[0_16px_36px_#05142b44] sm:p-5">
       <div ref={outcomePort} data-flow-outcome-port className="pointer-events-none absolute -left-[3px] top-1/2 hidden size-[6px] -translate-y-1/2 rounded-full border border-[#f9d3a9] bg-[#ffa761] md:block" aria-hidden/>
       <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#ffc18a]">{fr?"Avec KLASSCI":"With KLASSCI"}</p>
       <ul className="divide-y divide-[#7396bf]/25">{outcomes.map((line)=><li key={line} data-flow-outcome className="flex min-h-[2.8rem] min-w-0 items-center gap-2 py-2.5 text-[13px] font-semibold leading-snug text-[#ecf4ff] sm:gap-3 sm:text-sm lg:text-base"><span data-flow-check className="grid size-5 shrink-0 place-items-center rounded-full bg-[#f58220]/15 text-[#ffbc82]"><Check className="size-3.5" aria-hidden/></span><span className="min-w-0">{line}</span></li>)}</ul>
     </div>
    </div>
    {sourceRefs.map((sourceRef,i)=><AnimatedBeam key={i} containerRef={stage} fromRef={sourceRef} toRef={hub} curvature={(i-2.5)*-9} duration={3.6} delay={i*.38} repeatDelay={1.6} gradientStartColor="#70b3ff" gradientStopColor="#ffc18a" pathColor="#aacbff" pathOpacity={.5} pathWidth={1.6} className="flow-convergence-beam z-0 hidden md:block"/>)}
    <AnimatedBeam containerRef={stage} fromRef={hubExit} toRef={outcomePort} duration={3} delay={1.2} repeatDelay={1.6} gradientStartColor="#84b4f8" gradientStopColor="#ffc18a" pathColor="#ffc18a" pathOpacity={.56} pathWidth={2} className="flow-convergence-beam z-0 hidden md:block"/>
    {/* Progress and caption are separate, inside the pin; native document
        flow can no longer slide a caption underneath a pinned rule. */}
    <div className="relative z-10 mt-7 space-y-3 sm:mt-8">
     <div data-flow-progress-track className="h-0.5 w-full overflow-hidden rounded-full bg-[#7097c0]/25" aria-hidden="true"><div data-flow-progress className="h-full origin-left bg-[#f58220]"/></div>
     <p data-flow-caption className="max-w-4xl text-xs leading-relaxed text-[#b7cdec]">{fr?"Illustration du passage vers une organisation centralisée ; aucune connexion automatique à ces outils n’est représentée.":"Illustration of centralised operations, not automatic integrations with these tools."}</p>
    </div>
   </div>
  </div>
 </section>;
}
