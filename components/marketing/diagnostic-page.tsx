"use client";

import NextLink from "next/link";
import {useState,useRef,useEffect} from "react";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import Check from "lucide-react/dist/esm/icons/check";
import Printer from "lucide-react/dist/esm/icons/printer";
import {MarketingNav} from "@/components/marketing/marketing-nav";
import {Footer} from "@/components/sections/footer";
import {demoPath} from "@/lib/marketing/demo-booking";
import {institutions,dimensions,questions,evaluateDiagnostic,version,type Locale,type Institution,type Answer,type Answers} from "@/lib/marketing/diagnostic";
import {track} from "@/lib/analytics/track";

const labels={
 fr:{kicker:"KLASSCI · Auto-évaluation",title:"Votre transformation numérique commence par un état des lieux.",intro:"12 situations concrètes pour comprendre vos pratiques et construire votre plan d'action.",time:"12 questions",private:"Privé, sans inscription",deliverable:"Plan à 30, 60 et 90 jours",type:"Quel établissement dirigez-vous ou accompagnez-vous ?",typeHelp:"Les situations sont adaptées à votre activité. La méthode reste identique.",start:"Commencer le diagnostic",prev:"Précédent",next:"Suivant",finish:"Voir mon plan d’action",progress:"Question",method:"Méthode",methodNote:"Auto-évaluation indicative : six dimensions de même poids, quatre niveaux par question. Les seuils sont des repères internes de lecture, pas un audit, une certification ou une comparaison entre établissements.",privacy:"Vos réponses et votre score restent dans cette page, sans transmission ni stockage. Les événements de consultation sans cookie ne contiennent ni réponses, ni score, ni type d’établissement.",result:"Votre feuille de route numérique",resultIntro:"Construite à partir de vos déclarations, à valider avec vos équipes et des preuves.",summary:"Score indicatif",dimensions:"Vos six dimensions",priorities:"Vos priorités à vérifier",priorityWhy:"Pratique déclarée",verify:"Vérification proposée",noGaps:"Vous avez indiqué des pratiques contrôlées partout. Votre prochaine priorité est de les confirmer sur des échantillons concrets et de maintenir ces contrôles.",roadmap:"Le plan sur 90 jours",roadmapIntro:"Un point de départ à adapter aux ressources, responsables et contraintes de votre établissement.",owner:"Responsable suggéré",indicator:"Indicateur de réussite",print:"Imprimer / enregistrer en PDF",reset:"Recommencer",edit:"Modifier mes réponses",consult:"Construisons votre plan ensemble.",consultBody:"Un échange de diagnostic gratuit avec l’équipe KLASSCI pour approfondir les besoins réels et convenir de prochaines étapes. Votre auto-évaluation ne nous est pas transmise.",demo:"Parler de mes besoins",stage:["Fondations · 30 jours","Pilote · 60 jours","Contrôles · 90 jours"],maturity:{foundation:"À structurer",organising:"En structuration",structured:"Pratiques structurées",controlled:"Pratiques avancées à vérifier"},level:"Niveau de maturité indicatif",disclaimer:"Sans engagement · Ce n’est pas un benchmark.",typeLabel:"Type d’établissement",answered:"réponses enregistrées",detail:"Situation de travail",changeType:"Changer le type d’établissement"},
 en:{kicker:"KLASSCI · Self-assessment",title:"Your digital transformation starts with a clear picture.",intro:"12 practical scenarios to understand your organisation and build an action plan.",time:"12 questions",private:"Private, no registration",deliverable:"30, 60 and 90-day plan",type:"What type of institution do you lead or support?",typeHelp:"Scenarios reflect your operations. The methodology stays the same.",start:"Start assessment",prev:"Previous",next:"Next",finish:"View my action plan",progress:"Question",method:"Method",methodNote:"Indicative self-assessment: six equally weighted dimensions, four response levels per question. Thresholds are internal reading guides, not an audit, certification or comparison between institutions.",privacy:"Your answers and score stay on this page, without transmission or storage. Cookieless usage events contain no answers, scores or institution type.",result:"Your digital roadmap",resultIntro:"Built from your declarations; verify it with your teams and supporting evidence.",summary:"Indicative score",dimensions:"Your six dimensions",priorities:"Your priorities to verify",priorityWhy:"Reported practice",verify:"Suggested check",noGaps:"You reported controlled practices throughout. Your next priority is to confirm them with concrete samples and maintain those controls.",roadmap:"Your 90-day action plan",roadmapIntro:"A starting point to adapt to your institution's resources, owners and constraints.",owner:"Suggested owner",indicator:"Success measure",print:"Print / save as PDF",reset:"Start again",edit:"Edit my answers",consult:"Let’s build your plan together.",consultBody:"A free consultation with the KLASSCI team to explore your actual needs and agree next steps. We do not receive your self-assessment.",demo:"Discuss my needs",stage:["Foundations · 30 days","Pilot · 60 days","Controls · 90 days"],maturity:{foundation:"Foundations needed",organising:"Organising",structured:"Structured practices",controlled:"Advanced practices to verify"},level:"Indicative maturity",disclaimer:"No commitment · Not a benchmark.",typeLabel:"Institution type",answered:"answers recorded",detail:"Work scenario",changeType:"Change institution type"},
} as const;

const primary="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#f58220] bg-[#f58220] px-5 py-3 text-sm font-semibold text-[#101c35] hover:bg-[#ff9b43] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50";
const secondary="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-bg-card px-5 py-3 text-sm font-semibold text-text hover:bg-bg-alt focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function DiagnosticPage({locale}:{locale:Locale}){
 const t=labels[locale];
 const [step,setStep]=useState(-1),[kind,setKind]=useState<Institution|null>(null),[answers,setAnswers]=useState<Answers>({});
 const focus=useRef<HTMLHeadingElement>(null);
 const [ready,setReady]=useState(false);
 useEffect(()=>{setReady(true);},[]);
 const result=step===questions.length?evaluateDiagnostic(answers):null;
 const current=step>=0&&step<questions.length?questions[step]:null;
 const selectedInstitution=institutions.find(i=>i.id===kind);
 const move=(next:number)=>{
  setStep(next);
  requestAnimationFrame(()=>{
   const heading=focus.current;
   if(!heading)return;
   heading.focus({preventScroll:true});
   const rect=heading.getBoundingClientRect();
   if(rect.top<80||rect.bottom>window.innerHeight)heading.scrollIntoView({block:"nearest",behavior:"instant"});
  });
 };
 const selectType=(id:Institution)=>{if(id!==kind){setKind(id);setAnswers({});}};
 const start=()=>{if(!kind)return;track("diagnostic_start",{locale});move(0);};
 const next=()=>{if(!current||answers[current.id]===undefined)return;if(step===questions.length-1){if(!evaluateDiagnostic(answers))return;track("diagnostic_complete",{locale});}move(step+1);};
 const reset=()=>{setAnswers({});setKind(null);move(-1);};
 const answered=questions.filter(q=>answers[q.id]!==undefined).length;
 const name=(id:string)=>dimensions.find(d=>d.id===id)?.[locale]??id;
 return <><div className="print:hidden"><MarketingNav locale={locale}/></div>
 <main className="bg-bg pt-20 text-text print:pt-0 print:bg-white print:text-black">
 <section className="mx-auto w-full max-w-[80rem] px-5 py-10 sm:px-8 md:py-16 lg:px-12 print:p-0">
 <header className={(step===-1?"mb-9 pb-8":"mb-5 pb-4")+" border-b border-border print:hidden"}>
  <p className="font-mono text-xs font-semibold uppercase tracking-[.16em] text-accent dark:text-accent-hover">{t.kicker}</p>
  <h1 className={"leading-display mt-3 max-w-4xl font-sans font-semibold tracking-tight "+(step===-1?"text-[clamp(2.15rem,5vw,4.1rem)]":"text-2xl")}>{step===-1?t.title:locale==="fr"?"Diagnostic numérique":"Digital readiness assessment"}</h1>
  {step===-1&&<p className="mt-4 max-w-3xl text-lg leading-relaxed text-text-secondary">{t.intro}</p>}
  {step===-1&&<div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
   {[t.time,t.private,t.deliverable].map(item=><span key={item} className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-2"><Check className="size-3.5 text-accent dark:text-accent-hover" aria-hidden/>{item}</span>)}
  </div>}
 </header>
 <div className="ph-no-capture min-w-0">
 {step===-1&&<div className="grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
  <div className="rounded-3xl border border-border bg-bg-card p-5 shadow-sm md:p-8">
    <h2 ref={focus} tabIndex={-1} className="leading-display scroll-mt-24 font-sans text-2xl md:text-3xl">{t.type}</h2><p className="mt-2 text-sm text-text-secondary">{t.typeHelp}</p>
    <fieldset className="mt-6 grid gap-3"><legend className="sr-only">{t.type}</legend>
    {institutions.map((i,n)=><label key={i.id} className={"flex min-h-20 cursor-pointer items-center gap-4 rounded-xl border p-4 transition-colors hover:bg-bg-alt "+(i.id===kind?"border-accent bg-bg-alt":"border-border")}>
      <input type="radio" name="institution" data-testid={"diagnostic-type-"+i.id} checked={kind===i.id} disabled={!ready} onChange={()=>selectType(i.id)} className="size-5 shrink-0 accent-accent"/>
      <span className="flex-1"><span className="block font-semibold">{i.label[locale]}</span><span className="mt-1 block text-sm text-text-secondary">{i.detail[locale]}</span></span><span aria-hidden className="font-mono text-xs text-text-secondary">0{n+1}</span>
    </label>)}</fieldset>
    <button type="button" data-testid="diagnostic-start" onClick={start} disabled={!ready||!kind} className={"mt-6 "+primary}>{t.start}<ArrowRight className="size-4" aria-hidden/></button>
  </div>
  <aside className="rounded-3xl bg-[#081b3d] p-6 text-white md:p-8">
    <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#ffc18a]">06 / {locale==="fr"?"Dimensions":"Dimensions"}</p>
    <h2 className="mt-3 font-sans text-2xl !text-white">{locale==="fr"?"Une vue d'ensemble, pas une note scolaire.":"An overview, not a school grade."}</h2>
    <ol className="mt-5 divide-y divide-[#a5c1e4]/25">{dimensions.map((d,n)=><li key={d.id} className="flex items-center gap-3 py-3 text-sm font-medium text-[#e1ecff]"><span className="font-mono text-xs text-[#ffc18a]">0{n+1}</span>{d[locale]}</li>)}</ol>
  </aside>
 </div>}
 {current&&kind&&<div className="grid items-start gap-5 lg:grid-cols-[.62fr_1.38fr]">
  <aside className="rounded-2xl border border-border bg-bg-card p-5 md:p-6">
    <div className="flex flex-wrap items-center justify-between gap-2"><p className="font-mono text-xs uppercase tracking-wider text-text-secondary">{t.typeLabel}</p><button type="button" className="min-h-11 rounded-lg px-2 text-sm font-semibold text-accent dark:text-accent-hover underline underline-offset-4" onClick={()=>move(-1)}>{t.changeType}</button></div>
    <p className="font-semibold">{selectedInstitution?.label[locale]}</p><p className="mt-5 text-xs font-semibold text-text-secondary">{answered}/12 {t.answered}</p>
    <progress aria-label={t.progress} className="mt-2 h-2 w-full accent-accent" max={questions.length} value={answered}/>
    <ol className="mt-5 hidden space-y-2 lg:block" aria-label={t.dimensions}>{dimensions.map((d,n)=>{const count=d.questions.filter(q=>answers[q.id]!==undefined).length;const active=d.id===current.dimension;return <li key={d.id} aria-current={active?"step":undefined} className={"flex min-h-9 items-center gap-3 rounded-lg px-2 text-sm "+(active?"bg-bg-alt font-semibold":"text-text-secondary")}><span className={"flex size-6 shrink-0 items-center justify-center rounded-full border font-mono text-[10px] "+(count===2?"border-accent bg-accent text-white dark:text-[#101c35]":"border-border")}>{count===2?<Check className="size-3.5" aria-label={locale==="fr"?"Terminé":"Complete"}/>:n+1}</span><span>{d[locale]}</span></li>})}</ol>
  </aside>
  <div className="rounded-3xl border border-border bg-bg-card p-5 shadow-sm md:p-8">
    <div className="flex items-center justify-between gap-2"><p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent dark:text-accent-hover">{name(current.dimension)}</p><span className="font-mono text-xs text-text-secondary">{t.progress} {step+1}/{questions.length}</span></div>
    <h2 ref={focus} tabIndex={-1} className="leading-display scroll-mt-24 mt-5 font-sans text-[clamp(1.5rem,3vw,2.2rem)] ">{current.prompt[kind][locale]}</h2>
    <fieldset className="mt-6 grid gap-3"><legend className="sr-only">{current.prompt[kind][locale]}</legend>
    {current.options.map((option,i)=><label key={i} className={"flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm font-medium transition-colors hover:bg-bg-alt "+(answers[current.id]===i?"border-accent bg-bg-alt":"border-border")}><input type="radio" name={current.id} data-testid={"diagnostic-answer-"+i} checked={answers[current.id]===i} onChange={()=>setAnswers(old=>({...old,[current.id]:i as Answer}))} className="size-5 shrink-0 accent-accent"/><span>{option[locale]}</span></label>)}
    </fieldset>
    <div className="mt-7 flex flex-wrap justify-between gap-3"><button data-testid="diagnostic-prev" type="button" onClick={()=>move(step-1)} className={secondary}>{t.prev}</button><button data-testid="diagnostic-next" type="button" disabled={answers[current.id]===undefined} onClick={next} className={primary}>{step===questions.length-1?t.finish:t.next}<ArrowRight className="size-4" aria-hidden/></button></div>
  </div>
 </div>}
 {result&&kind&&<div id="diagnostic-report" className="space-y-8 print:space-y-5">
  <div className="grid items-end gap-5 rounded-3xl bg-[#081b3d] p-6 text-white md:grid-cols-[1fr_auto] md:p-10 print:block print:rounded-none print:border print:border-black print:bg-white print:p-4 print:text-black">
    <div><p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#ffc18a] print:text-black">KLASSCI · {selectedInstitution?.label[locale]}</p><h2 ref={focus} tabIndex={-1} className="leading-display scroll-mt-24 mt-3 font-sans text-3xl !text-white md:text-5xl print:!text-black">{t.result}</h2>
    <p className="mt-4 max-w-2xl text-[#d6e5ff] print:text-black">{t.resultIntro}</p>
    <p className="mt-5 text-sm text-[#d6e5ff] print:text-black">{t.level}</p><p className="mt-1 text-xl font-semibold text-[#ffc18a] print:text-black">{t.maturity[result.maturity]}</p></div>
    <div className="min-w-0 rounded-2xl border border-[#7197bf]/50 bg-[#122d50] p-5 md:min-w-44 print:bg-white print:p-2"><p className="text-sm text-[#e1ecff] print:text-black">{t.summary}</p><p data-testid="diagnostic-score" className="mt-2 font-mono text-5xl font-semibold text-[#ffc18a] print:text-black">{result.score}<span className="text-lg">/100</span></p></div>
  </div>
  <div className="grid items-start gap-5 lg:grid-cols-2">
   <section className="rounded-2xl border border-border bg-bg-card p-5 md:p-7 print:break-inside-avoid print:bg-white print:text-black"><h3 className="font-sans text-2xl">{t.dimensions}</h3>
    <div className="mt-6 space-y-4">{result.scores.map(s=><div key={s.id}><div className="flex items-center justify-between gap-2 text-sm"><span className="font-medium">{name(s.id)}</span><span className="font-mono">{s.score}/100</span></div><progress aria-label={name(s.id)} className="mt-2 h-2 w-full accent-accent" max={100} value={s.score}/></div>)}</div>
   </section>
   <section className="rounded-2xl border border-border bg-bg-card p-5 md:p-7 print:bg-white print:text-black"><h3 className="font-sans text-2xl">{t.priorities}</h3>
    <div data-testid="diagnostic-priorities" className="mt-5 space-y-4">{result.priorities.length?result.priorities.map((p,i)=>{const gap=p.gaps[0];return <article key={p.id} className="rounded-xl border border-border p-4 print:break-inside-avoid"><div className="flex items-center gap-3"><span className="font-mono text-xs text-accent dark:text-accent-hover print:text-black">0{i+1}</span><h4 className="font-semibold">{name(p.id)}</h4></div><p className="mt-2 text-sm text-text-secondary print:text-black">{gap.prompt[kind][locale]}</p><p className="mt-2 text-sm"><strong>{t.priorityWhy} : </strong>{gap.options[answers[gap.id]][locale]}</p><p className="mt-2 text-sm"><strong>{t.verify} : </strong>{gap.check[locale]}</p></article>}):<p className="text-sm leading-relaxed">{t.noGaps}</p>}</div>
   </section>
  </div>
  <section aria-labelledby="roadmap-title"><h3 id="roadmap-title" className="leading-display font-sans text-3xl">{t.roadmap}</h3><p className="mt-2 text-text-secondary print:text-black">{t.roadmapIntro}</p>
    <div data-testid="diagnostic-roadmap" className="mt-5 grid gap-4 lg:grid-cols-3 print:grid-cols-1">{result.plan.map((stage,i)=><article key={stage.day} className="min-w-0 rounded-2xl border border-border bg-bg-card p-5 print:p-3 print:bg-white print:text-black print:break-inside-avoid"><p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent dark:text-accent-hover print:text-black">{t.stage[i]}</p><div className="mt-4 space-y-5 print:space-y-2">{stage.items.map(a=><div key={a.id} className="border-t border-border pt-4 print:pt-2"><p className="text-xs font-semibold text-text-secondary print:text-black">{name(a.id)}</p><h4 className="mt-2 font-semibold leading-snug">{a.title[locale]}</h4><p className="mt-2 text-sm"><strong>{t.owner} : </strong>{a.owner[locale]}</p><p className="mt-2 text-sm text-text-secondary print:text-black"><strong>{t.indicator} : </strong>{a.measure[locale]}</p></div>)}</div></article>)}</div>
  </section>
  <div className="flex flex-wrap gap-3 print:hidden"><button type="button" data-testid="diagnostic-print" onClick={()=>window.print()} className={primary}><Printer className="size-4" aria-hidden/>{t.print}</button><button type="button" onClick={()=>move(0)} className={secondary}>{t.edit}</button><button type="button" data-testid="diagnostic-reset" onClick={reset} className={secondary}>{t.reset}</button></div>
  <aside className="rounded-2xl border border-border bg-bg-card p-6 md:p-8 print:hidden"><p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent dark:text-accent-hover">{locale==="fr"?"Consultation humaine gratuite":"Free human consultation"}</p><h3 className="leading-display mt-3 font-sans text-3xl">{t.consult}</h3><p className="mt-3 max-w-3xl text-text-secondary">{t.consultBody}</p><NextLink href={demoPath(locale)} onClick={()=>track("diagnostic_contact_click",{locale})} data-testid="diagnostic-contact" className={"mt-5 "+primary}>{t.demo}<ArrowRight className="size-4" aria-hidden/></NextLink><p className="mt-3 text-sm text-text-secondary">{t.disclaimer}</p></aside>
 </div>}
 </div>
 <div className="mt-8 border-t border-border pt-5 text-xs leading-relaxed text-text-secondary print:text-black"><p>{t.privacy}</p><p className="mt-2">{t.methodNote} · {t.method} {version}</p></div>
 </section></main><div className="print:hidden"><Footer/></div>
 </>;
}
