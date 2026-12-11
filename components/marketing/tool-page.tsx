"use client";
import {useState,useCallback} from "react";
import {useTranslations} from "next-intl";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import {SiteNav} from "@/components/sections/site-nav";
import {Logo} from "@/components/ui/logo";
import {Footer} from "@/components/sections/footer";
import {UniverseContactDialog} from "@/components/universe/universe-contact-dialog";
import {navigationMarketing} from "@/lib/navigation";
import {toolKeys,toolPath,revenue,workload,validInteger,type ToolKey} from "@/lib/marketing/tools";
import {toolContent} from "@/lib/marketing/tool-content";
import {track} from "@/lib/analytics/track";
export function ToolPage({locale,tool}:{locale:"fr"|"en";tool:ToolKey}){
 const fr=locale==="fr",t=toolContent[tool][locale],nav=useTranslations("nav");
 const defaults=()=>t.fields.map(f=>String(f[1]));
 const [values,setValues]=useState<string[]>(defaults),[open,setOpen]=useState(false);
 const close=useCallback(()=>setOpen(false),[]);
 const nums=values.map(v=>v.trim()===""?NaN:Number(v));
 const valid=t.fields.every((f,i)=>validInteger(nums[i],f[2],f[3]));
 const r=valid&&tool==="recettes"?revenue(nums[0],nums[1],nums[2],nums[3]):null;
 const w=valid&&tool==="charge-administrative"?workload(nums[0],nums[1],nums[2],nums[3],nums[4]):null;
 const results=r?[r.billed,r.collected,r.outstanding,r.projected,r.delta]:w?[w.annualMinutes/60,w.savedMinutes/60,w.remainingMinutes/60]:[];
 const formatter=new Intl.NumberFormat(fr?"fr-CI":"en-GB",{maximumFractionDigits:tool==="recettes"?0:1});
 const format=(n:number)=>formatter.format(n)+(tool==="recettes"?(fr?" FCFA":" XOF"):(fr?" h":" h"));
 const demo=()=>{track("free_tool_contact_click",{tool,locale});setOpen(true)};
 const button="inline-flex min-h-11 items-center gap-2 rounded bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover";
 return <>
 <SiteNav logo={<Logo/>} seuilLiens="xl" libelles={{ouvrirMenu:nav("menuOpen"),fermerMenu:nav("menuClose")}} liens={navigationMarketing(locale)} action={({fermerMenu})=><button type="button" onClick={()=>{fermerMenu();demo()}} className={button}>{fr?"Démo":"Demo"}</button>}/>
 <main className="bg-bg pt-20 text-text"><section className="container py-12 md:py-16">
 <p className="font-mono text-xs uppercase tracking-wider text-accent">{fr?"KLASSCI · Outil gratuit":"KLASSCI · Free tool"}</p><h1 className="mt-4 max-w-4xl font-serif text-[clamp(2rem,5vw,3.8rem)] font-light leading-tight [overflow-wrap:anywhere]">{t.title}</h1><p className="mt-4 max-w-3xl text-lg text-text-secondary">{t.intro}</p>
 <div className="ph-no-capture mt-8 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
 <div className="min-w-0 rounded-xl border border-border bg-bg-card p-5 md:p-8"><h2 className="font-serif text-2xl">{fr?"Vos hypothèses":"Your assumptions"}</h2><p className="mt-2 text-sm text-text-secondary">{fr?"Valeurs d’exemple modifiables. Saisissez uniquement des données agrégées.":"Editable sample values. Enter aggregate data only."}</p><div className="mt-6 space-y-4">{t.fields.map(([label,,min,max],i)=><div key={i}><label htmlFor={"tool-input-"+i} className="block text-sm font-medium">{label}</label><input id={"tool-input-"+i} data-testid={"tool-input-"+i} type="number" min={min} max={max} step={1} inputMode="numeric" value={values[i]} aria-invalid={!validInteger(nums[i],min,max)} aria-describedby={"tool-limit-"+i} onChange={e=>setValues(old=>old.map((v,j)=>i===j?e.target.value:v))} className="mt-2 min-h-11 w-full min-w-0 rounded border border-border bg-bg px-3 text-text"/><p id={"tool-limit-"+i} className="mt-1 text-xs text-text-secondary">{fr?"Entier entre":"Integer between"} {formatter.format(min)} {fr?"et":"and"} {formatter.format(max)}</p></div>)}</div><button type="button" data-testid="tool-reset" onClick={()=>setValues(defaults())} className="mt-5 min-h-11 rounded border border-border px-4 text-sm font-medium">{fr?"Rétablir l’exemple":"Restore example"}</button></div>
 <div className="min-w-0 rounded-xl border border-border bg-bg-card p-5 md:p-8"><h2 className="font-serif text-2xl">{fr?"Résultats indicatifs":"Indicative results"}</h2><p className="mt-2 text-sm text-text-secondary">{fr?"Calcul local, sans inscription.":"Local calculation, no registration."}</p><div aria-live="polite" data-testid="tool-results" className="mt-6 space-y-3">{!valid?<p role="status" className="text-sm">{fr?"Vérifiez les valeurs et leurs limites pour afficher les résultats.":"Check the values and limits to display results."}</p>:results.map((n,i)=><div key={i} className="min-w-0 rounded-lg border border-border bg-bg-alt p-4"><p className="text-sm text-text-secondary">{t.outputs[i]}</p><p data-testid={"tool-output-"+i} data-value={n} className="mt-1 font-mono text-xl font-medium text-accent [overflow-wrap:anywhere] md:text-2xl">{format(n)}</p></div>)}</div><p className="mt-5 text-sm leading-relaxed text-text-secondary">{t.method}</p></div>
 </div>
 <p className="mt-5 text-sm text-text-secondary">{fr?"Les valeurs et résultats ne sont ni enregistrés ni transmis par cet outil. Le formulaire de contact est indépendant.":"The tool neither stores nor submits values or results. The contact form is independent."}</p>
 <div className="mt-8 flex flex-wrap items-center gap-3"><a href={"/"+locale+t.solution} className={button}>{t.link}<ArrowRight className="h-4 w-4" aria-hidden/></a><button type="button" data-testid="tool-contact" onClick={demo} className="min-h-11 rounded border border-accent px-4 text-sm font-semibold text-accent">{fr?"Parler à notre équipe":"Talk to our team"}</button></div>
 <section className="mt-10 border-t border-border pt-8"><h2 className="font-serif text-2xl">{fr?"Autres outils gratuits":"Other free tools"}</h2><div className="mt-4 grid gap-3 sm:grid-cols-2">{toolKeys.filter(k=>k!==tool).map(k=><a key={k} href={"/"+locale+toolPath(k)} className="flex min-h-11 items-center justify-between gap-2 rounded border border-border bg-bg-card p-4 text-sm font-semibold text-accent">{toolContent[k][locale].title}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden/></a>)}<a href={"/"+locale+"/diagnostic"} className="flex min-h-11 items-center justify-between gap-2 rounded border border-border bg-bg-card p-4 text-sm font-semibold text-accent">{fr?"Diagnostic numérique":"Digital readiness assessment"}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden/></a></div></section>
 </section></main><UniverseContactDialog open={open} onClose={close}/><Footer/>
 </>;
}
