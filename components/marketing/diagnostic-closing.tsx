"use client";
import {useId,useRef} from "react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {useGSAP} from "@gsap/react";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import GraduationCap from "lucide-react/dist/esm/icons/graduation-cap";
import Wallet from "lucide-react/dist/esm/icons/wallet";
import Building2 from "lucide-react/dist/esm/icons/building-2";
import Users from "lucide-react/dist/esm/icons/users";
import {Link} from "@/i18n/navigation";
import Image from "next/image";
import {track} from "@/lib/analytics/track";

gsap.registerPlugin(useGSAP,ScrollTrigger);

type Locale="fr"|"en";
const connections=[
 {path:"M57 74 H105 C193 74 189 170 255 180",startX:57,startY:74,begin:.08,Icon:GraduationCap,fr:"Scolarité",en:"Academic",position:"left-[3%] top-[8%]"},
 {path:"M57 286 H107 C176 286 190 189 255 180",startX:57,startY:286,begin:.48,Icon:Wallet,fr:"Finances",en:"Finance",position:"left-[3%] bottom-[8%]"},
 {path:"M265 180 C330 171 329 74 411 74 H463",startX:265,startY:180,begin:.66,Icon:Building2,fr:"Direction",en:"Leadership",position:"right-[3%] top-[8%]"},
 {path:"M265 180 C330 189 343 286 411 286 H463",startX:265,startY:180,begin:.28,Icon:Users,fr:"Équipes",en:"Teams",position:"right-[3%] bottom-[8%]"},
] as const;

/** Original KLASSCI closing scene: the background has its own continuous,
 * low-frequency motion. Small light signals circulate on solid routed
 * connections. Motion remains decorative, pauses out of view, and becomes
 * static when the user prefers reduced motion. */
function ClosingArtwork({locale,id}:{locale:Locale;id:string}){
 const fr=locale==="fr";
 return <div className="relative min-w-0" data-close-artwork>
  <figure data-close-orbit aria-hidden className="relative mx-auto aspect-[13/9] w-full max-w-[40rem]">
   <svg viewBox="0 0 520 360" fill="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
    <defs>
      <radialGradient id={id+"halo"}><stop stopColor="#6ea8ff" stopOpacity=".24"/><stop offset="1" stopColor="#6ea8ff" stopOpacity="0"/></radialGradient>
      <linearGradient id={id+"wire"} x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox"><stop stopColor="#bfdbff" stopOpacity=".38"/><stop offset=".5" stopColor="#dbeaff" stopOpacity=".92"/><stop offset="1" stopColor="#95bcf6" stopOpacity=".5"/></linearGradient>
    </defs>
    <circle cx="260" cy="180" r="145" fill={"url(#"+id+"halo)"}/>
    <circle cx="260" cy="180" r="106" stroke="#bed9ff" strokeOpacity=".21"/>
    <circle cx="260" cy="180" r="84" stroke="#bed9ff" strokeOpacity=".44"/>
    <circle cx="260" cy="180" r="66" stroke="#dceaff" strokeOpacity=".45" strokeWidth="2"/>
    {connections.map((line,i)=><g key={i}>
      <path d={line.path} stroke={"url(#"+id+"wire)"} strokeWidth="2.2" strokeLinecap="round" data-close-rail={i}/>
      <circle data-close-signal={i} cx={line.startX} cy={line.startY} r="5" fill="#ffac63" stroke="#fff4e6" strokeWidth="1.5"/>
    </g>)}
    <path d="M240 75h40 M260 55v40 M240 285h40 M260 265v40" stroke="#92bbf3" strokeOpacity=".35" strokeWidth="1"/>
   </svg>
   <div className="absolute left-1/2 top-1/2 z-10 grid w-[25.4%] aspect-square -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/95 bg-white shadow-[0_0_65px_#a5cbff55,0_20px_60px_#03183b60]">
    <div className="grid size-[88%] place-items-center rounded-full border border-[#e1ecfc] bg-[#f8faff] p-[10%]">
      <Image src="/img/logo-klassci-full.png" width={180} height={69} alt="" className="h-auto w-full"/>
    </div>
   </div>
   {connections.map(({Icon,position,fr:labelFr,en:labelEn},i)=>
     <div key={i} className={"absolute z-20 flex w-[25%] min-w-0 flex-col items-center gap-1 rounded-xl border border-white/25 bg-[#102d5f]/90 px-1.5 py-2 text-center shadow-[0_8px_24px_#02132c35] sm:gap-1.5 sm:px-2 sm:py-3 "+position}>
       <Icon className="size-4 shrink-0 text-[#ffb76e] sm:size-5" aria-hidden/>
       <span className="block w-full break-words text-[clamp(.59rem,1.5vw,.82rem)] font-semibold leading-tight text-[#e9f2ff]">{fr?labelFr:labelEn}</span>
     </div>
   )}
  </figure>
  <p className="mt-0 flex items-center justify-center gap-2 text-center text-xs leading-relaxed sm:text-sm" style={{color:"#d9e9ff"}}><span className="size-1.5 shrink-0 rounded-full bg-[#f58220]" aria-hidden/>{fr?"Des équipes qui se comprennent, une organisation plus claire.":"Teams that understand each other, a clearer organisation."}</p>
 </div>;
}

export function DiagnosticClosing({locale}:{locale:Locale}){
 const root=useRef<HTMLElement>(null),fr=locale==="fr";
 const id="close"+useId().replace(/[^a-zA-Z0-9_-]/g,"");
 useGSAP(()=>{
  const el=root.current;if(!el)return;
  const mm=gsap.matchMedia(el);
  mm.add("(prefers-reduced-motion: no-preference)",()=>{
   // Scroll establishes the composition; ambient motion continues independently
   // after the scroll timeline has completed, even if the pointer never moves.
   const entrance=gsap.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:el,start:"top 96%",end:"center 56%",scrub:.55,invalidateOnRefresh:true}});
   entrance.fromTo("[data-close-orbit]",{scale:.86,y:25,rotation:-3},{scale:1,y:0,rotation:0,duration:1},0)
     .fromTo("[data-close-rule]",{scaleX:.25},{scaleX:1,transformOrigin:"left center",duration:1},0);

   const motion:gsap.core.Tween[]=[];
   const ribbons=Array.from(el.querySelectorAll<SVGElement>("[data-close-ambient]"));
   ribbons.forEach((layer,i)=>{
     motion.push(gsap.fromTo(layer,{xPercent:i===0?-5:4,yPercent:i===0?-3:5,rotation:i===0?-2:3,opacity:i===0?.82:.65},
       {xPercent:i===0?8:-7,yPercent:i===0?4:-6,rotation:i===0?3:-4,opacity:1,duration:i===0?10:14,yoyo:true,repeat:-1,ease:"sine.inOut",paused:true,transformOrigin:"50% 50%"}));
   });

   // Route signals by path length, not CSS position guesses. Every moving
   // dot shares the same SVG coordinate space as its wire on every viewport.
   connections.forEach((line,i)=>{
     const rail=el.querySelector<SVGPathElement>('[data-close-rail="'+i+'"]');
     const dot=el.querySelector<SVGCircleElement>('[data-close-signal="'+i+'"]');
     if(!rail||!dot)return;
     const routeLength=rail.getTotalLength();
     const travel={progress:0};
     const move=()=>{
       const t=(travel.progress+line.begin)%1;
       const point=rail.getPointAtLength(t*routeLength);
       dot.setAttribute("cx",String(point.x));
       dot.setAttribute("cy",String(point.y));
       // Fade around the wrapping point; no sharp jump across a connection.
       dot.setAttribute("opacity",String(Math.min(1,t*12,(1-t)*12)));
     };
     motion.push(gsap.to(travel,{progress:1,duration:3.4+i*.4,ease:"none",repeat:-1,paused:true,onUpdate:move}));
     move();
   });

   let visible=false;
   const setRunning=()=>{
     const running=visible&&!document.hidden;
     motion.forEach(tween=>tween.paused(!running));
     el.dataset.closeAmbient=running?"playing":"paused";
   };
   const observer=new IntersectionObserver(entries=>{
     visible=entries.some(entry=>entry.isIntersecting);
     setRunning();
   },{threshold:.08});
   observer.observe(el);
   document.addEventListener("visibilitychange",setRunning);
   return ()=>{
     observer.disconnect();
     document.removeEventListener("visibilitychange",setRunning);
     motion.forEach(tween=>tween.kill());
     el.querySelectorAll<SVGCircleElement>("[data-close-signal]").forEach((dot,i)=>{
       dot.setAttribute("cx",String(connections[i].startX));
       dot.setAttribute("cy",String(connections[i].startY));
       dot.removeAttribute("opacity");
     });
     delete el.dataset.closeAmbient;
   };
  });
  return ()=>mm.revert();
 },{scope:root});

 return <section ref={root} data-close-scroll data-testid="diagnostic-closing" className="relative isolate overflow-hidden bg-[#061a3e] py-16 text-white md:py-24 lg:py-28">
  {/* A continuous field, not a checkerboard: broad translucent streams
      are layered across the section behind the text and connected diagram. */}
  <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 overflow-hidden bg-[radial-gradient(ellipse_at_85%_18%,#1b63ca_0%,#123c7a_39%,#061a3e_78%)]">
   <svg data-close-ambient="north" viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" className="absolute -left-[12%] -top-[18%] h-[140%] w-[124%]">
    <defs>
      <linearGradient id={id+"blueRibbon"} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#dcecff" stopOpacity=".47"/><stop offset=".52" stopColor="#428cf7" stopOpacity=".76"/><stop offset="1" stopColor="#0757c9" stopOpacity=".16"/></linearGradient>
      <linearGradient id={id+"lightRibbon"} x1="0" y1="1" x2="1" y2="0"><stop stopColor="#276bc4" stopOpacity=".1"/><stop offset=".6" stopColor="#89b5fb" stopOpacity=".5"/><stop offset="1" stopColor="#dfeaff" stopOpacity=".18"/></linearGradient>
    </defs>
    <path d="M-250 80 C70 -105 230 12 500 140 C780 280 1050 137 1720 -80" fill="none" stroke={"url(#"+id+"blueRibbon)"} strokeWidth="135"/>
    <path d="M-220 280 C90 95 312 176 590 299 C910 443 1140 310 1680 95" fill="none" stroke={"url(#"+id+"lightRibbon)"} strokeWidth="108"/>
    <path d="M-210 353 C104 168 337 251 610 370 C940 514 1170 383 1700 177" fill="none" stroke="#83b6ff" strokeOpacity=".3" strokeWidth="1.6"/>
   </svg>
   <svg data-close-ambient="south" viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" className="absolute -left-[12%] -top-[18%] h-[140%] w-[124%]">
     <defs><linearGradient id={id+"amberRibbon"} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f58220" stopOpacity=".04"/><stop offset=".6" stopColor="#f58220" stopOpacity=".36"/><stop offset="1" stopColor="#ffb66c" stopOpacity=".9"/></linearGradient></defs>
     <path d="M-250 790 C100 600 421 372 730 480 C1000 574 1180 516 1720 330" fill="none" stroke="#1861be" strokeOpacity=".47" strokeWidth="175"/>
     <path d="M-240 890 C170 685 450 478 745 580 C1010 672 1220 586 1700 408" fill="none" stroke={"url(#"+id+"amberRibbon)"} strokeWidth="44"/>
     <path d="M-240 860 C170 655 450 448 745 550 C1010 642 1220 556 1700 378" fill="none" stroke="#ffbd86" strokeOpacity=".58" strokeWidth="2.6"/>
   </svg>
  </div>
  <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#061a3e]/90 via-[#061a3e]/50 to-[#061a3e]/10"/>
  <div className="mx-auto grid max-w-[92rem] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,.96fr)] lg:gap-10 lg:px-12">
   <div className="min-w-0">
    <div className="flex items-center gap-3"><span data-close-rule aria-hidden className="block h-[3px] w-10 origin-left rounded-full bg-[#f58220]"/><p className="font-mono text-[11px] font-semibold uppercase tracking-[.18em] text-[#ffbd86]" style={{color:"#ffbd86"}}>{fr?"Commençons par votre situation":"Let's start with your situation"}</p></div>
    <h2 className="mt-5 max-w-[15ch] text-[clamp(2.55rem,5.5vw,5.6rem)] font-semibold leading-[1.025] tracking-[-.055em]" style={{color:"#fff"}}>{fr?<>Qu’est-ce qui ralentit<br className="hidden xl:block"/> votre <span style={{color:"#ffaf66"}}>établissement&nbsp;?</span></>:<>What is slowing your <span style={{color:"#ffaf66"}}>institution&nbsp;down?</span></>}</h2>
    <p className="mt-6 max-w-[36rem] text-base leading-relaxed sm:text-lg" style={{color:"#e3efff"}}>{fr?"Racontez-nous le quotidien de vos équipes. Nous prendrons le temps d’identifier avec vous les opérations qui méritent vraiment d’être simplifiées.":"Tell us about your teams’ working day. Together, we'll take the time to identify operations that really deserve to be simplified."}</p>
    <div className="mt-9 flex flex-wrap items-center gap-4">
     <Link href="/demonstration" data-testid="diagnostic-closing-cta" onClick={()=>track("cta_click",{location:"hub_benefits_demo",locale})} className="group inline-flex min-h-14 items-center justify-center gap-4 rounded-full bg-[#f58220] px-5 py-3 text-sm font-bold text-[#081b3d] shadow-[0_14px_40px_#06112455] transition-colors hover:bg-[#ffae67] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-7">{fr?"Réserver un diagnostic gratuit":"Book a free consultation"}<ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden/></Link>
     <Link href="/diagnostic" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#a4c5f3]/70 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{fr?"Faire le point à mon rythme":"Take a self-assessment"}<ArrowRight className="size-4 shrink-0" aria-hidden/></Link>
    </div>
    <p className="mt-5 text-sm leading-relaxed" style={{color:"#cbdcf4"}}>{fr?"Premier échange gratuit et sans engagement. Aucun questionnaire requis pour prendre rendez-vous.":"Free initial consultation without obligation. No questionnaire required to book an appointment."}</p>
   </div>
   <ClosingArtwork locale={locale} id={id}/>
  </div>
 </section>
}
