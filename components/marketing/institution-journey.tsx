"use client";
import {useState,useRef} from "react";
import {gsap} from "gsap";
import {useGSAP} from "@gsap/react";
import {Link} from "@/i18n/navigation";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
gsap.registerPlugin(useGSAP);
type Edition="universite"|"grande-ecole"|"college"|"lms";
const examples={
 universite:{
  fr:{title:"Une journée dans votre université.",note:"Parcours illustratif · selon le paramétrage de votre établissement",items:[["Scolarité","Réinscriptions","Retrouvez le dossier d’un étudiant, son parcours et les éléments nécessaires pour le suivi."],["Enseignant","Séance et résultats","Consultez le planning, suivez les évaluations et préparez les notes selon le système LMD."],["Jury","Délibération","Consultez les résultats, les crédits et les décisions du jury dans le parcours autorisé."],["Direction","Pilotage","Retrouvez les informations utiles à la décision : effectifs, recettes et situation académique."]]},
  en:{title:"A day in your university.",note:"Illustrative workflow · depends on institutional configuration",items:[["Academic office","Re-enrolment","Find a student's record, pathway and the information needed for follow-up."],["Teacher","Classes and results","Consult schedules, assessments and prepare grades under the LMD system."],["Exam board","Deliberation","Consult results, credits and decisions within the authorised workflow."],["Leadership","Oversight","Find information for decisions: enrolments, revenue and academic status."]]}
 },
 "grande-ecole":{
  fr:{title:"Du premier dossier au résultat du BTS.",note:"Exemple de parcours · selon le paramétrage de votre école",items:[["Admission","Dossiers d’inscription","Organisez les dossiers entrants et les informations de la filière."],["Scolarité","Promotion BTS","Suivez l’affectation en classe, les matières et les résultats."],["Comptabilité","Situation financière","Vérifiez les paiements, les soldes et les frais attendus par étudiant."],["Direction","Suivi de promotion","Consultez les effectifs et les résultats pour accompagner les équipes."]]},
  en:{title:"From the first record to the BTS result.",note:"Illustrative workflow · depends on school configuration",items:[["Admissions","Enrolment records","Organise incoming records and programme details."],["Academic office","BTS cohort","Track class placement, subjects and results."],["Accounting","Financial status","Check payments, balances and fees due by student."],["Leadership","Cohort oversight","Consult enrolments and results to support your teams."]]}
 },
 college:{
  fr:{title:"Une journée, de la vie scolaire à la famille.",note:"Parcours illustratif · fonctionnalités selon l’établissement",items:[["Vie scolaire","Présences","Consultez le suivi des présences et identifiez les absences."],["Enseignant","Évaluation","Renseignez les évaluations et suivez les résultats de la classe."],["Administration","Dossiers et frais","Organisez les informations de l’élève et le suivi des frais."],["Responsable","Indicateurs","Retrouvez les informations utiles à l’organisation et au suivi scolaire."]]},
  en:{title:"A day in school, from attendance to oversight.",note:"Illustrative workflow · depends on school configuration",items:[["School office","Attendance","Consult attendance and identify absences."],["Teacher","Assessment","Enter assessments and track class results."],["Administration","Records and fees","Organise student records and fee follow-up."],["Leadership","Indicators","Find information for school organisation and oversight."]]}
 },
 lms:{
  fr:{title:"Une séance se prépare, se partage, se poursuit.",note:"Scénario conceptuel KLASSCI Learn · produit en développement",items:[["Établissement","Organiser la séance","Préparer un espace de cours en ligne pour l’équipe."],["Enseignant","Partager les supports","Mettre à disposition les ressources de la leçon."],["Étudiant","Participer et apprendre","Retrouver la séance et les ressources associées."],["Enseignant","Accompagner","Explorer le suivi des activités et les prochaines étapes du cours."]]},
  en:{title:"Prepare, share and continue a lesson.",note:"KLASSCI Learn concept · product in development",items:[["Institution","Organise the session","Prepare an online classroom space for the team."],["Teacher","Share resources","Make lesson materials available."],["Student","Participate and learn","Find the session and associated resources."],["Teacher","Support progress","Explore activity tracking and next learning steps."]]}
 }
} as const;
export function InstitutionJourney({edition,locale}:{edition:Edition;locale:"fr"|"en"}){
 const root=useRef<HTMLElement>(null),[chosen,setChosen]=useState(0),t=examples[edition][locale],item=t.items[chosen];
 useGSAP(()=>{if(!root.current||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;gsap.fromTo("[data-journey-panel]",{y:14,opacity:.7},{y:0,opacity:1,duration:.43,ease:"power3.out",clearProps:"transform,opacity"})},{scope:root,dependencies:[chosen],revertOnUpdate:true});
 return <section ref={root} data-testid={`institution-journey-${edition}`} className="border-y border-[#dce6f3] bg-[#f0f5ff] py-14 text-[#101c35] md:py-20">
  <div className="container">
   <div className="grid gap-4 lg:grid-cols-[1.2fr_.8fr] lg:items-end"><h2 data-gsap-title className="max-w-[20ch] font-sans text-[clamp(2.25rem,4.2vw,4.4rem)] font-semibold leading-tight tracking-tight" style={{color:"#101c35"}}>{t.title}</h2><p className="text-sm leading-relaxed" style={{color:"#40536f"}}>{t.note}</p></div>
   <div className="mt-8 grid min-w-0 gap-5 lg:grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)]">
    <div className="grid grid-cols-2 gap-2 lg:grid-cols-1" role="group" aria-label={locale==="fr"?"Explorer les rôles":"Explore roles"}>{t.items.map(([role],i)=><button type="button" data-testid={`journey-role-${i}`} aria-pressed={i===chosen} onClick={()=>setChosen(i)} className={"flex min-h-14 min-w-0 items-center justify-between gap-2 rounded-xl border p-3 text-left text-sm font-semibold transition-colors sm:p-4 "+(i===chosen?"border-[#0453cb] bg-[#0453cb] text-white":"border-[#bfd1e8] bg-white text-[#10233f] hover:border-[#0453cb]")} key={role}><span>0{i+1} · {role}</span><ArrowRight className="size-4 shrink-0" aria-hidden/></button>)}</div>
    <div className="relative isolate min-w-0 overflow-hidden rounded-2xl border border-[#d0dfef] bg-white p-5 sm:p-8"><span aria-hidden className="absolute -right-14 -top-20 -z-10 size-56 rounded-full border-[1.75rem] border-[#e7efff]"/><div data-journey-panel aria-live="polite"><p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0453cb]">0{chosen+1} · {item[0]}</p><h3 className="mt-4 text-[clamp(1.65rem,3.2vw,2.8rem)] font-semibold tracking-tight" style={{color:"#10233f"}}>{item[1]}</h3><p className="mt-4 max-w-xl leading-relaxed" style={{color:"#40536f"}}>{item[2]}</p><div className="mt-6 h-1 max-w-[12rem] rounded-full bg-[#dbe7f7]" aria-hidden><div className="h-full rounded-full bg-[#f58220] transition-[width] motion-reduce:transition-none" style={{width:`${(chosen+1)*25}%`}}/></div><Link href="/demonstration" className="mt-5 inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-[#0453cb] hover:underline">{locale==="fr"?"Parler de votre situation":"Discuss your situation"}<ArrowRight className="size-4" aria-hidden/></Link></div></div>
   </div>
  </div>
 </section>
}
