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
import {solutions,solutionKeys,solutionPath,type SolutionKey} from "@/lib/marketing/solutions";
import {Link} from "@/i18n/navigation";
import {track} from "@/lib/analytics/track";
export function SolutionPage({solution,locale}:{solution:SolutionKey;locale:"fr"|"en"}){
 const en=locale==="en",t=solutions[solution][locale],nav=useTranslations("nav");
 const [open,setOpen]=useState(false);
 const close=useCallback(()=>setOpen(false),[]);
 const demo=()=>{track("solution_demo_click",{solution,locale});setOpen(true)};
 const cta=en?"Request a demo":"Demander une démonstration";
 return <>
 <SiteNav logo={<Logo/>} seuilLiens="xl" libelles={{ouvrirMenu:nav("menuOpen"),fermerMenu:nav("menuClose")}} liens={navigationMarketing(locale)} action={({fermerMenu,contexte})=><button type="button" onClick={()=>{fermerMenu();demo()}} className={contexte==="barre"?"inline-flex min-h-11 items-center rounded bg-accent px-3 text-sm font-semibold text-white":"min-h-11 text-left font-serif text-2xl text-accent"}>{en?"Demo":"Démo"}</button>}/>
 <main className="bg-bg pt-20 text-text">
 <section className="container grid grid-cols-1 items-center gap-10 py-12 md:py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
 <div className="min-w-0"><p className="text-sm font-semibold text-accent">{t.label} · {en?"Higher education":"Enseignement supérieur"}</p><h1 className="mt-4 font-serif text-[clamp(2.15rem,5vw,4.25rem)] font-light leading-tight [overflow-wrap:anywhere]">{t.title}</h1><p className="mt-5 text-base leading-relaxed text-text-secondary md:text-lg">{t.intro}</p><button type="button" data-testid="solution-demo" onClick={demo} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded bg-accent px-4 text-sm font-semibold text-white hover:bg-accent-hover">{cta}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden/></button></div>
 <figure className="min-w-0 rounded-xl border border-border bg-bg-card p-3 shadow-lg"><Image src={solutions[solution].image} alt={t.alt} data-testid="solution-hero-image" priority width={1874} height={925} sizes="(max-width:1024px) 100vw, 50vw" quality={75} className="h-auto w-full rounded border border-border"/><figcaption className="px-1 pt-3 text-xs text-text-secondary">{en?"Product screenshot — higher education edition.":"Capture du produit — édition enseignement supérieur."}</figcaption></figure>
 </section>
 <section className="border-y border-border bg-bg-alt"><div className="container py-12 md:py-16"><p className="font-mono text-xs uppercase tracking-wider text-accent">{en?"The challenge":"Le problème"}</p><h2 className="mt-4 max-w-4xl font-serif text-2xl font-light leading-snug md:text-4xl">{t.problem}</h2></div></section>
 <section className="container py-14 md:py-20"><h2 className="font-serif text-3xl font-light md:text-4xl">{en?"A day with KLASSCI":"Une journée avec KLASSCI"}</h2><p className="mt-3 text-sm text-text-secondary">{en?"Illustrative workflow; configuration varies by institution.":"Scénario illustratif ; le paramétrage varie selon l’établissement."}</p><div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">{t.steps.map(([title,description],i)=><article key={title} className="min-w-0 rounded-lg border border-border bg-bg-card p-6"><p className="font-mono text-sm text-accent">0{i+1}</p><h3 className="mt-4 font-serif text-2xl font-light">{title}</h3><p className="mt-3 text-sm leading-relaxed text-text-secondary">{description}</p></article>)}</div></section>
 <section className="container pb-14"><div className="rounded-xl border border-border bg-bg-card p-6 md:p-10"><h2 className="font-serif text-2xl font-light md:text-3xl">{t.question}</h2><p className="mt-4 max-w-3xl leading-relaxed text-text-secondary">{t.answer}</p><Link href="/universite" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline">{en?"Explore higher education":"Découvrir l’édition supérieure"}<ArrowRight className="h-4 w-4" aria-hidden/></Link><Link href="/securite" className="ml-0 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline sm:ml-6">{en?"Data security":"Sécurité des données"}</Link></div></section>
 <section className="container pb-16"><h2 className="font-serif text-2xl font-light md:text-3xl">{en?"Explore related solutions":"Explorez les autres solutions"}</h2><div className="mt-5 grid gap-3 md:grid-cols-2">{solutionKeys.filter(k=>k!==solution).map(k=><Link key={k} href={solutionPath(k)} className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-border bg-bg-card p-5 text-accent hover:underline">{solutions[k][locale].label}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden/></Link>)}</div><button type="button" onClick={demo} className="mt-7 inline-flex min-h-11 items-center rounded bg-accent px-5 text-sm font-semibold text-white hover:bg-accent-hover">{cta}</button></section>
 </main><UniverseContactDialog open={open} onClose={close}/><Footer/>
 </>;
}
