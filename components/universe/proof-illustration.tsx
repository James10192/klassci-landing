"use client";

import Check from "lucide-react/dist/esm/icons/check";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import FileText from "lucide-react/dist/esm/icons/file-text";
import ShieldCheck from "lucide-react/dist/esm/icons/shield-check";
import Clock from "lucide-react/dist/esm/icons/clock";
import { m, useReducedMotion } from "framer-motion";

type Locale="fr"|"en";
type Props={proofId:string;locale:Locale;compact?:boolean};

const white="rounded-2xl border border-[#d3e0f0] bg-white shadow-[0_16px_42px_#17395c15]";
function Pill({children,tone="blue"}:{children:React.ReactNode;tone?:"blue"|"orange"|"muted"}){
  return <span className={"inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold leading-tight "+(tone==="orange"?"bg-[#fff0e0] text-[#9c4200]":tone==="muted"?"bg-[#f1f4f8] text-[#40536e]":"bg-[#e3efff] text-[#0340a0]")}>{children}</span>;
}
function Label({children}:{children:React.ReactNode}){return <span className="text-[10px] font-semibold uppercase tracking-[.12em] text-[#526987]">{children}</span>;}
function Bar({percent,orange=false}:{percent:number;orange?:boolean}){
  const reduced=useReducedMotion();
  return <span aria-hidden className="block h-2.5 overflow-hidden rounded-full bg-[#d9e6f5]"><m.span initial={reduced?false:{width:0}} animate={{width:`${percent}%`}} transition={{duration:reduced?0:.65,ease:[.22,1,.36,1]}} className={"block h-full rounded-full "+(orange?"bg-[#f58220]":"bg-[#0453cb]")}/></span>;
}
/** Not a product screenshot. A small illustrative reconstruction of a confirmed
 * feature, using fictional examples and no personal/production data. The
 * corresponding complete anonymised screenshot is available only in the modal. */
export function ProofIllustration({proofId,locale,compact=false}:Props){
 const fr=locale==="fr",box=compact?"p-3 sm:p-4":"p-4 sm:p-6";
 const amount=(n:number)=>new Intl.NumberFormat(fr?"fr-FR":"en-GB").format(n)+" F";
 const demo=fr?"Exemple illustratif":"Illustrative example";
 const core="min-w-0 font-sans text-[#101c35] text-left";
 const title=(a:string,b:string)=>fr?a:b;
 let content:React.ReactNode;
 if(proofId==="payments"){
   content=<div className={white+" "+box+" relative overflow-hidden"}>
     <div className="flex items-center justify-between gap-2"><span className="flex items-center gap-2 font-semibold text-[#101c35]"><FileText className="h-5 w-5 text-[#0453cb]" aria-hidden/>{title("Reçu de scolarité","Tuition receipt")}</span><Pill><Check className="h-3.5 w-3.5" aria-hidden/>{title("Validé","Validated")}</Pill></div>
     <div className="mt-4 rounded-xl bg-[#eaf2fe] p-3 sm:p-4"><Label>{title("Montant encaissé","Amount collected")}</Label><div className="mt-1 text-[clamp(1.65rem,3vw,2.45rem)] font-semibold tracking-tight text-[#0340a0]">{amount(75000)}</div></div>
     <div className="mt-4 flex items-center justify-between gap-3 border-b border-dashed border-[#c4d6ed] pb-3 text-sm"><span className="text-[#526987]">{title("Référence","Reference")}</span><span className="font-mono font-semibold">DÉMO–001</span></div>
     <div className="mt-3 flex items-center justify-between gap-3 text-sm"><span className="text-[#526987]">{title("Reste à régler","Amount remaining")}</span><span className="font-semibold">{amount(75000)}</span></div>
   </div>;
 }else if(proofId==="finance"){
   content=<div className={white+" "+box}>
    <div className="flex items-center justify-between gap-2"><span className="font-semibold">{title("Situation d’une classe","Class balance")}</span><Pill>{title("Simulation","Example")}</Pill></div>
    <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3"><div className="rounded-xl bg-[#eaf2fe] p-3"><Label>{title("Attendu","Expected")}</Label><strong className="mt-1 block text-xl tracking-tight text-[#0340a0]">{amount(1500000)}</strong></div><div className="rounded-xl bg-[#fff0e3] p-3"><Label>{title("Restant","Outstanding")}</Label><strong className="mt-1 block text-xl tracking-tight text-[#8c4007]">{amount(375000)}</strong></div></div>
    <div className="mb-2 mt-4 flex justify-between gap-3 text-sm font-semibold"><span>{title("Réglé","Paid")} · {amount(1125000)}</span><span>75 %</span></div><Bar percent={75}/>
    <div className="mt-3 text-xs text-[#526987]">{title("Échu et restant à payer sont suivis séparément.","Overdue and outstanding balances are tracked separately.")}</div>
   </div>;
 }else if(proofId==="jury"){
   content=<div className={white+" "+box+" relative"}>
     <div className="flex items-center justify-between gap-3"><span className="flex items-center gap-2 font-semibold"><FileText className="h-5 w-5 text-[#0453cb]" aria-hidden/>{title("Délibération LMD","LMD deliberation")}</span><Pill><Check className="h-3.5 w-3.5" aria-hidden/>{title("Publié","Published")}</Pill></div>
     <div className="mt-4 grid grid-cols-3 gap-1.5 text-center sm:gap-2">{[[title("Admis","Passed"),"01"],[title("Rattrapage","Resit"),"02"],[title("Ajournés","Deferred"),"00"]].map(([l,v])=><div key={l} className="rounded-lg bg-[#edf4ff] p-2"><strong className="block text-lg tracking-tight text-[#0340a0]">{v}</strong><span className="block break-words text-[10px] font-medium text-[#526987]">{l}</span></div>)}</div>
     <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#c7d8ee] p-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#e6efff] text-[#0453cb]"><ShieldCheck className="h-5 w-5" aria-hidden/></span><div className="min-w-0"><span className="block text-sm font-semibold">{title("PV numéroté · quorum atteint","Numbered minutes · quorum met")}</span><span className="text-xs text-[#526987]">{title("Correction par rectification du PV","Correction via amended minutes")}</span></div></div>
   </div>;
 }else if(proofId==="results"){
   content=<div className={white+" "+box}><div className="flex items-center justify-between gap-2"><span className="font-semibold">{title("Résultats par semestre","Semester results")}</span><Pill>{title("LMD","LMD")}</Pill></div>
    {[[title("Économie","Economics"),"13/20",65],[title("Droit","Law"),"15/20",75],[title("Anglais","English"),"14/20",70]].map(([l,v,p])=><div key={l} className="mt-4"><div className="mb-1.5 flex justify-between text-sm"><span>{l}</span><strong>{v}</strong></div><Bar percent={Number(p)}/></div>)}
    </div>;
 }else if(proofId==="student"||proofId==="reclamations"){
   const review=proofId==="reclamations";
   content=<div className={white+" "+box}><div className="flex items-center justify-between gap-2"><span className="font-semibold">{review?title("Traitement d’une contestation","Appeal review"):title("Contester une note","Appeal a grade")}</span><Pill tone="orange">{title("Parcours illustré","Workflow example")}</Pill></div>
     <ol className="mt-4 space-y-3">{[title("Demande déposée par l’étudiant","Student submits request"),title("Avis de l’enseignant","Teacher's opinion"),title("Décision du personnel habilité","Authorised staff decision")].map((l,i)=><li key={l} className="flex items-start gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#bed4ef] bg-[#edf4ff] text-xs font-semibold text-[#0453cb]">{i+1}</span><span className="pt-1 text-sm font-semibold">{l}</span></li>)}</ol><span className="mt-4 block border-t border-[#dbe6f1] pt-3 text-xs text-[#526987]">{title("La capture réelle montre la file vide.","The actual screenshot shows an empty queue.")}</span></div>;
 }else if(proofId==="audit"){
   content=<div className={white+" "+box}><div className="flex items-center justify-between gap-2"><span className="font-semibold">{title("Journal des opérations","Activity log")}</span><Pill>{title("Traçable","Traceable")}</Pill></div>
     <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3"><div className="rounded-xl bg-[#edf4ff] p-3"><Label>{title("Avant","Before")}</Label><strong className="block text-3xl text-[#526987]">16<span className="text-xs">/20</span></strong></div><ArrowRight className="h-5 w-5 text-[#0453cb]" aria-hidden/><div className="rounded-xl border border-[#f7b46f] bg-[#fff1e4] p-3"><Label>{title("Après","After")}</Label><strong className="block text-3xl text-[#8c4007]">14<span className="text-xs">/20</span></strong></div></div>
     <div className="mt-4 flex items-start gap-2 border-t border-[#dbe6f1] pt-3"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#f58220]"/><div><strong className="text-sm">{title("Modification enregistrée","Change recorded")}</strong><span className="mt-1 block text-xs text-[#526987]">{title("Auteur · date · détail du changement","Actor · date · change details")}</span></div></div>
   </div>;
 }else if(proofId==="roles"){
   content=<div className={white+" "+box}><div className="flex items-center justify-between gap-2"><span className="font-semibold">{title("Droits du personnel","Staff permissions")}</span><Pill><ShieldCheck className="h-3.5 w-3.5" aria-hidden/>{title("Par rôle","By role")}</Pill></div>
     {[title("Consulter une information","Read information"),title("Modifier une information","Edit information"),title("Administrer les accès","Manage access")].map((l,i)=><div key={l} className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-[#dbe6f1] p-3 text-sm"><span>{l}</span><Pill tone={i===2?"muted":"blue"}>{i===2?title("Restreint","Restricted"):title("Accordé","Granted")}</Pill></div>)}
     <span className="mt-3 block text-xs text-[#526987]">{title("Exemple de répartition, les droits sont configurables.","Example allocation; permissions are configurable.")}</span></div>;
 }else{
   const overview=proofId==="hours",total=overview?200:80,done=overview?19:4;
   content=<div className={white+" "+box}><div className="flex items-center justify-between gap-2"><span className="flex items-center gap-2 font-semibold"><Clock className="h-5 w-5 text-[#0453cb]" aria-hidden/>{overview?title("Volume horaire de classe","Class teaching hours"):title("Algorithmique","Algorithms")}</span><Pill tone="orange">{title("À suivre","To monitor")}</Pill></div>
     <div className="mt-4 flex flex-wrap items-end gap-2"><strong className="text-3xl tracking-tight text-[#0340a0]">{done}h</strong><span className="pb-1 text-sm text-[#526987]">/ {total}h {title("réalisées","delivered")}</span></div>
     <div className="mt-3"><Bar percent={done/total*100} orange/></div>
     <div className="mt-4 grid grid-cols-2 gap-2"><div className="rounded-xl bg-[#edf4ff] p-3"><Label>{title("Planifiées","Planned")}</Label><strong className="mt-1 block text-xl">{total}h</strong></div><div className="rounded-xl bg-[#fff0e3] p-3"><Label>{title("Restantes","Remaining")}</Label><strong className="mt-1 block text-xl text-[#8c4007]">{total-done}h</strong></div></div>
   </div>;
 }
 return <div className={core} data-testid="illustrative-proof"><div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#b9cbe3] bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#14345e]"><span className="h-1.5 w-1.5 rounded-full bg-[#f58220]"/>{demo}</div>{content}</div>;
}
