"use client";
import {useState,useCallback,useRef} from "react";
import {useTranslations} from "next-intl";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import {SiteNav} from "@/components/sections/site-nav";
import {Logo} from "@/components/ui/logo";
import {Footer} from "@/components/sections/footer";
import {UniverseContactDialog} from "@/components/universe/universe-contact-dialog";
import {navigationMarketing} from "@/lib/navigation";
import {dimensions,questions,evaluateDiagnostic,version,type Answer,type Answers} from "@/lib/marketing/diagnostic";
import {track} from "@/lib/analytics/track";
const copy={
 fr:{title:"Où en est votre établissement dans sa transformation numérique ?",intro:"Identifiez vos points forts et vos priorités en 12 questions. Un résultat immédiat, gratuit et sans inscription.",start:"Commencer le diagnostic",privacy:"Vos réponses et votre score restent dans cette page, sans transmission ni stockage. Les événements de consultation sans cookie ne contiennent ni réponses ni score.",method:"Auto-évaluation indicative KLASSCI : six dimensions de même poids, quatre niveaux par question. Ce score ne constitue ni un audit, ni une certification, ni une comparaison avec d’autres établissements.",options:["Pas encore","Partiellement","En place","En place et régulièrement contrôlé"],prev:"Précédent",next:"Suivant",finish:"Voir mes résultats",progress:"Question",result:"Votre diagnostic indicatif",priorities:"Vos premières priorités",strength:"Toutes les dimensions sont au maximum selon vos réponses. Vérifiez-les avec vos équipes et des preuves concrètes.",reset:"Recommencer",demo:"Parler de mes besoins",note:"Vous choisissez de contacter notre équipe. Vos réponses ne sont pas transmises au formulaire.",summary:"Score global",version:"Méthode",resources:"Explorez les solutions adaptées à vos besoins."},
 en:{title:"How far has your institution come in its digital transformation?",intro:"Identify strengths and priorities in 12 questions. Immediate, free results without registration.",start:"Start assessment",privacy:"Your answers and score stay on this page, without transmission or storage. Cookieless usage events do not include answers or scores.",method:"Indicative KLASSCI self-assessment: six equally weighted dimensions, four response levels per question. This is not an audit, certification or comparison with other institutions.",options:["Not yet","Partly","In place","In place and regularly reviewed"],prev:"Previous",next:"Next",finish:"View my results",progress:"Question",result:"Your indicative assessment",priorities:"Your initial priorities",strength:"All dimensions are at their maximum based on your answers. Verify them with your teams and concrete evidence.",reset:"Start again",demo:"Discuss my needs",note:"Contacting our team is optional. Your answers are not sent to the form.",summary:"Overall score",version:"Method",resources:"Explore solutions relevant to your needs."}
} as const;
export function DiagnosticPage({locale}:{locale:"fr"|"en"}){
 const t=copy[locale],nav=useTranslations("nav");
 const [step,setStep]=useState(-1),[answers,setAnswers]=useState<Answers>({}),[open,setOpen]=useState(false);
 const focus=useRef<HTMLHeadingElement>(null);
 const close=useCallback(()=>setOpen(false),[]);
 const result=step===questions.length?evaluateDiagnostic(answers):null;
 const move=(next:number)=>{setStep(next);requestAnimationFrame(()=>focus.current?.focus());};
 const start=()=>{track("diagnostic_start",{locale});move(0);};
 const next=()=>{if(step<0||step>=questions.length||answers[questions[step].id]===undefined)return;if(step===questions.length-1){if(!evaluateDiagnostic(answers))return;track("diagnostic_complete",{locale});}move(step+1);};
 const reset=()=>{setAnswers({});move(-1);};
 const demo=()=>{track("diagnostic_contact_click",{locale});setOpen(true);};
 const primary="inline-flex min-h-11 items-center justify-center gap-2 rounded bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50";
 const current=step>=0&&step<questions.length?questions[step]:null;
 return <>
 <SiteNav logo={<Logo/>} seuilLiens="xl" libelles={{ouvrirMenu:nav("menuOpen"),fermerMenu:nav("menuClose")}} liens={navigationMarketing(locale)} action={({fermerMenu})=><button type="button" onClick={()=>{fermerMenu();demo()}} className={primary}>{locale==="fr"?"Démo":"Demo"}</button>}/>
 <main className="bg-bg pt-20 text-text">
 <section className="container max-w-4xl py-12 md:py-20">
 <p className="font-mono text-xs uppercase tracking-wider text-accent">KLASSCI · {locale==="fr"?"Diagnostic numérique":"Digital readiness"}</p>
 <h1 className="mt-4 font-serif text-[clamp(2.1rem,5vw,3.8rem)] font-light leading-tight [overflow-wrap:anywhere]">{t.title}</h1>
 <p className="mt-4 max-w-2xl text-lg text-text-secondary">{t.intro}</p>
 <div className="ph-no-capture mt-8 min-w-0 rounded-xl border border-border bg-bg-card p-5 shadow-lg md:p-9">
 {step===-1&&<><h2 ref={focus} tabIndex={-1} className="font-serif text-2xl">{locale==="fr"?"Six dimensions à explorer":"Six dimensions to explore"}</h2><div className="mt-5 grid gap-2 sm:grid-cols-2">{dimensions.map(d=><div key={d.id} className="rounded-lg border border-border bg-bg-alt p-3 text-sm font-medium">{d[locale]}</div>)}</div><button data-testid="diagnostic-start" type="button" onClick={start} className={"mt-6 "+primary}>{t.start}<ArrowRight className="h-4 w-4" aria-hidden/></button></>}
 {current&&<><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-medium text-accent">{dimensions.find(d=>d.id===current.dimension)?.[locale]}</p><span className="text-sm text-text-secondary">{t.progress} {step+1}/{questions.length}</span></div><progress aria-label={t.progress} className="mt-3 h-3 w-full accent-accent" max={questions.length} value={step+1}/><h2 ref={focus} tabIndex={-1} className="mt-5 font-serif text-2xl md:text-3xl">{current[locale]}</h2><fieldset className="mt-5 grid gap-3"><legend className="sr-only">{current[locale]}</legend>{t.options.map((label,i)=><label key={i} className={"flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm font-medium "+(answers[current.id]===i?"border-accent bg-bg-alt":"border-border")}><input type="radio" name={current.id} data-testid={"diagnostic-answer-"+i} checked={answers[current.id]===i} onChange={()=>setAnswers(old=>({...old,[current.id]:i as Answer}))} className="h-5 w-5 shrink-0 accent-accent"/>{label}</label>)}</fieldset><div className="mt-6 flex flex-wrap justify-between gap-3"><button data-testid="diagnostic-prev" type="button" onClick={()=>move(step-1)} className="min-h-11 rounded border border-border px-4 text-sm font-semibold">{t.prev}</button><button data-testid="diagnostic-next" type="button" disabled={answers[current.id]===undefined} onClick={next} className={primary}>{step===questions.length-1?t.finish:t.next}</button></div></>}
 {result&&<><h2 ref={focus} tabIndex={-1} className="font-serif text-2xl md:text-3xl">{t.result}</h2><div className="mt-5 rounded-lg border border-border bg-bg-alt p-5"><p className="text-sm font-medium">{t.summary}</p><p data-testid="diagnostic-score" className="mt-2 font-mono text-4xl text-accent">{result.score}/100</p></div><div className="mt-6 space-y-4">{result.scores.map(s=><div key={s.id}><div className="flex justify-between gap-2 text-sm"><span>{dimensions.find(d=>d.id===s.id)?.[locale]}</span><span className="font-mono">{s.score}/100</span></div><progress aria-label={dimensions.find(d=>d.id===s.id)?.[locale]} className="mt-1 h-3 w-full accent-accent" max={100} value={s.score}/></div>)}</div><h3 className="mt-8 font-serif text-2xl">{t.priorities}</h3><div data-testid="diagnostic-priorities" className="mt-3 space-y-3">{result.priorities.length?result.priorities.map(s=><article key={s.id} className="rounded-lg border border-border p-4"><h4 className="font-semibold">{dimensions.find(d=>d.id===s.id)?.[locale]}</h4><p className="mt-2 text-sm text-text-secondary">{dimensions.find(d=>d.id===s.id)?.advice[locale]}</p></article>):<p className="text-sm text-text-secondary">{t.strength}</p>}</div><div className="mt-6 flex flex-wrap gap-3"><button type="button" onClick={demo} data-testid="diagnostic-contact" className={primary}>{t.demo}</button><button type="button" data-testid="diagnostic-reset" onClick={reset} className="min-h-11 rounded border border-border px-4 text-sm font-semibold">{t.reset}</button></div><p className="mt-3 text-sm text-text-secondary">{t.note}</p></>}
 </div>
 <p className="mt-6 text-sm leading-relaxed text-text-secondary">{t.privacy}</p><p className="mt-3 text-sm leading-relaxed text-text-secondary">{t.method} · {t.version} {version}</p>
 </section>
 </main><UniverseContactDialog open={open} onClose={close}/><Footer/>
 </>;
}
