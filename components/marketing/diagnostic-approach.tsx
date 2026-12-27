"use client";
import {useRef} from "react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {useGSAP} from "@gsap/react";
import {Link} from "@/i18n/navigation";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import MessageSquare from "lucide-react/dist/esm/icons/message-square";
import Settings2 from "lucide-react/dist/esm/icons/settings-2";
import GraduationCap from "lucide-react/dist/esm/icons/graduation-cap";
import {RollingCardStack} from "./rolling-card-stack";
gsap.registerPlugin(ScrollTrigger,useGSAP);
const copy={
 fr:{title:"Votre établissement d’abord. KLASSCI ensuite.",lead:"Chaque équipe a sa manière de travailler. Nous partons de vos besoins réels, puis nous construisons le parcours avec vous.",steps:[["Comprendre","Diagnostic gratuit","Échange avec la direction et les personnes qui travaillent sur le terrain : vos processus, vos outils, vos blocages."],["Mettre en place","Selon vos priorités","Nous définissons ensemble le périmètre, le paramétrage, la reprise des données et les étapes de formation."],["Accompagner","Au fil de votre activité","Votre équipe apprend les parcours qui la concernent. Nous identifions les ajustements utiles au fur et à mesure."]],cta:"Demander un diagnostic gratuit"},
 en:{title:"Your institution first. KLASSCI second.",lead:"Every team has its own way of working. We start with your actual needs and build the journey with you.",steps:[["Understand","Free consultation","Meet leadership and the people doing the work: your processes, tools and obstacles."],["Implement","Based on your priorities","Together we define the scope, configuration, data transition and training steps."],["Support","As you work","Your team learns the workflows it needs. We identify useful adjustments as you go."]],cta:"Request a free consultation"}
} as const;
const icons=[MessageSquare,Settings2,GraduationCap] as const;
export function DiagnosticApproach({locale}:{locale:"fr"|"en"}){
 const root=useRef<HTMLElement>(null),t=copy[locale];
 useGSAP(()=>{
  const el=root.current;if(!el)return;const mm=gsap.matchMedia(el);
  mm.add("(prefers-reduced-motion: no-preference)",()=>{
   const line=el.querySelector("[data-approach-line]");
   if(line)gsap.fromTo(line,{scaleX:0},{scaleX:1,ease:"none",transformOrigin:"left center",scrollTrigger:{trigger:el,start:"top 90%",end:"center 48%",scrub:.5}});
   // The rolling deck owns its own transforms; ScrollTrigger only fills the editorial progress line.
  });return()=>mm.revert();
 },{scope:root});
 return <section ref={root} id="notre-approche" data-testid="diagnostic-approach" className="border-t border-[#d9e5f4] bg-[#ebf3ff] py-14 text-[#101c35] dark:border-border dark:bg-bg-alt dark:text-text sm:py-20">
  <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-12">
   <div className="grid items-end gap-5 lg:grid-cols-[1.25fr_.75fr]">
    <div><p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0453cb] dark:text-accent-hover">{locale==="fr"?"Notre approche":"Our approach"}</p><h2 data-gsap-title className="leading-display mt-4 max-w-[15ch] text-[clamp(2.4rem,5vw,5.1rem)] font-semibold tracking-[-.045em] text-[#101c35] dark:text-text">{t.title}</h2></div>
    <p className="max-w-lg text-lg leading-relaxed text-[#40536f] dark:text-text-secondary">{t.lead}</p>
   </div>
   <div aria-hidden className="mt-10 h-[2px] rounded-full bg-[#b8cce9] dark:bg-border-strong"><div data-approach-line className="h-full origin-left rounded-full bg-[#f58220]"/></div>
   <div className="mt-8 sm:mt-10">
    <RollingCardStack locale={locale} cards={t.steps.map(([title,caption,description],i)=>{
      const Icon=icons[i];
      return {id:`diagnostic-${i}`,title,caption,description,icon:<Icon aria-hidden/>};
    })}/>
   </div>
   <Link href="/demonstration" className="mt-8 inline-flex min-h-14 items-center gap-5 rounded-full bg-[#0453cb] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0340a0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent" data-testid="approach-diagnostic-cta">{t.cta}<ArrowRight className="size-5" aria-hidden/></Link>
  </div>
 </section>
}
