"use client";

import {useRef,useState} from "react";
import {gsap} from "gsap";
import {useGSAP} from "@gsap/react";
import {Link} from "@/i18n/navigation";
import ArrowLeft from "lucide-react/dist/esm/icons/arrow-left";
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
  fr:{title:"Une séance se prépare, se partage, se poursuit.",note:"Exemple de parcours Wewr · données illustratives",items:[["Établissement","Organiser la séance","Préparer un espace de cours en ligne pour l’équipe."],["Enseignant","Partager les supports","Mettre à disposition les ressources de la leçon."],["Étudiant","Participer et apprendre","Retrouver la séance et les ressources associées."],["Enseignant","Accompagner","Explorer le suivi des activités et les prochaines étapes du cours."]]},
  en:{title:"Prepare, share and continue a lesson.",note:"Wewr learning pathway · illustrative data",items:[["Institution","Organise the session","Prepare an online classroom space for the team."],["Teacher","Share resources","Make lesson materials available."],["Student","Participate and learn","Find the session and associated resources."],["Teacher","Support progress","Explore activity tracking and next learning steps."]]}
 }
} as const;


type Artifact="record"|"schedule"|"credits"|"overview"|"admissions"|"cohort"|"invoice"|"promotions"|"attendance"|"assessment"|"school-record"|"school-overview"|"classroom"|"resources"|"lesson"|"activity";

const identity={
 universite:{label:"Université · LMD",enLabel:"University · LMD",background:"#EFF4FC",ink:"#102E56",stage:"#102E56",light:"#B7D7FF",signal:"#FBB86D",visuals:["record","schedule","credits","overview"]},
 "grande-ecole":{label:"Grande École · BTS",enLabel:"Grande École · BTS",background:"#FFF4E6",ink:"#102E56",stage:"#152944",light:"#FFD6AE",signal:"#FFAE5D",visuals:["admissions","cohort","invoice","promotions"]},
 college:{label:"Collège & Lycée",enLabel:"Secondary school",background:"#E8F3FD",ink:"#113C78",stage:"#06449F",light:"#D3E7FF",signal:"#F9C577",visuals:["attendance","assessment","school-record","school-overview"]},
 lms:{label:"Wewr · KLASSCI Learn",enLabel:"Wewr · KLASSCI Learn",background:"#FBF5E9",ink:"#271B36",stage:"#271B36",light:"#FBF5E9",signal:"#FFC665",visuals:["classroom","resources","lesson","activity"]},
} satisfies Record<Edition,{label:string;enLabel:string;background:string;ink:string;stage:string;light:string;signal:string;visuals:Artifact[]}>;

const artCaptions:Record<Artifact,{fr:[string,string,string];en:[string,string,string]}>={
 record:{fr:["Dossier","Parcours LMD","Réinscription"],en:["Record","LMD pathway","Re-enrolment"]},
 schedule:{fr:["Planning","Évaluation","Notes"],en:["Schedule","Assessment","Grades"]},
 credits:{fr:["Résultats","Crédits","Décision"],en:["Results","Credits","Decision"]},
 overview:{fr:["Effectifs","Recettes","Situation académique"],en:["Enrolments","Revenue","Academic status"]},
 admissions:{fr:["Candidature","Dossier","Filière"],en:["Application","Record","Programme"]},
 cohort:{fr:["Classe BTS","Matières","Résultats"],en:["BTS class","Subjects","Results"]},
 invoice:{fr:["Frais attendus","Paiements","Solde"],en:["Fees due","Payments","Balance"]},
 promotions:{fr:["Promotions","Effectifs","Résultats"],en:["Cohorts","Enrolments","Results"]},
 attendance:{fr:["Appel","Présences","Absences"],en:["Roll call","Attendance","Absences"]},
 assessment:{fr:["Matières","Évaluations","Résultats"],en:["Subjects","Assessments","Results"]},
 "school-record":{fr:["Élève","Dossier","Frais"],en:["Pupil","Record","Fees"]},
 "school-overview":{fr:["Vie scolaire","Suivi","Organisation"],en:["School life","Follow-up","Organisation"]},
 classroom:{fr:["Séance","Espace de cours","Équipe"],en:["Session","Classroom","Team"]},
 resources:{fr:["Préparation","Supports","Leçon"],en:["Preparation","Materials","Lesson"]},
 lesson:{fr:["Étudiant","Cours en ligne","Ressources"],en:["Student","Online lesson","Resources"]},
 activity:{fr:["Activités","Suivi","Étapes suivantes"],en:["Activities","Progress","Next steps"]},
};

function Lines({x,y,width=96}:{x:number;y:number;width?:number}){
 return <g stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity=".42"><path d={`M${x} ${y}h${width}`}/><path d={`M${x} ${y+20}h${width*.72}`}/><path d={`M${x} ${y+40}h${width*.9}`}/></g>;
}

function DocumentArt({children}:{children:React.ReactNode}){
 return <g><rect x="108" y="55" width="200" height="252" rx="15" fill="currentColor" opacity=".14" transform="rotate(-11 208 181)"/><rect x="124" y="41" width="200" height="252" rx="15" fill="currentColor" opacity=".23" transform="rotate(7 224 167)"/><path d="M147 28h128l37 37v207a14 14 0 0 1-14 14H147a14 14 0 0 1-14-14V42a14 14 0 0 1 14-14Z" fill="#fff"/><path d="M275 28v37h37" fill="currentColor" opacity=".28"/>{children}</g>;
}

function GridArt({calendar=false,attendance=false}:{calendar?:boolean;attendance?:boolean}){
 return <g transform="translate(54 48)"><rect width="312" height="226" rx="20" fill="#fff"/><rect x="25" y="25" width="104" height="10" rx="5" fill="currentColor" opacity=".8"/><path d="M25 55h262" stroke="currentColor" opacity=".18" strokeWidth="2"/>{Array.from({length:calendar?4:3},(_,row)=><g key={row}>{Array.from({length:calendar?6:4},(_,column)=><rect key={column} x={25+column*(calendar?45:67)} y={75+row*(calendar?34:43)} width={calendar?35:53} height={calendar?24:31} rx="5" fill={(attendance&&column===0)||(calendar&&(row+column)%3===0)? "var(--journey-signal)":"currentColor"} opacity={(attendance&&column===0)||(calendar&&(row+column)%3===0)?".95":String(.12+((row*2+column)%4)*.14)}/>)}</g>)}{attendance&&[0,1,2].map((i)=><path key={i} d={`M34 ${90+i*43}l7 7 13-15`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>)}</g>;
}

function RosterArt({school=false,promotion=false}:{school?:boolean;promotion?:boolean}){
 return <g>{[0,1,2].map(i=><g key={i} transform={`translate(${62+i*24} ${46+i*75})`}><rect width="248" height="62" rx="15" fill={i===1?"var(--journey-signal)":"#fff"}/>{promotion?<rect x="20" y="17" width="28" height="28" rx="5" fill="currentColor" opacity=".8"/>:<><circle cx="34" cy="31" r="20" fill="currentColor" opacity=".16"/><circle cx="34" cy="26" r="6" fill="currentColor" opacity=".8"/><path d="M23 40c2-11 20-11 22 0" fill="currentColor" opacity=".8"/></>}<path d="M71 24h91M71 40h67" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" opacity=".54"/>{school?<path d="M208 29l8 8 13-14" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round"/>:<rect x="202" y="19" width="25" height="25" rx="5" fill="currentColor" opacity=".21"/>}</g>)}</g>;
}

function DashboardArt({school=false}:{school?:boolean}){
 return <g transform="translate(52 46)"><rect width="316" height="232" rx="20" fill="#fff"/><path d="M26 25h102" stroke="currentColor" strokeWidth="8" strokeLinecap="round" opacity=".75"/><rect x="26" y="49" width="125" height="63" rx="10" fill="currentColor" opacity=".12"/><rect x="164" y="49" width="126" height="63" rx="10" fill="var(--journey-signal)"/><path d="M40 67h61m-61 17h37M178 67h61m-61 17h37" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity=".55"/><path d="M26 205H290" stroke="currentColor" strokeWidth="2" opacity=".26"/>{school?<><path d="M28 183l51-27 48 18 49-32 56 20 57-31" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/><circle cx="289" cy="132" r="8" fill="var(--journey-signal)"/></>:Array.from({length:6},(_,i)=><rect key={i} x={37+i*44} y={202-[28,49,39,65,54,76][i]} width="24" height={[28,49,39,65,54,76][i]} rx="4" fill={i===5?"var(--journey-signal)":"currentColor"} opacity={i===5?1:.34}/>)}</g>;
}

function VideoArt({lesson=false}:{lesson?:boolean}){
 return <g><rect x="43" y="56" width="334" height="196" rx="18" fill="#fff"/><rect x="63" y="76" width="230" height="153" rx="9" fill="currentColor" opacity=".91"/><circle cx="178" cy="153" r="37" fill="var(--journey-signal)"/><path d="m168 136 28 17-28 17Z" fill="currentColor"/><rect x="309" y="76" width="48" height="46" rx="6" fill="currentColor" opacity=".2"/><rect x="309" y="130" width="48" height="46" rx="6" fill="currentColor" opacity=".38"/><rect x="309" y="183" width="48" height="46" rx="6" fill="currentColor" opacity=".2"/>{lesson&&<g transform="translate(260 204)"><rect width="132" height="71" rx="12" fill="var(--journey-signal)"/><path d="M16 21h33m-33 15h95m-95 15h65" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity=".7"/></g>}<path d="M168 252v24m84-24v24m-112 0h140" stroke="#fff" strokeWidth="10" strokeLinecap="round"/></g>;
}

function JourneyIllustration({kind,locale}:{kind:Artifact;locale:"fr"|"en"}){
 const captions=artCaptions[kind][locale];
 return <figure className="relative min-w-0">
   <svg aria-hidden="true" viewBox="0 0 420 316" className="mx-auto block w-full max-w-[25rem] overflow-visible text-[color:var(--journey-stage)]">
    <circle cx="210" cy="158" r="142" fill="white" opacity=".07"/>
    <circle cx="210" cy="158" r="156" fill="none" stroke="white" strokeDasharray="3 10" opacity=".28"/>
    {kind==="record"||kind==="admissions"||kind==="school-record"?<DocumentArt><circle cx="174" cy="97" r="24" fill="currentColor" opacity=".16"/><circle cx="174" cy="90" r="8" fill="currentColor" opacity=".8"/><path d="M159 110c0-15 30-15 30 0" fill="currentColor" opacity=".8"/><Lines x={211} y={88} width={73}/><Lines x={155} y={165} width={130}/><rect x="152" y="241" width="136" height="20" rx="7" fill="var(--journey-signal)"/></DocumentArt>:
    kind==="credits"||kind==="assessment"||kind==="invoice"||kind==="activity"?<DocumentArt>{kind==="invoice"?<><path d="M152 75h92" stroke="currentColor" strokeWidth="10" strokeLinecap="round"/><Lines x={155} y={111} width={130}/><path d="M155 183h134" stroke="currentColor" strokeWidth="2" opacity=".35"/><Lines x={155} y={207} width={126}/><circle cx="291" cy="254" r="33" fill="var(--journey-signal)"/><path d="m275 254 10 10 20-21" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></>:<><rect x="155" y="75" width="116" height="12" rx="6" fill="currentColor" opacity=".7"/>{[0,1,2].map(i=><g key={i} transform={`translate(155 ${111+i*47})`}><rect width="23" height="23" rx="6" fill="var(--journey-signal)"/><path d="m5 11 5 5 9-10" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><path d="M36 8h94M36 18h60" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity=".42"/></g>)}<rect x="155" y="256" width="132" height="8" rx="4" fill="currentColor" opacity=".15"/><rect x="155" y="256" width={kind==="activity"?81:108} height="8" rx="4" fill="var(--journey-signal)"/></>}</DocumentArt>:
    kind==="schedule"?<GridArt calendar/>:
    kind==="attendance"?<GridArt attendance/>:
    kind==="cohort"||kind==="promotions"?<RosterArt promotion={kind==="promotions"}/>:
    kind==="overview"||kind==="school-overview"?<DashboardArt school={kind==="school-overview"}/>:
    kind==="classroom"||kind==="lesson"?<VideoArt lesson={kind==="lesson"}/>:<g><rect x="88" y="57" width="200" height="235" rx="12" fill="currentColor" opacity=".3" transform="rotate(-12 188 170)"/><rect x="134" y="33" width="197" height="235" rx="14" fill="#fff" transform="rotate(11 232 150)"/><path d="M85 94c47-16 84-16 125 10 41-26 78-26 125-10v167c-48-15-90-14-125 7-35-21-77-22-125-7Z" fill="#fff" stroke="var(--journey-stage)" strokeWidth="6" strokeLinejoin="round"/><path d="M210 104v164" stroke="currentColor" strokeWidth="5" opacity=".7"/><Lines x={110} y={140} width={74}/><Lines x={232} y={140} width={77}/><rect x="232" y="208" width="76" height="20" rx="6" fill="var(--journey-signal)"/></g>}
    <circle cx="57" cy="214" r="7" fill="var(--journey-signal)"/><circle cx="357" cy="88" r="4" fill="white"/><circle cx="333" cy="278" r="5" fill="var(--journey-signal)"/>
   </svg>
   <figcaption className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 px-1 text-center text-xs font-semibold sm:text-sm">
    {captions.map((caption,i)=><span key={caption} className="inline-flex items-center gap-2"><span className="rounded-full border border-white/25 bg-white/10 px-3 py-2 text-white">{caption}</span>{i<2&&<ArrowRight aria-hidden="true" className="size-3.5 text-[color:var(--journey-light)]"/>}</span>)}
   </figcaption>
 </figure>;
}

export function InstitutionJourney({edition,locale}:{edition:Edition;locale:"fr"|"en"}){
 const root=useRef<HTMLElement>(null);
 const [chosen,setChosen]=useState(0);
 const t=examples[edition][locale],theme=identity[edition],item=t.items[chosen];
 const french=locale==="fr";
 const styles={
  "--journey-background":theme.background,
  "--journey-ink":theme.ink,
  "--journey-stage":theme.stage,
  "--journey-light":theme.light,
  "--journey-signal":theme.signal,
 } as React.CSSProperties;

 useGSAP(()=>{
  if(!root.current||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  gsap.fromTo("[data-journey-reveal]",{y:10},{y:0,duration:.34,ease:"power2.out",clearProps:"transform"});
 },{scope:root,dependencies:[chosen],revertOnUpdate:true});

 return <section ref={root} data-testid={`institution-journey-${edition}`} style={styles} className="border-y border-black/10 bg-[color:var(--journey-background)] py-14 text-[color:var(--journey-ink)] md:py-20">
  <div className="container">
   <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
    <div className="min-w-0">
     <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em]" style={{color:theme.ink}}><span className="size-2 rounded-full bg-[color:var(--journey-ink)]"/>{french?"Le parcours":"The journey"} · {french?theme.label:theme.enLabel}</p>
     <h2 data-gsap-title className="leading-display max-w-[22ch] font-sans text-[clamp(2.25rem,4.2vw,4.4rem)] font-semibold tracking-[-.04em]" style={{color:theme.ink}}>{t.title}</h2>
    </div>
    <p className="max-w-[32ch] text-sm leading-relaxed" style={{color:theme.ink}}>{t.note}</p>
   </header>
   <div className="overflow-hidden rounded-[1.6rem] bg-[color:var(--journey-stage)] text-white shadow-[0_24px_60px_-22px_#10233f55]">
    <div className="grid grid-cols-2 gap-0 border-b border-white/20 sm:grid-cols-4" role="group" aria-label={french?"Explorer les étapes du parcours":"Explore journey stages"}>
     {t.items.map(([role,title],i)=><button key={i} type="button" data-testid={`journey-role-${i}`} aria-pressed={i===chosen} onClick={()=>setChosen(i)} className={"relative min-h-[5rem] min-w-0 border-b border-r border-white/[.15] px-3 py-3 text-left transition-colors focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-white sm:min-h-[6rem] sm:px-5 md:px-7 "+(i===chosen?"bg-white/[.15]":"hover:bg-white/10")}>
      <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.1em] text-[color:var(--journey-light)]"><span>0{i+1}</span><span className="min-w-0 break-words">{role}</span></span>
      <span className="mt-2 block text-sm font-semibold leading-snug text-white [overflow-wrap:anywhere] md:text-base">{title}</span>
      <span aria-hidden="true" className={"absolute bottom-0 left-0 h-[3px] bg-[color:var(--journey-signal)] transition-[width] duration-300 motion-reduce:transition-none "+(i===chosen?"w-full":"w-0")}/>
     </button>)}
    </div>
    <div data-journey-panel aria-live="polite" aria-atomic="true" className="relative isolate grid min-w-0 gap-6 px-5 pb-7 pt-7 sm:px-8 md:px-12 md:py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-8">
     <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -left-24 -z-10 size-[clamp(19rem,46vw,42rem)] rounded-full border-[clamp(2rem,4.5vw,5rem)] border-white/[.055]"><div className="m-[12%] aspect-square rounded-full border border-white/[.13]"/></div>
     <div data-journey-reveal className="min-w-0">
      <p className="text-xs font-bold uppercase tracking-[.14em] text-[color:var(--journey-light)]">{french?"Étape":"Step"} 0{chosen+1} / 0{t.items.length} · {item[0]}</p>
      <h3 className="leading-display mt-4 max-w-[19ch] font-sans text-[clamp(2rem,4vw,3.65rem)] font-semibold tracking-[-.04em]" style={{color:"#fff"}}>{item[1]}</h3>
      <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-white/[.85] sm:text-lg">{item[2]}</p>
     </div>
     <div data-journey-reveal className="min-w-0"><JourneyIllustration kind={theme.visuals[chosen]} locale={locale}/></div>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/20 px-5 py-4 sm:px-8 md:px-12">
     <Link href="/demonstration" className="inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-white underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{french?"Parler de votre situation":"Discuss your situation"}<ArrowRight className="size-4" aria-hidden/></Link>
     <div className="flex items-center gap-2" role="group" aria-label={french?"Étape précédente ou suivante":"Previous or next stage"}>
      <button type="button" disabled={chosen===0} onClick={()=>setChosen(i=>Math.max(0,i-1))} aria-label={french?"Étape précédente":"Previous stage"} className="grid size-11 place-items-center rounded-full border border-white/[.35] text-white transition-colors hover:bg-white/[.15] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-40"><ArrowLeft className="size-5" aria-hidden/></button>
      <button type="button" disabled={chosen===t.items.length-1} onClick={()=>setChosen(i=>Math.min(t.items.length-1,i+1))} aria-label={french?"Étape suivante":"Next stage"} className="grid size-11 place-items-center rounded-full border border-white/[.35] text-white transition-colors hover:bg-white/[.15] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-40"><ArrowRight className="size-5" aria-hidden/></button>
     </div>
    </div>
   </div>
  </div>
 </section>;
}
