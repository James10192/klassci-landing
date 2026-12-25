"use client";

import Image from "next/image";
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

type Locale="fr"|"en";
const wide="mx-auto w-full max-w-[92rem] px-5 sm:px-8 lg:px-12";

/** Visual benchmark: GEERD's convergence scene; actual beam component from
 * Magic UI (MIT). Diagram shows consolidation of work, not external sync. */
export function ConnectedSchool({locale}:{locale:Locale}){
 const fr=locale==="fr";
 const stage=useRef<HTMLDivElement>(null),hub=useRef<HTMLDivElement>(null);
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
    <h2 className="mt-4 font-sans text-[clamp(2.35rem,4.8vw,4.35rem)] font-semibold leading-[1.04] tracking-[-.035em] text-white" style={{color:"#fff",fontFamily:"var(--font-plex-sans), system-ui, sans-serif"}}>{fr?<>Des informations dispersées.<br className="hidden lg:block"/> <span className="text-[#ffc18a]">Une gestion centralisée.</span></>:<>Scattered information.<br className="hidden lg:block"/> <span className="text-[#ffc18a]">Centralised management.</span></>}</h2></div>
    <p className="max-w-lg text-base leading-relaxed text-[#dbe8ff] sm:text-lg">{fr?"Caisse, scolarité, enseignants et direction : chacun retrouve les informations dont il a besoin, selon ses autorisations.":"Accounting, academic staff, teachers and leadership: each finds the information they need, according to their permissions."}</p>
   </div></Reveal>
   <div ref={stage} data-testid="workflow-stage" className="relative mt-10 grid items-center gap-6 md:mt-14 md:grid-cols-[minmax(0,1fr)_minmax(0,.92fr)_minmax(0,1.35fr)] md:gap-8">
    <div><p className="mb-4 font-mono text-xs font-semibold uppercase tracking-widest text-[#b7cdec]">{fr?"Avant":"Before"}</p>
     <ul className="grid grid-cols-2 gap-x-2 gap-y-3 md:grid-cols-1 md:gap-y-3">{fragments.map(({Icon,name},i)=><li key={name} className="relative flex items-center gap-2 sm:gap-3">
       <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-xl border border-[#54749f] bg-[#102f58] text-[#c5d8f3] sm:size-12"><Icon className="size-5" aria-hidden/></span>
       <span className="relative z-10 pr-1 text-xs text-[#dbe8ff] sm:text-base">{name}</span>
       <div ref={sourceRefs[i]} className="pointer-events-none size-px shrink-0" aria-hidden/>
     </li>)}</ul>
    </div>
    <div className="relative flex flex-col items-center justify-center gap-3 py-2 md:h-full">
      <ArrowDown className="size-6 text-[#f58220] md:hidden" aria-hidden/>
      <div ref={hub} data-testid="workflow-logo" className="relative z-10 grid aspect-square w-32 place-items-center rounded-full border-2 border-[#85b5fc] bg-white p-4 shadow-[0_0_0_12px_#77aafc18,0_0_55px_#0453cb99] sm:w-36 lg:w-44">
        <Image src="/img/logo-klassci-full.png" alt="KLASSCI" width={160} height={61} className="h-auto w-full"/>
      </div>
      <ArrowDown className="size-6 text-[#f58220] md:hidden" aria-hidden/>
    </div>
    {sourceRefs.map((sourceRef,i)=><AnimatedBeam key={i} containerRef={stage} fromRef={sourceRef} toRef={hub} endXOffset={-44} curvature={(i-2.5)*-3} duration={3.6} delay={i*.38} repeatDelay={1.6} gradientStartColor="#70b3ff" gradientStopColor="#ffc18a" pathColor="#aacbff" pathOpacity={.45} pathWidth={1.6} className="hidden md:block"/>)}
    <div data-testid="workflow-outcomes" className="relative z-10">
      <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-[#ffc18a]">{fr?"Avec KLASSCI":"With KLASSCI"}</p>
      <ul className="divide-y divide-[#7396bf]/30">{outcomes.map((line)=><li key={line} className="flex min-h-[3.4rem] items-center gap-3 py-3 text-base font-semibold text-white"><Check className="size-5 shrink-0 text-[#ffc18a]" aria-hidden/>{line}</li>)}</ul>
    </div>
   </div>
   <p className="mt-6 text-xs text-[#b7cdec]">{fr?"Illustration du passage vers une organisation centralisée ; aucune connexion automatique à ces outils n’est représentée.":"Illustration of centralised operations, not automatic integrations with these tools."}</p>
  </div>
 </section>;
}
