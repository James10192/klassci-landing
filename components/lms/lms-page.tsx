"use client";
import {useState} from "react";
import {useLocale,useTranslations} from "next-intl";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import BookOpen from "lucide-react/dist/esm/icons/book-open";
import CheckCircle from "lucide-react/dist/esm/icons/check-circle";
import {Footer} from "@/components/sections/footer";
import {SiteNav} from "@/components/sections/site-nav";
import {Logo} from "@/components/ui/logo";
import {navigationMarketing} from "@/lib/navigation";
import {lmsDiscovery,lmsRoles,type LmsRole} from "@/lib/marketing/lms-discovery";
import {track} from "@/lib/analytics/track";
import {demoPath} from "@/lib/marketing/demo-booking";

export function LmsPage(){
 const locale=useLocale()==="en"?"en":"fr";
 const t=lmsDiscovery[locale],nav=useTranslations("nav");
 const [role,setRole]=useState<LmsRole>("formateur");
 const [stage,setStage]=useState<0|1|2|3>(0);
 const [wrong,setWrong]=useState(false);
 const profile=t.roles[role];
 const mail="mailto:klassci@africandigitconsulting.com?subject="+encodeURIComponent(t.subject)+"&body="+encodeURIComponent(t.emailBody+profile.label);
 const interest=()=>track("lms_interest_click",{role,locale});
 const choose=(key:LmsRole)=>{setRole(key);track("lms_profile_select",{role:key,locale});};
 const start=()=>{setStage(1);setWrong(false);track("lms_preview_start",{locale});};
 const answer=(i:number)=>{if(i===1){setStage(3);setWrong(false);track("lms_preview_complete",{locale});}else setWrong(true);};
 const reset=()=>{setStage(0);setWrong(false);};
 const primary="inline-flex min-h-11 items-center justify-center gap-2 rounded bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover";
 return <>
 <SiteNav logo={<Logo/>} seuilLiens="xl" libelles={{ouvrirMenu:nav("menuOpen"),fermerMenu:nav("menuClose")}} liens={navigationMarketing(locale,[{cle:"profils",libelle:t.profiles,href:"#profils"},{cle:"simulation",libelle:t.preview,href:"#simulation"},{cle:"docs-lms",libelle:nav("docs"),href:"/"+locale+"/docs/lms",icone:BookOpen}])} action={({fermerMenu,contexte})=><a href={mail} onClick={()=>{fermerMenu();interest();}} className={contexte==="barre"?"inline-flex min-h-11 items-center rounded bg-accent px-3 text-sm font-semibold text-white":"min-h-11 text-left font-serif text-2xl text-accent"}>{locale==="fr"?"Contact":"Contact"}</a>}/>
 <main className="bg-bg pt-20 text-text">
 <section className="container grid grid-cols-1 gap-8 py-12 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
 <div className="min-w-0"><p className="text-sm font-semibold text-accent">{t.badge}</p><h1 className="mt-4 font-serif text-[clamp(2.2rem,5.5vw,4.5rem)] font-light leading-tight [overflow-wrap:anywhere]">{t.title}</h1><p className="mt-5 text-base leading-relaxed text-text-secondary md:text-lg">{t.subtitle}</p><div className="mt-6 flex flex-wrap gap-3"><a href="#simulation" className={primary}>{t.preview}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden/></a><a href={demoPath(locale)} className="inline-flex min-h-11 items-center rounded border border-accent px-4 py-2 text-sm font-semibold text-accent">{locale==="fr"?"Réserver une démonstration":"Book a demonstration"}</a></div></div>
 <div className="min-w-0 rounded-2xl border border-border bg-bg-card p-5 shadow-xl md:p-8"><p className="font-mono text-xs uppercase tracking-wider text-accent">{locale==="fr"?"Aperçu conceptuel":"Concept preview"}</p><h2 className="mt-3 font-serif text-2xl font-light">{t.demo.course}</h2><div className="mt-5 rounded-xl border border-border bg-bg-alt p-4"><BookOpen className="h-6 w-6 text-accent" aria-hidden/><p className="mt-3 font-semibold">{t.demo.lesson}</p><p className="mt-2 text-sm text-text-secondary">{t.demo.disclaimer}</p></div><div className="mt-4 grid grid-cols-3 gap-2" aria-hidden>{[0,1,2].map(i=><span key={i} className={i===0?"h-2 rounded bg-accent":"h-2 rounded bg-border"}/>)}</div><a href="#simulation" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline">{t.preview}<ArrowRight className="h-4 w-4" aria-hidden/></a></div>
 </section>
 <section id="profils" className="scroll-mt-20 border-y border-border bg-bg-alt"><div className="container py-12 md:py-16"><h2 className="font-serif text-3xl font-light md:text-4xl">{t.profiles}</h2><p className="mt-3 max-w-3xl text-text-secondary">{t.profileIntro}</p><div className="mt-6 grid grid-cols-2 gap-2 md:grid-cols-4" role="group" aria-label={t.profiles}>{lmsRoles.map(key=><button key={key} type="button" data-testid={"lms-role-"+key} aria-pressed={role===key} onClick={()=>choose(key)} className={"min-h-12 rounded-lg border px-2 py-3 text-sm font-semibold [overflow-wrap:anywhere] "+(role===key?"border-accent bg-accent text-white":"border-border bg-bg-card text-text hover:border-accent")}>{t.roles[key].label}</button>)}</div>
 <article className="mt-4 grid gap-6 rounded-xl border border-border bg-bg-card p-5 md:grid-cols-2 md:p-8" aria-live="polite" data-testid="lms-profile"><div className="min-w-0"><h3 className="font-serif text-2xl font-light md:text-3xl">{profile.title}</h3><p className="mt-3 text-text-secondary">{profile.description}</p><ul className="mt-5 space-y-3">{profile.features.map(f=><li key={f} className="flex items-start gap-2 text-sm"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden/>{f}</li>)}</ul><a data-testid="lms-interest" href={mail} onClick={interest} className={"mt-6 "+primary}>{t.contact}</a></div><ol className="space-y-3">{profile.steps.map((s,i)=><li key={s} className="flex items-center gap-3 rounded-lg border border-border bg-bg-alt p-4"><span className="font-mono text-sm text-accent">0{i+1}</span><span className="text-sm font-medium">{s}</span></li>)}</ol></article>
 </div></section>
 <section id="simulation" className="container scroll-mt-20 py-14 md:py-20"><h2 className="font-serif text-3xl font-light md:text-4xl">{t.demo.title}</h2><p className="mt-3 max-w-3xl text-sm text-text-secondary">{t.demo.disclaimer}</p><div className="mt-6 rounded-xl border border-border bg-bg-card p-5 md:p-8"><p className="text-sm font-semibold text-accent">{t.demo.course}</p><div className="mt-4 flex items-center justify-between gap-2"><p className="text-sm text-text-secondary">{t.demo.progress}</p><span className="font-mono text-sm">{[0,33,66,100][stage]}%</span></div><progress className="mt-2 block h-3 w-full accent-accent" max={100} value={[0,33,66,100][stage]} aria-label={t.demo.progress}/>
 <div className="mt-6" aria-live="polite" data-testid="lms-stage">
 {stage===0&&<><h3 className="font-serif text-2xl">{t.demo.lesson}</h3><button type="button" data-testid="lms-start" className={"mt-5 "+primary} onClick={start}>{t.demo.start}</button></>}
 {stage===1&&<><h3 className="font-serif text-2xl">{t.demo.lesson}</h3><p className="mt-3 max-w-2xl leading-relaxed">{t.demo.text}</p><button type="button" data-testid="lms-quiz" className={"mt-5 "+primary} onClick={()=>setStage(2)}>{t.demo.quiz}</button></>}
 {stage===2&&<><h3 className="font-serif text-2xl">{t.demo.question}</h3><div className="mt-4 grid gap-2">{t.demo.options.map((option,i)=><button key={option} data-testid={"lms-answer-"+i} type="button" onClick={()=>answer(i)} className="min-h-11 rounded-lg border border-border bg-bg-alt px-4 py-3 text-left text-sm font-medium hover:border-accent">{option}</button>)}</div>{wrong&&<p role="status" className="mt-4 text-sm text-text">{t.demo.incorrect}</p>}</>}
 {stage===3&&<><h3 className="font-serif text-2xl">{t.demo.finish}</h3><p className="mt-3 text-text-secondary">{t.demo.correct}</p></>}
 </div>{stage!==0&&<button data-testid="lms-reset" type="button" onClick={reset} className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline">{t.demo.reset}</button>}</div></section>
 <section className="container pb-16"><div className="rounded-xl border border-border bg-bg-card p-6 md:p-9"><h2 className="font-serif text-2xl font-light md:text-3xl">{t.roadmap}</h2><p className="mt-4 max-w-3xl leading-relaxed text-text-secondary">{t.roadmapText}</p><a href={"/"+locale+"/docs/lms"} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline">{t.docs}<ArrowRight className="h-4 w-4" aria-hidden/></a></div></section>
 </main><Footer/>
 </>;
}
