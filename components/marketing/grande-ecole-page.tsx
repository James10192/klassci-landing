"use client";
import NextLink from "next/link";
import {StoryProofGallery} from "@/components/universe/story-proof-gallery";
import {useTranslations} from "next-intl";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import {InstitutionJourney} from "@/components/marketing/institution-journey";
import {MarketingNav} from "@/components/marketing/marketing-nav";
import {Logo} from "@/components/ui/logo";
import {Footer} from "@/components/sections/footer";
import {demoPath} from "@/lib/marketing/demo-booking";
import {navigationMarketing} from "@/lib/navigation";
import {Link} from "@/i18n/navigation";
import {track} from "@/lib/analytics/track";
import {grandeEcole} from "@/lib/marketing/grande-ecole";
export function GrandeEcolePage({locale}:{locale:"fr"|"en"}){
 const en=locale==="en",t=grandeEcole[locale];
 const demo=()=>{track("cta_click",{location:"grande_ecole_demo",locale})};
 return <>
 <MarketingNav locale={locale} context={[{cle:"parcours",libelle:t.pathways,href:"#parcours"},{cle:"organisation",libelle:t.workflow,href:"#organisation"}]}/>
 <main className="bg-bg pt-20 text-text">
 <section className="relative isolate overflow-hidden bg-[#fff5e9] py-12 text-[#10233f] md:py-16">
 <div aria-hidden className="pointer-events-none absolute -right-32 -top-36 -z-10 aspect-square w-[min(85vw,42rem)] rounded-full border-[4rem] border-[#f58220]/12"/>
 <div className="container grid min-w-0 items-center gap-9 lg:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] lg:gap-14">
  <div className="min-w-0"><p className="inline-flex items-center gap-2 rounded-full border border-[#dfb891] bg-white px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#9c4200]"><span className="size-2 rounded-full bg-[#f58220]"/>KLASSCI · {t.label}</p><h1 className="leading-display mt-5 max-w-[15ch] font-sans text-[clamp(2.65rem,5.2vw,5rem)] font-semibold tracking-[-.045em]" style={{color:"#10233f"}}>{en?<>Keep every BTS cohort on track.</>:<>Gardez le fil de chaque promotion BTS.</>}</h1><p className="mt-5 text-base leading-relaxed sm:text-lg" style={{color:"#40536f"}}>{t.intro}</p>
   <div className="mt-6 flex flex-wrap gap-2">{(en?["Programmes","Cohorts","Results"]:["Filières","Promotions","Résultats"]).map(label=><span key={label} className="rounded-xl border border-[#dfb891] bg-white px-3.5 py-2 text-xs font-semibold text-[#10233f]">{label}</span>)}</div>
   <NextLink data-testid="grande-ecole-demo" href={demoPath(locale)} onClick={demo} className="mt-7 inline-flex min-h-14 items-center gap-3 rounded-full bg-[#0453cb] px-5 text-sm font-semibold text-white hover:bg-[#0340a0]">{t.cta}<ArrowRight className="size-5 shrink-0" aria-hidden/></NextLink><p className="mt-3 text-sm" style={{color:"#40536f"}}>{t.note}</p>
  </div>
  <div data-gsap-stage className="min-w-0 rounded-[1.75rem] border border-[#dcb58e] bg-white p-3 shadow-[0_22px_65px_#75421b20] sm:p-6">
   <div data-gsap-scrub="scale" data-testid="grande-ecole-illustration" className="min-w-0">
    <div className="mb-4 grid grid-cols-3 gap-2">{(en?["Admission","Class","Follow-up"]:["Inscription","Classe","Suivi"]).map((label,i)=><div key={label} className={"rounded-xl border px-2 py-3 text-center text-xs font-semibold "+(i===1?"border-[#0453cb] bg-[#0453cb] text-white":"border-[#e7d4be] bg-[#fff6e9] text-[#10233f]")}><span className="mb-1 block font-mono text-[10px]">0{i+1}</span>{label}</div>)}</div>
    <div className="mb-4"><p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#0453cb]">{en?"Example: tuition tracking":"Exemple : suivi d’un encaissement"}</p><h2 className="mt-2 text-2xl font-semibold" style={{color:"#10233f"}}>{en?"Know what has been paid":"Savoir ce qui a été réglé"}</h2></div>
    <StoryProofGallery story="finance" locale={locale} mode="hero"/>
    <p className="mt-4 text-xs" style={{color:"#526681"}}>{en?"Illustrative workflow; actual higher-education interface available on click.":"Parcours illustratif ; interface réelle du socle supérieur disponible au clic."}</p>
   </div>
  </div>
 </div>
 </section>

 <InstitutionJourney edition="grande-ecole" locale={locale}/>
 <section id="parcours" className="scroll-mt-20 border-y border-border bg-bg-alt"><div className="container py-12 md:py-16"><h2 className="leading-display font-sans text-3xl font-semibold md:text-4xl">{t.pathways}</h2><p className="mt-4 max-w-3xl text-text-secondary">{t.pathIntro}</p><div className="mt-7 grid gap-4 md:grid-cols-2">{t.programmes.map(([label,desc])=><article key={label} className="min-w-0 rounded-xl border border-border bg-bg-card p-6"><h3 className="font-sans text-2xl font-semibold">{label}</h3><p className="mt-3 text-sm leading-relaxed text-text-secondary">{desc}</p></article>)}</div></div></section>
 <section id="organisation" className="container scroll-mt-20 py-14 md:py-20"><h2 className="leading-display font-sans text-3xl font-semibold md:text-4xl">{t.workflow}</h2><p className="mt-3 max-w-3xl text-sm text-text-secondary">{t.workflowIntro}</p><div data-gsap-stage className="mt-8 grid gap-4 md:grid-cols-3">{t.steps.map(([label,desc],i)=><article key={label} data-gsap-scrub="scale" className="rounded-lg border border-border bg-bg-card p-6"><p className="font-mono text-sm text-accent">0{i+1}</p><h3 className="mt-4 font-sans text-2xl font-semibold">{label}</h3><p className="mt-3 text-sm leading-relaxed text-text-secondary">{desc}</p></article>)}</div></section>
 <section className="container pb-14"><h2 className="leading-display font-sans text-2xl font-semibold md:text-3xl">{t.solutionsTitle}</h2><div className="mt-5 grid gap-3 md:grid-cols-3">{t.links.map(([label,href])=><Link key={href} href={href} className="flex min-h-11 items-center justify-between gap-2 rounded-lg border border-border bg-bg-card p-4 text-sm font-semibold text-accent hover:underline">{label}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden/></Link>)}</div></section>
 <section className="container pb-16"><div className="rounded-xl border border-border bg-bg-card p-6 md:p-10"><h2 className="leading-display font-sans text-2xl font-semibold md:text-3xl">{t.question}</h2><p className="mt-4 max-w-3xl leading-relaxed text-text-secondary">{t.answer}</p><NextLink href={`/${locale}/universite`} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline">{t.university}<ArrowRight className="h-4 w-4" aria-hidden/></NextLink><div><NextLink  href={demoPath(locale)} onClick={demo} className="mt-5 inline-flex min-h-11 items-center rounded bg-accent px-4 text-sm font-semibold text-white hover:bg-accent-hover">{t.cta}</NextLink></div></div></section>
 </main><Footer/>
 </>;
}
