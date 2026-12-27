"use client";

import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import Check from "lucide-react/dist/esm/icons/check";
import ChevronDown from "lucide-react/dist/esm/icons/chevron-down";
import {MarketingNav} from "@/components/marketing/marketing-nav";
import {Footer} from "@/components/sections/footer";
import {StoryProofGallery} from "@/components/universe/story-proof-gallery";
import {solutions,solutionKeys,solutionPath,type SolutionKey} from "@/lib/marketing/solutions";
import {Link} from "@/i18n/navigation";
import {track} from "@/lib/analytics/track";

const editorial={
 finance:{
  fr:{
   headline:"Savez-vous ce qui a été encaissé, sans refaire les comptes ?",
   marker:"Le paiement, du guichet à la direction",
   points:["Le reçu est introuvable.","Le solde doit être recalculé.","La direction attend son rapport."],
   diagnosis:"Partons d’un paiement réel.",
   explanation:"Montrez-nous comment un paiement est enregistré, validé et rapproché du solde de l’étudiant. Nous identifions ensemble les endroits où l’information se perd ou se répète.",
   workflow:"Du paiement à la décision.",
   visualHeading:"Une situation financière lisible.",
   visualIntro:"Explorez ce qui distingue les sommes attendues, les règlements et les échéances. Ouvrez les captures de démonstration pour observer l’interface réelle.",
   priorities:["Identifiez l’encaissement","Consultez les échéances","Préparez les décisions"],
  },
  en:{
   headline:"Can you tell what has been collected without rebuilding the accounts?",
   marker:"From the cash desk to leadership",
   points:["The receipt cannot be found.","The balance must be recalculated.","Leadership is waiting for a report."],
   diagnosis:"Start with a real payment.",
   explanation:"Show us how a payment is recorded, validated and reconciled with a student's balance. Together, we identify where information gets lost or repeated.",
   workflow:"From payment to decision.",
   visualHeading:"A financial picture you can read.",
   visualIntro:"Explore the distinction between amounts due, payments and instalments. Open the demonstration captures to see the real interface.",
   priorities:["Identify the payment","Review instalments","Prepare decisions"],
  },
 },
 scolarite:{
  fr:{
   headline:"Et si le jury commençait avec des dossiers déjà vérifiés ?",
   marker:"De la classe au jury",
   points:["Une note doit être retrouvée.","Les listes ne concordent pas.","Le jury doit encore vérifier."],
   diagnosis:"Suivons une note, de sa saisie à la décision.",
   explanation:"Ensemble, nous examinons les évaluations, les contrôles avant publication et les règles de vos filières. Les parcours BTS et LMD n’imposent pas les mêmes étapes.",
   workflow:"Une chaîne académique, trois responsabilités.",
   visualHeading:"Du résultat au procès-verbal.",
   visualIntro:"Explorez les résultats, la délibération et le traitement d’une contestation. Chaque aperçu est illustratif ; les captures anonymisées montrent la vraie interface.",
   priorities:["Enseigner et évaluer","Vérifier les dossiers","Préparer le jury"],
  },
  en:{
   headline:"What if the examination board began with records already checked?",
   marker:"From the classroom to the examination board",
   points:["A grade needs to be retrieved.","The lists do not agree.","The board still needs to verify records."],
   diagnosis:"Follow a grade from entry to decision.",
   explanation:"Together, we review assessments, publication checks and your programme rules. BTS and LMD programmes do not require the same steps.",
   workflow:"One academic chain, three responsibilities.",
   visualHeading:"From results to examination minutes.",
   visualIntro:"Explore results, deliberation and appeals. Each preview is illustrative; anonymised captures show the actual interface.",
   priorities:["Teach and assess","Verify academic records","Prepare the examination board"],
  },
 },
 gouvernance:{
  fr:{
   headline:"Qui peut consulter, modifier et valider dans votre établissement ?",
   marker:"Responsabilités et traçabilité",
   points:["Un compte est partagé.","Un accès est trop large.","Une modification doit être expliquée."],
   diagnosis:"Dessinons les responsabilités avant les accès.",
   explanation:"Nous examinons avec vous les missions de chaque service, les validations et les informations dont la direction a besoin. Le périmètre des accès se construit sur votre organisation.",
   workflow:"Les bons accès, au bon niveau.",
   visualHeading:"Des décisions qui laissent une trace.",
   visualIntro:"Explorez l’historique d’une modification et les autorisations par rôle. Les valeurs de démonstration n’appartiennent pas à des dossiers réels.",
   priorities:["Définir les rôles","Vérifier le périmètre","Consulter les traces"],
  },
  en:{
   headline:"Who can view, edit and approve in your institution?",
   marker:"Responsibilities and traceability",
   points:["An account is shared.","Access is too broad.","A change needs to be explained."],
   diagnosis:"Map responsibilities before granting access.",
   explanation:"We examine the responsibilities of each department, its approval steps and leadership's information needs. Access boundaries are built around your organisation.",
   workflow:"The right access, at the right level.",
   visualHeading:"Decisions that leave a trace.",
   visualIntro:"Explore a change history and role permissions. Demonstration values are not taken from real student records.",
   priorities:["Define roles","Review access boundaries","Review audit records"],
  },
 },
} as const;

const palette={
 finance:{
  hero:"bg-[#063c8f] text-white",
  bg:"bg-[radial-gradient(ellipse_at_92%_12%,#3e81de_0%,#0a469f_40%,#062850_77%)]",
  panel:"rounded-[2rem] border border-white/20 bg-[#dceafb] p-3 shadow-[0_30px_75px_#031a4a50] sm:p-7",
  line:"#94c1ff",
  signal:"#ffc18a",
  heading:"#ffffff",
  muted:"#e4efff",
  CTA:"bg-white text-[#0340a0] hover:bg-[#edf4ff]",
  proofBg:"bg-[#e8f2ff]",
 },
 scolarite:{
  hero:"bg-[#fff6e8] text-[#10233f]",
  bg:"bg-[radial-gradient(ellipse_at_85%_25%,#f8ddaf_0%,#fff4e4_40%,#fbfcff_90%)]",
  panel:"relative rounded-b-[2rem] rounded-tr-[2rem] border border-[#e8c99b] bg-[#f8e5c6] p-3 shadow-[0_25px_65px_#98652b1f] sm:p-7",
  line:"#d47a24",
  signal:"#9c470a",
  heading:"#10233f",
  muted:"#40536f",
  CTA:"bg-[#0453cb] text-white hover:bg-[#0340a0]",
  proofBg:"bg-[#fdf4e8]",
 },
 gouvernance:{
  hero:"bg-[#081b3d] text-white",
  bg:"bg-[radial-gradient(ellipse_at_75%_10%,#163766_0%,#081b3d_52%,#071933_100%)]",
  panel:"rounded-[2rem] border border-[#557cae] bg-[#102b56] p-3 shadow-[0_25px_65px_#03112890] sm:p-7",
  line:"#7ba9e9",
  signal:"#ffc18a",
  heading:"#ffffff",
  muted:"#dce8fb",
  CTA:"bg-white text-[#0340a0] hover:bg-[#edf4ff]",
  proofBg:"bg-[#081b3d]",
 },
} as const;

export function SolutionPage({solution,locale}:{solution:SolutionKey;locale:"fr"|"en"}){
 const en=locale==="en",t=solutions[solution][locale],e=editorial[solution][locale],theme=palette[solution];
 const dark=solution==="gouvernance";
 const demo=()=>track("solution_demo_click",{solution,locale});
 const cta=en?"Request a free consultation":"Demander un diagnostic gratuit";
 return <>
 <MarketingNav locale={locale}/>
 <main data-solution-page={solution} className="bg-bg pt-20 text-text">
   <section data-testid="solution-hero" data-solution-theme={solution} className={"relative isolate overflow-hidden "+theme.hero+" "+theme.bg}>
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {solution==="finance"?<>
       <div className="absolute -right-16 -top-40 size-[35rem] rounded-full border-[4rem] border-white/[.06]"/>
       <div className="absolute bottom-0 right-[6%] flex h-48 items-end gap-3 opacity-25">{[31,54,42,82,63,100].map((h,i)=><span key={i} className="w-6 rounded-t bg-white/80" style={{height:h+"%"}}/>)}</div>
      </>:solution==="scolarite"?<>
       <div className="absolute right-[8%] top-[10%] h-[85%] w-[45%] -rotate-6 rounded-[2rem] border border-[#efcb94] bg-[#f6b95d]/15"/>
       <div className="absolute bottom-0 left-0 top-0 w-1.5 bg-[#f58220]"/>
      </>:<>
       <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(#6c9ee91a_1px,transparent_1px),linear-gradient(90deg,#6c9ee91a_1px,transparent_1px)] [background-size:40px_40px]"/>
       <div className="absolute -right-24 -top-40 size-[40rem] rounded-full border border-[#6c9ee933]"/>
       <div className="absolute -right-10 -top-24 size-[30rem] rounded-full border border-[#6c9ee933]"/>
      </>}
    </div>
    <div className="mx-auto grid max-w-[92rem] items-center gap-10 px-5 py-12 sm:px-8 md:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] lg:gap-14 lg:px-12 lg:py-24">
      <div className="min-w-0">
       <div className="flex items-center gap-2.5" style={{color:theme.signal}}><span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#f58220]"/><p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{color:theme.signal}}>{t.label} · {en?"Higher education":"Enseignement supérieur"}</p></div>
       <h1 className="leading-display mt-5 max-w-[19ch] text-[clamp(2.4rem,5.1vw,5.3rem)] font-semibold tracking-[-.047em] [overflow-wrap:anywhere]" style={{color:theme.heading}}>{e.headline}</h1>
       <p className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg" style={{color:theme.muted}}>{t.intro}</p>
       <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link data-testid="solution-demo" href="/demonstration" onClick={demo} className={"inline-flex min-h-14 items-center gap-4 rounded-full px-5 py-3 text-sm font-semibold shadow-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:px-6 "+theme.CTA}>{cta}<ArrowRight className="size-5 shrink-0" aria-hidden/></Link>
        <a href="#interface" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-1 underline-offset-4" style={{color:theme.heading}}><span>{en?"Explore the interface":"Explorer l’interface"}</span><ChevronDown className="size-4 shrink-0" aria-hidden/></a>
       </div>
      </div>
      <div className="min-w-0" data-gsap-stage>
       <div className={theme.panel} data-testid="solution-hero-image" data-gsap-scrub="scale">
        <div className="relative min-w-0">
         <div className="mb-4 flex min-w-0 items-start justify-between gap-2 px-1">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[.13em]" style={{color:dark?"#a9c8f2":"#345680"}}>{e.marker}</span>
          <span aria-hidden className="mt-1 flex shrink-0 gap-1.5"><i className="size-2 rounded-full bg-[#f58220]"/><i className="size-2 rounded-full bg-[#a6bee0]"/><i className="size-2 rounded-full bg-[#a6bee0]"/></span>
         </div>
         <StoryProofGallery mode="hero" story={solution} locale={locale}/>
        </div>
        <div className={"mt-2 grid grid-cols-1 gap-2 rounded-xl border px-3 py-3 sm:grid-cols-3 sm:px-4 "+(dark?"border-[#41678e] bg-[#0b2144]":"border-[#b9cce5] bg-white/65")}>
         {e.priorities.map((label,i)=><div key={label} className="flex min-w-0 items-center gap-2 text-[11px] font-semibold leading-snug" style={{color:dark?"#e3efff":"#183c68"}}><span className={"grid h-6 w-6 shrink-0 place-items-center rounded-full "+(i===0?"bg-[#f58220] text-[#081b3d]":dark?"bg-[#244a80] text-white":"bg-[#e5efff] text-[#0340a0]")}><Check className="size-3.5" aria-hidden/></span>{label}</div>)}
        </div>
       </div>
      </div>
    </div>
   </section>

   <section data-testid="solution-realities" className="border-b border-[#dbe5f3] bg-white py-14 text-[#10233f] md:py-20">
    <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-12">
     <div className="grid gap-6 lg:grid-cols-[1fr_.72fr] lg:items-end">
      <div><p style={{color:"#0453cb"}} className="font-mono text-xs font-semibold uppercase tracking-widest">{en?"The situation today":"Votre situation aujourd’hui"}</p><h2 data-gsap-title className="leading-display mt-4 max-w-[25ch] text-[clamp(2.05rem,4vw,3.8rem)] font-semibold tracking-[-.045em]" style={{color:"#10233f"}}>{t.problem}</h2></div>
      <p className="max-w-md leading-relaxed" style={{color:"#40536f"}}>{en?"Different teams, related work. The first step is to understand where the workflow slows down.":"Des équipes différentes, un travail lié. La première étape consiste à comprendre ce qui ralentit le parcours."}</p>
     </div>
     <div className="mt-9 grid gap-3 md:grid-cols-3">
      {e.points.map((point,i)=><article data-gsap-reveal data-gsap-delay={i*.06} key={point} className="min-w-0 overflow-hidden rounded-2xl border border-[#cfdeef] bg-[#f0f5ff] p-6 sm:p-7"><span className="mb-4 grid size-9 place-items-center rounded-lg bg-[#ffe9d5] font-mono text-xs font-bold text-[#934000]">0{i+1}</span><p className="text-xl font-semibold leading-snug" style={{color:"#10233f"}}>{point}</p></article>)}
     </div>
    </div>
   </section>

   <section id="interface" data-testid="solution-proof-section" className={"scroll-mt-24 py-14 md:py-20 "+theme.proofBg}>
    <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-12">
     <div className="grid gap-4 lg:grid-cols-[1fr_.8fr] lg:items-end"><div><p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{color:dark?"#ffc18a":"#0453cb"}}>{en?"Inside the product":"Dans KLASSCI"}</p><h2 data-gsap-title className="leading-display mt-4 text-[clamp(2.35rem,4.4vw,4.4rem)] font-semibold tracking-[-.04em]" style={{color:dark?"#fff":"#10233f"}}>{e.visualHeading}</h2></div><p className="max-w-lg leading-relaxed" style={{color:dark?"#dce8fb":"#40536f"}}>{e.visualIntro}</p></div>
     <div className="mt-9 min-w-0" data-gsap-reveal><StoryProofGallery story={solution} locale={locale}/></div>
    </div>
   </section>

   <section className="bg-white py-14 text-[#10233f] md:py-20">
    <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-12">
     <div className="grid gap-4 lg:grid-cols-[1fr_.75fr] lg:items-end">
      <div><p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{color:"#0453cb"}}>{en?"A working day · example":"Une journée de travail · exemple"}</p><h2 data-gsap-title className="leading-display mt-4 max-w-[20ch] text-[clamp(2.1rem,4vw,4rem)] font-semibold tracking-[-.045em]" style={{color:"#10233f"}}>{e.workflow}</h2></div>
      <p className="max-w-lg text-sm leading-relaxed" style={{color:"#40536f"}}>{en?"This is an illustrative workflow. Your processes and configuration determine how your teams work.":"Parcours illustratif : vos règles et votre paramétrage déterminent le travail de vos équipes."}</p>
     </div>
     <div className="mt-8 h-0.5 bg-[#dbe4f1]" aria-hidden><div data-gsap-line className="h-full origin-left bg-[#f58220]"/></div>
     <ol data-gsap-stage className="mt-6 grid gap-3 md:grid-cols-3">
      {t.steps.map(([title,description],i)=><li key={title} data-gsap-reveal data-gsap-delay={i*.06} className="min-w-0 rounded-2xl border border-[#ccdcef] bg-[#f3f7fc] p-6 sm:p-7"><div className="flex items-center gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#0453cb] font-mono text-sm font-bold text-white">0{i+1}</span><span className="h-px flex-1 bg-[#bfd2ee]" aria-hidden/></div><h3 className="mt-5 text-2xl font-semibold tracking-tight" style={{color:"#10233f"}}>{title}</h3><p className="mt-3 leading-relaxed" style={{color:"#40536f"}}>{description}</p></li>)}
     </ol>
    </div>
   </section>

   <section data-testid="solution-diagnostic" className="border-y border-[#dce6f3] bg-[#f0f5ff] py-14 text-[#10233f] md:py-20">
    <div className="mx-auto grid max-w-[92rem] items-start gap-6 px-5 sm:px-8 lg:grid-cols-[1fr_.85fr] lg:gap-12 lg:px-12">
     <div><p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{color:"#0453cb"}}>{en?"Our starting point":"Notre point de départ"}</p><h2 data-gsap-title className="leading-display mt-4 max-w-[18ch] text-[clamp(2.35rem,4.5vw,4.6rem)] font-semibold tracking-[-.04em]" style={{color:"#10233f"}}>{e.diagnosis}</h2><p className="mt-5 max-w-xl leading-relaxed" style={{color:"#40536f"}}>{e.explanation}</p><Link href="/demonstration" onClick={demo} className="mt-7 inline-flex min-h-14 items-center gap-4 rounded-full bg-[#0453cb] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0340a0]">{cta}<ArrowRight className="size-5 shrink-0" aria-hidden/></Link></div>
     <div className="rounded-[1.75rem] border border-[#c6d8ee] bg-white p-6 shadow-[0_18px_55px_#17395c0d] sm:p-8" data-gsap-reveal>
      <span className="inline-flex rounded-full bg-[#eaf2ff] px-3 py-2 font-mono text-xs font-semibold" style={{color:"#0340a0"}}>{en?"A question before you start":"Une question avant de commencer"}</span>
      <h3 className="leading-display mt-5 text-[clamp(1.5rem,2.8vw,2.2rem)] font-semibold tracking-tight" style={{color:"#10233f"}}>{t.question}</h3>
      <p className="mt-4 leading-relaxed" style={{color:"#40536f"}}>{t.answer}</p>
      <div className="mt-6 flex flex-wrap gap-x-6 border-t border-[#d9e4f3] pt-4"><Link href="/universite" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#0453cb] hover:underline">{en?"Explore higher education":"Découvrir l’édition supérieure"}<ArrowRight className="size-4" aria-hidden/></Link><Link href="/securite" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#0453cb] hover:underline">{en?"Data security":"Sécurité des données"}<ArrowRight className="size-4" aria-hidden/></Link></div>
     </div>
    </div>
   </section>

   <section className="bg-white py-14 text-[#10233f] md:py-20">
    <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-12"><h2 data-gsap-title className="leading-display text-[clamp(1.8rem,3vw,3.35rem)] font-semibold tracking-tight" style={{color:"#10233f"}}>{en?"Explore related solutions":"Explorez les autres solutions"}</h2><div className="mt-6 grid gap-3 sm:grid-cols-2">{solutionKeys.filter(k=>k!==solution).map(k=><Link key={k} href={solutionPath(k)} className="group flex min-h-[4.5rem] min-w-0 items-center justify-between gap-3 rounded-2xl border border-[#bed1ec] bg-[#edf4ff] p-5 text-[#0340a0] transition-colors hover:border-[#0453cb] hover:bg-[#e2eeff]"><span className="font-semibold">{solutions[k][locale].label}</span><span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#0453cb]"><ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" aria-hidden/></span></Link>)}</div></div>
   </section>
 </main><Footer/>
 </>;
}
