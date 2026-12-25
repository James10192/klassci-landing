"use client";
import {useRef} from "react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {useGSAP} from "@gsap/react";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import {Link} from "@/i18n/navigation";
import Image from "next/image";
import {track} from "@/lib/analytics/track";
gsap.registerPlugin(useGSAP,ScrollTrigger);

/** KLASSCI's own grid: small orange signals and blue bands merge as the
 * visitor scrolls. Deterministic, decorative and entirely native scroll. */
const tiles=Array.from({length:70},(_,i)=>({col:i%10,row:Math.floor(i/10),tone:(i*13+Math.floor(i/10)*7)%11}));
export function DiagnosticClosing({locale}:{locale:"fr"|"en"}){
 const root=useRef<HTMLElement>(null),fr=locale==="fr";
 useGSAP(()=>{
  const el=root.current;if(!el)return;
  const mm=gsap.matchMedia(el);
  mm.add("(prefers-reduced-motion: no-preference)",()=>{
   const tl=gsap.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:el,start:"top 95%",end:"center 56%",scrub:.55,invalidateOnRefresh:true}});
   tl.fromTo("[data-close-tile]",{scale:.55,opacity:.30},{scale:1,opacity:1,stagger:{each:.016,from:"edges",grid:[7,10]},duration:.6},0)
     .fromTo("[data-close-orbit]",{scale:.48,x:45,rotation:-18,opacity:.28},{scale:1,x:0,rotation:0,opacity:1,duration:1},0)
     .fromTo("[data-close-rule]",{scaleX:0},{scaleX:1,transformOrigin:"left center",duration:1},0);
  });
  return ()=>mm.revert();
 },{scope:root});
 return <section ref={root} data-close-scroll data-testid="diagnostic-closing" className="relative isolate overflow-hidden bg-[#062655] py-14 text-white md:py-20 lg:py-24">
  <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 grid grid-cols-10 grid-rows-7 bg-gradient-to-br from-[#093776] via-[#0453cb] to-[#061832]">
   {tiles.map((tile,i)=><div key={i} data-close-tile className="border border-white/[.06]" style={{background:tile.tone===0?"#f58220":tile.tone<4?"#0c3972":tile.tone<7?"#0954c9":tile.tone<9?"#3378db":"#081b3d",filter:tile.tone===0?"saturate(.9)":"none"}}/>)}
  </div>
  <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061832]/90 via-[#062655]/55 to-[#081b3d]/60"/>
  <div className="mx-auto grid max-w-[92rem] items-center gap-7 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.14fr)_minmax(0,.86fr)] lg:gap-14 lg:px-12">
   <div className="min-w-0 rounded-3xl border border-white/15 bg-[#061b3c]/60 p-6 backdrop-blur-[3px] sm:p-9">
    <span data-close-rule aria-hidden className="mb-5 block h-1 w-24 origin-left rounded-full bg-[#f58220]"/>
    <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#ffc18a]" style={{color:"#ffc18a"}}>{fr?"Commençons par votre situation":"Let's start with your situation"}</p>
    <h2 className="mt-4 text-[clamp(2.3rem,4.6vw,4.9rem)] font-semibold leading-[1.04] tracking-[-.04em] text-white" style={{color:"#fff"}}>{fr?"Qu’est-ce qui ralentit votre établissement ?":"What is slowing your institution down?"}</h2>
    <p className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg" style={{color:"#e6efff"}}>{fr?"Racontez-nous une journée de travail : les recherches, les doubles saisies, les décisions difficiles. Ensemble, identifions ce qui mérite d’être simplifié.":"Tell us about a working day: searching for information, entering it twice, making difficult decisions. Together, let's identify what can be simplified."}</p>
   </div>
   <div className="relative isolate overflow-hidden rounded-[1.75rem] border-2 border-white/90 bg-[#f5f8ff] p-5 text-[#101c35] shadow-[0_20px_70px_#06183270] sm:p-9">
    <div data-close-orbit aria-hidden className="relative mb-5 flex h-40 items-center justify-center overflow-hidden rounded-2xl bg-[#e7efff]">
      <svg viewBox="0 0 320 130" className="absolute inset-0 h-full w-full" fill="none"><path d="M0 18 Q90 18 130 65Q90 112 0 112 M0 65H130 M190 65H320 M190 65Q245 25 320 25 M190 65Q245 105 320 105" stroke="#0453cb" strokeWidth="1.4" strokeDasharray="5 7"/><circle cx="45" cy="18" r="5" fill="#f58220"/><circle cx="72" cy="65" r="5" fill="#f58220"/><circle cx="48" cy="112" r="5" fill="#f58220"/><circle cx="286" cy="25" r="5" fill="#0453cb"/><circle cx="286" cy="105" r="5" fill="#0453cb"/></svg>
      <span className="relative grid size-24 place-items-center rounded-2xl border border-[#a4c3ef] bg-white shadow-lg"><Image src="/img/logo-klassci-full.png" width={104} height={40} alt="" className="h-auto w-20"/></span>
    </div>
    <p className="text-sm font-semibold text-[#0340a0]" style={{color:"#0340a0"}}>{fr?"Premier échange gratuit, sans engagement":"Free initial consultation, no obligation"}</p>
    <Link href="/demonstration" data-testid="diagnostic-closing-cta" onClick={()=>track("cta_click",{location:"hub_benefits_demo",locale})} className="mt-4 flex min-h-14 items-center justify-between gap-2 rounded-full bg-[#0453cb] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0340a0] sm:px-5">{fr?"Réserver un diagnostic gratuit":"Book a free consultation"}<ArrowRight className="size-5 shrink-0" aria-hidden/></Link>
    <Link href="/diagnostic" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#0340a0] underline underline-offset-4">{fr?"Faire le point seul, à mon rythme":"Take a self-assessment at my own pace"}<ArrowRight className="size-4" aria-hidden/></Link>
    <p className="mt-3 text-xs leading-relaxed text-[#435a77]">{fr?"Aucun questionnaire requis pour prendre rendez-vous.":"No questionnaire required to arrange an appointment."}</p>
   </div>
  </div>
 </section>
}
