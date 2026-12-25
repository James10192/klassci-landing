"use client";
import {useRef} from "react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {useGSAP} from "@gsap/react";
import {Link} from "@/i18n/navigation";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
gsap.registerPlugin(ScrollTrigger,useGSAP);
const copy={
 fr:{title:"Votre établissement d’abord. KLASSCI ensuite.",lead:"Chaque équipe a sa manière de travailler. Nous partons de vos besoins réels, puis nous construisons le parcours avec vous.",steps:[["Comprendre","Diagnostic gratuit","Échange avec la direction et les personnes qui travaillent sur le terrain : vos processus, vos outils, vos blocages."],["Mettre en place","Selon vos priorités","Nous définissons ensemble le périmètre, le paramétrage, la reprise des données et les étapes de formation."],["Accompagner","Au fil de votre activité","Votre équipe apprend les parcours qui la concernent. Nous identifions les ajustements utiles au fur et à mesure."]],cta:"Demander un diagnostic gratuit"},
 en:{title:"Your institution first. KLASSCI second.",lead:"Every team has its own way of working. We start with your actual needs and build the journey with you.",steps:[["Understand","Free consultation","Meet leadership and the people doing the work: your processes, tools and obstacles."],["Implement","Based on your priorities","Together we define the scope, configuration, data transition and training steps."],["Support","As you work","Your team learns the workflows it needs. We identify useful adjustments as you go."]],cta:"Request a free consultation"}
} as const;
export function DiagnosticApproach({locale}:{locale:"fr"|"en"}){
 const root=useRef<HTMLElement>(null),t=copy[locale];
 useGSAP(()=>{
  const el=root.current;if(!el)return;const mm=gsap.matchMedia(el);
  mm.add("(prefers-reduced-motion: no-preference)",()=>{
   const line=el.querySelector("[data-approach-line]");
   if(line)gsap.fromTo(line,{scaleX:0},{scaleX:1,ease:"none",transformOrigin:"left center",scrollTrigger:{trigger:el,start:"top 90%",end:"center 48%",scrub:.5}});
   el.querySelectorAll("[data-approach-step]").forEach((card,i)=>gsap.fromTo(card.querySelector("[data-approach-inner]"),{y:26+i*10},{y:0,ease:"none",scrollTrigger:{trigger:card,start:"top 95%",end:"center 55%",scrub:.45}}));
  });return()=>mm.revert();
 },{scope:root});
 return <section ref={root} id="notre-approche" data-testid="diagnostic-approach" className="border-t border-[#d9e5f4] bg-[#ebf3ff] py-14 text-[#101c35] sm:py-20">
  <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-12">
   <div className="grid items-end gap-5 lg:grid-cols-[1.25fr_.75fr]">
    <div><p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0453cb]">{locale==="fr"?"Notre approche":"Our approach"}</p><h2 data-gsap-title className="mt-4 max-w-[15ch] text-[clamp(2.4rem,5vw,5.1rem)] font-semibold leading-[1.03] tracking-[-.045em]" style={{color:"#101c35"}}>{t.title}</h2></div>
    <p className="max-w-lg text-lg leading-relaxed" style={{color:"#40536f"}}>{t.lead}</p>
   </div>
   <div aria-hidden className="mt-10 h-[2px] rounded-full bg-[#b8cce9]"><div data-approach-line className="h-full origin-left rounded-full bg-[#f58220]"/></div>
   <div className="mt-6 grid gap-4 md:grid-cols-3">
    {t.steps.map(([title,badge,desc],i)=><article data-approach-step key={title} className="relative min-w-0 overflow-hidden rounded-2xl border border-[#c6d7eb] bg-white p-6 sm:p-7"><div aria-hidden className="absolute -right-7 -top-7 size-24 rounded-full border border-[#d6e6ff]"/><div data-approach-inner><p style={{color:"#0453cb"}} className="font-mono text-sm font-semibold">0{i+1} · {badge}</p><h3 className="mt-3 text-2xl font-semibold" style={{color:"#10233f"}}>{title}</h3><p className="mt-3 text-sm leading-relaxed" style={{color:"#40536f"}}>{desc}</p></div></article>)}
   </div>
   <Link href="/demonstration" className="mt-8 inline-flex min-h-14 items-center gap-5 rounded-full bg-[#0453cb] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0340a0]">{t.cta}<ArrowRight className="size-5" aria-hidden/></Link>
  </div>
 </section>
}
