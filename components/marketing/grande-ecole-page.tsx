"use client";
import {useState,useCallback} from "react";
import Image from "next/image";
import {useTranslations} from "next-intl";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import {SiteNav} from "@/components/sections/site-nav";
import {Logo} from "@/components/ui/logo";
import {Footer} from "@/components/sections/footer";
import {UniverseContactDialog} from "@/components/universe/universe-contact-dialog";
import {navigationMarketing} from "@/lib/navigation";
import {Link} from "@/i18n/navigation";
import {track} from "@/lib/analytics/track";
import {grandeEcole} from "@/lib/marketing/grande-ecole";
export function GrandeEcolePage({locale}:{locale:"fr"|"en"}){
 const en=locale==="en",t=grandeEcole[locale],nav=useTranslations("nav");
 const [open,setOpen]=useState(false);
 const close=useCallback(()=>setOpen(false),[]);
 const demo=()=>{track("cta_click",{location:"grande_ecole_demo",locale});setOpen(true)};
 return <>
 <SiteNav logo={<Logo/>} seuilLiens="xl" libelles={{ouvrirMenu:nav("menuOpen"),fermerMenu:nav("menuClose")}} liens={navigationMarketing(locale,[{cle:"parcours",libelle:t.pathways,href:"#parcours"},{cle:"organisation",libelle:t.workflow,href:"#organisation"}])} action={({fermerMenu,contexte})=><button type="button" onClick={()=>{fermerMenu();demo()}} className={contexte==="barre"?"inline-flex min-h-11 items-center rounded bg-accent px-3 text-sm font-semibold text-white":"min-h-11 text-left font-serif text-2xl text-accent"}>{en?"Demo":"Démo"}</button>}/>
 <main className="bg-bg pt-20 text-text">
 <section className="container grid grid-cols-1 items-center gap-8 py-12 md:py-20 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
 <div className="min-w-0"><p className="font-mono text-xs uppercase tracking-wider text-accent">KLASSCI · {t.label}</p><h1 className="mt-4 font-serif text-[clamp(2.15rem,5vw,4.2rem)] font-light leading-tight [overflow-wrap:anywhere]">{t.title}</h1><p className="mt-5 text-base leading-relaxed text-text-secondary md:text-lg">{t.intro}</p><button data-testid="grande-ecole-demo" type="button" onClick={demo} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded bg-accent px-4 text-sm font-semibold text-white hover:bg-accent-hover">{t.cta}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden/></button><p className="mt-3 text-sm text-text-secondary">{t.note}</p></div>
 <figure className="min-w-0 rounded-xl border border-border bg-bg-card p-3 shadow-lg"><Image data-testid="grande-ecole-image" priority src="/img/dashboard/04-results.png" alt={t.alt} width={1874} height={925} sizes="(max-width:1024px) 100vw, 50vw" className="h-auto w-full rounded border border-border"/><figcaption className="px-1 pt-3 text-xs text-text-secondary">{t.caption}</figcaption></figure>
 </section>
 <section id="parcours" className="scroll-mt-20 border-y border-border bg-bg-alt"><div className="container py-12 md:py-16"><h2 className="font-serif text-3xl font-light md:text-4xl">{t.pathways}</h2><p className="mt-4 max-w-3xl text-text-secondary">{t.pathIntro}</p><div className="mt-7 grid gap-4 md:grid-cols-2">{t.programmes.map(([label,desc])=><article key={label} className="min-w-0 rounded-xl border border-border bg-bg-card p-6"><h3 className="font-serif text-2xl font-light">{label}</h3><p className="mt-3 text-sm leading-relaxed text-text-secondary">{desc}</p></article>)}</div></div></section>
 <section id="organisation" className="container scroll-mt-20 py-14 md:py-20"><h2 className="font-serif text-3xl font-light md:text-4xl">{t.workflow}</h2><p className="mt-3 max-w-3xl text-sm text-text-secondary">{t.workflowIntro}</p><div className="mt-8 grid gap-4 md:grid-cols-3">{t.steps.map(([label,desc],i)=><article key={label} className="rounded-lg border border-border bg-bg-card p-6"><p className="font-mono text-sm text-accent">0{i+1}</p><h3 className="mt-4 font-serif text-2xl font-light">{label}</h3><p className="mt-3 text-sm leading-relaxed text-text-secondary">{desc}</p></article>)}</div></section>
 <section className="container pb-14"><h2 className="font-serif text-2xl font-light md:text-3xl">{t.solutionsTitle}</h2><div className="mt-5 grid gap-3 md:grid-cols-3">{t.links.map(([label,href])=><Link key={href} href={href} className="flex min-h-11 items-center justify-between gap-2 rounded-lg border border-border bg-bg-card p-4 text-sm font-semibold text-accent hover:underline">{label}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden/></Link>)}</div></section>
 <section className="container pb-16"><div className="rounded-xl border border-border bg-bg-card p-6 md:p-10"><h2 className="font-serif text-2xl font-light md:text-3xl">{t.question}</h2><p className="mt-4 max-w-3xl leading-relaxed text-text-secondary">{t.answer}</p><a href={`/${locale}/universite`} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline">{t.university}<ArrowRight className="h-4 w-4" aria-hidden/></a><div><button type="button" onClick={demo} className="mt-5 inline-flex min-h-11 items-center rounded bg-accent px-4 text-sm font-semibold text-white hover:bg-accent-hover">{t.cta}</button></div></div></section>
 </main><UniverseContactDialog open={open} onClose={close}/><Footer/>
 </>;
}
