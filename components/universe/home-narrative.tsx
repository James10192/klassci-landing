"use client";

import { useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import FileSpreadsheet from "lucide-react/dist/esm/icons/file-spreadsheet";
import MessageSquare from "lucide-react/dist/esm/icons/message-square";
import FileText from "lucide-react/dist/esm/icons/file-text";
import Mail from "lucide-react/dist/esm/icons/mail";
import Users from "lucide-react/dist/esm/icons/users";
import ClipboardCheck from "lucide-react/dist/esm/icons/clipboard-check";
import CircleDollarSign from "lucide-react/dist/esm/icons/circle-dollar-sign";
import CalendarClock from "lucide-react/dist/esm/icons/calendar-clock";
import ShieldCheck from "lucide-react/dist/esm/icons/shield-check";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import { Reveal } from "./story-motion";

type Locale="fr"|"en";
const wide="mx-auto w-full max-w-[92rem] px-5 sm:px-8 lg:px-12";

export function ConnectedSchool({locale}:{locale:Locale}){
 const fr=locale==="fr",reduced=useReducedMotion();
 const [connected,setConnected]=useState(false);
 const fragments=[
  {icon:FileSpreadsheet,name:fr?"Tableaux de notes":"Grade spreadsheets"},
  {icon:MessageSquare,name:fr?"Messages et appels":"Messages and calls"},
  {icon:FileText,name:fr?"Reçus papier":"Paper receipts"},
  {icon:Mail,name:fr?"Documents éparpillés":"Scattered documents"},
 ];
 const functions=[
  {icon:CircleDollarSign,name:fr?"Paiements":"Payments",detail:fr?"Soldes et reçus":"Balances and receipts"},
  {icon:ClipboardCheck,name:fr?"Scolarité":"Academic records",detail:fr?"Résultats et décisions":"Results and decisions"},
  {icon:CalendarClock,name:fr?"Pédagogie":"Teaching",detail:fr?"Prévu et réalisé":"Planned and delivered"},
  {icon:ShieldCheck,name:fr?"Direction":"Leadership",detail:fr?"Historique et droits":"History and access"},
 ];
 return <section data-testid="connected-school" id="organisation" className="relative isolate overflow-hidden bg-[#081b3d] py-14 text-white sm:py-20 lg:py-24">
   <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_65%_35%,#174985_0%,#081b3d_62%)]"/>
   <div className={wide}>
    <Reveal><div className="grid items-end gap-5 lg:grid-cols-[1.25fr_.75fr]">
      <div><span className="text-xs font-semibold uppercase tracking-[.16em] text-[#ffc18a]">{fr?"Changer de méthode":"Change the workflow"}</span><h2 className="mt-4 max-w-2xl text-[clamp(2.3rem,4.8vw,4.5rem)] font-semibold leading-[1.03] tracking-tight" style={{color:"#fff"}}>{fr?"Moins de dispersion, plus de visibilité.":"Less fragmentation, clearer insight."}</h2></div>
      <p className="max-w-xl text-base leading-relaxed sm:text-lg" style={{color:"#e1edff"}}>{fr?"Un établissement n’a pas besoin de multiplier les sources d’information. Il a besoin de mettre les bonnes données à disposition des bonnes équipes.":"An institution needs the right information available to the right teams, not more disconnected sources."}</p>
    </div></Reveal>
    <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={fr?"Comparer les méthodes de travail":"Compare workflows"}>
      {[[false,fr?"Avant":"Before"],[true,fr?"Avec KLASSCI":"With KLASSCI"]].map(([value,label])=><button key={String(value)} type="button" data-testid={value?"workflow-after":"workflow-before"} aria-pressed={connected===value} onClick={()=>setConnected(Boolean(value))} className={"min-h-12 rounded-full border px-5 text-sm font-semibold transition-colors "+(connected===value?"border-white bg-white text-[#081b3d]":"border-white/35 text-white hover:bg-white/10")}>{label}</button>)}
    </div>
    <div className="mt-4 grid gap-4 rounded-[1.75rem] border border-white/20 bg-white/5 p-4 sm:p-7 lg:grid-cols-[1fr_auto_1fr] lg:items-center" data-testid="workflow-stage">
     <div className="grid grid-cols-2 gap-3">
       {(connected?functions:fragments).map(({icon:Icon,name},i)=><m.div key={name} initial={reduced?false:{opacity:.45,scale:.96}} animate={{opacity:1,scale:1}} transition={{duration:reduced?0:.3,delay:reduced?0:i*.045}} className="flex min-h-[5.5rem] flex-col justify-between gap-2 rounded-xl border border-white/20 bg-[#102c58] p-3 sm:p-5"><Icon className="h-6 w-6 text-[#ffc18a]" aria-hidden/><span className="text-sm font-semibold text-white">{name}</span></m.div>)}
     </div>
     <m.div key={connected?"connect":"fragment"} initial={reduced?false:{scale:.92}} animate={{scale:1}} className="relative grid min-h-20 place-items-center p-2 lg:w-32">
      <span aria-hidden className="absolute inset-x-0 top-1/2 hidden border-t border-dashed border-[#f58220] lg:block"/>
      <span className={"relative grid h-16 w-16 place-items-center rounded-full border-2 "+(connected?"border-[#f58220] bg-[#0453cb] text-white":"border-white/30 bg-[#203a63] text-[#dbe8fb]")}><ArrowRight className={"h-7 w-7 "+(connected?"":"rotate-90 lg:rotate-0")} aria-hidden/></span>
     </m.div>
     <div className="min-w-0 rounded-2xl border border-[#8bb2ed]/60 bg-[#e8f1ff] p-5 sm:p-7 text-[#101c35]">
      <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#0453cb] text-white"><Users className="h-6 w-6" aria-hidden/></span><div><span className="block text-xs font-semibold uppercase tracking-wide text-[#0453cb]">{connected?"KLASSCI":fr?"Avant":"Before"}</span><span className="font-semibold text-[#101c35]">{connected?(fr?"Informations centralisées":"Information in one place"):(fr?"Recherche manuelle":"Manual lookup")}</span></div></div>
      <ul className="mt-4 space-y-2" aria-live="polite">{(connected?functions.map(x=>x.detail):[fr?"Demander une confirmation":"Ask for confirmation",fr?"Rassembler les fichiers":"Gather files",fr?"Comparer les versions":"Compare versions",fr?"Reconstituer la décision":"Reconstruct the decision"]).map((v,i)=><li key={v} className="flex min-h-9 items-center gap-2 rounded-lg border border-[#c4d5ec] bg-white px-3 py-2 text-sm text-[#14345e]"><span className={"h-2 w-2 shrink-0 rounded-full "+(connected?"bg-[#0453cb]":"bg-[#f58220]")}/>{v}</li>)}</ul>
     </div>
    </div>
    <p className="mt-3 text-xs" style={{color:"#c8d9f0"}}>{fr?"Schéma de principe : aucun transfert automatique de fichiers ou de messageries n’est représenté.":"Illustrative workflow: no automatic transfer of files or messaging data is implied."}</p>
   </div>
 </section>;
}

export function HiddenCost({locale}:{locale:Locale}){
 const fr=locale==="fr",reduced=useReducedMotion();
 const [people,setPeople]=useState(4),[hours,setHours]=useState(3),[rate,setRate]=useState(2000);
 const weekly=people*hours,monthly=weekly*4,amount=monthly*rate;
 const fmt=(n:number)=>new Intl.NumberFormat(fr?"fr-FR":"en-GB").format(n);
 const sliders=[{label:fr?"Collaborateurs concernés":"Staff involved",value:people,change:setPeople,min:1,max:20,step:1,suffix:""},{label:fr?"Heures perdues par personne/semaine":"Hours lost per person/week",value:hours,change:setHours,min:0,max:20,step:1,suffix:" h"},{label:fr?"Coût horaire estimé":"Estimated hourly cost",value:rate,change:setRate,min:500,max:10000,step:500,suffix:" FCFA"}];
 return <section id="cout-organisation" data-testid="hidden-cost" className="border-y border-[#d5dfed] bg-white py-16 text-[#101c35] sm:py-20">
  <div className={wide+" grid items-center gap-10 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)]"}>
   <Reveal><span className="text-xs font-semibold uppercase tracking-[.15em] text-[#0453cb]">{fr?"Ce que coûte la désorganisation":"The cost of fragmented work"}</span><h2 className="mt-4 text-[clamp(2.25rem,4.2vw,4rem)] font-semibold leading-[1.05] tracking-tight" style={{color:"#101c35"}}>{fr?"Combien vous coûtent les recherches et les ressaisies ?":"What do repeated lookups and data entry cost you?"}</h2><p className="mt-5 max-w-lg text-base leading-relaxed" style={{color:"#45536c"}}>{fr?"Un exemple à ajuster à votre établissement. Comptabilisez le temps consacré à retrouver un reçu, vérifier une note ou rapprocher des fichiers.":"An example to adapt to your institution. Count the time spent finding receipts, checking grades or reconciling records."}</p><div className="mt-6 flex items-center gap-4 border-l-4 border-[#f58220] pl-4"><ClockGraphic/><span className="text-sm font-semibold text-[#101c35]">{fr?"Le temps passé à chercher n’est pas du temps passé à accompagner les étudiants.":"Time spent searching is time not spent supporting students."}</span></div></Reveal>
   <Reveal delay={.1}><div className="overflow-hidden rounded-[1.75rem] border border-[#c5d7ee] bg-[#f2f7ff] shadow-[0_18px_60px_#14345e15]">
    <div className="flex items-center justify-between gap-2 border-b border-[#d8e5f6] px-5 py-4 sm:px-7"><span className="text-xs font-semibold uppercase tracking-widest text-[#0453cb]">{fr?"Votre simulation":"Your estimate"}</span><span className="rounded-full border border-[#c4d6ed] bg-white px-3 py-1 text-[10px] font-semibold text-[#526987]">{fr?"Exemple · local":"Example · local"}</span></div>
    <div className="space-y-5 p-5 sm:p-7">
     {sliders.map((s,i)=><label key={s.label} className="block"><span className="mb-2 flex items-center justify-between gap-3"><span className="text-sm font-semibold text-[#101c35]">{s.label}</span><output className="shrink-0 font-mono text-sm font-semibold text-[#0340a0]">{fmt(s.value)}{s.suffix}</output></span><input type="range" data-testid={`cost-range-${i}`} min={s.min} max={s.max} step={s.step} value={s.value} onChange={e=>s.change(Number(e.target.value))} className="cost-range h-8 w-full cursor-pointer appearance-none bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0453cb]" style={{"--range-progress":`${((s.value-s.min)/(s.max-s.min))*100}%`} as React.CSSProperties}/></label>)}
     <div className="grid grid-cols-2 gap-3">
       <div className="rounded-xl border border-[#d0def0] bg-white p-3"><span className="block text-xs font-semibold text-[#526987]">{fr?"Temps par semaine":"Time per week"}</span><m.strong key={weekly} initial={reduced?false:{opacity:.6,y:4}} animate={{opacity:1,y:0}} className="mt-1 block text-2xl text-[#0340a0]">{fmt(weekly)}h</m.strong></div>
       <div className="rounded-xl border border-[#d0def0] bg-white p-3"><span className="block text-xs font-semibold text-[#526987]">{fr?"Temps sur 4 semaines":"Time over 4 weeks"}</span><strong className="mt-1 block text-2xl text-[#0340a0]">{fmt(monthly)}h</strong></div>
     </div>
    </div>
    <div className="bg-[#0453cb] px-5 py-5 text-white sm:px-7"><span className="text-xs font-semibold uppercase tracking-widest text-white">{fr?"Coût estimé sur 4 semaines":"Estimated cost over 4 weeks"}</span><m.output key={amount} data-testid="cost-amount" aria-live="polite" initial={reduced?false:{opacity:.7,y:5}} animate={{opacity:1,y:0}} className="mt-1 block text-[clamp(1.8rem,4vw,3.6rem)] font-semibold leading-tight tracking-tight text-white">{fmt(amount)} <span className="text-base font-medium">FCFA</span></m.output><p className="mt-2 text-xs" style={{color:"#eaf2ff"}}>{fr?"Collaborateurs × heures × coût horaire × 4. Ce n’est pas une économie garantie.":"Staff × hours × hourly cost × 4. Not a guaranteed saving."}</p></div>
   </div></Reveal>
  </div>
 </section>;
}
function ClockGraphic(){return <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#fff0e3] text-2xl font-semibold text-[#9c4200]">↗</span>}
