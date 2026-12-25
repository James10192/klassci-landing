"use client";

/*
 * Adapted from useLayouts Perspective Text Scroll by Urvish Mali.
 * https://github.com/iurvish/uselayouts/blob/main/registry/default/example/perspective-text-scroll.tsx
 * Original MIT license:
 * MIT License
 * 
 * Copyright (c) 2025 Urvish Mali
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

import {useEffect,useRef} from "react";
import ChevronDown from "lucide-react/dist/esm/icons/chevron-down";

// Preserve the upstream scroll-linked perspective and eased interpolation,
// adapting the distance and opacity to a normal-flow editorial transition.
const KEYFRAMES=[
 {p:0,rotX:26,transY:64,transZ:-25,opacity:.58},
 {p:.3,rotX:0,transY:0,transZ:0,opacity:1},
 {p:.7,rotX:0,transY:0,transZ:0,opacity:1},
 {p:1,rotX:-19,transY:-48,transZ:-18,opacity:.65},
] as const;
const LERP=.10;

function getScrollParent(node:HTMLElement):HTMLElement|Window{
 let parent=node.parentElement;
 while(parent){
  const {overflow,overflowY}=getComputedStyle(parent);
  if(/(auto|scroll|overlay)/.test(overflowY)||/(auto|scroll|overlay)/.test(overflow))return parent;
  parent=parent.parentElement;
 }
 return window;
}

function interpolateKeyframes(progress:number){
 const p=Math.min(1,Math.max(0,progress));
 for(let i=0;i<KEYFRAMES.length-1;i++){
  const a=KEYFRAMES[i]!,b=KEYFRAMES[i+1]!;
  if(p>=a.p&&p<=b.p){
   const t=(p-a.p)/(b.p-a.p);
   return {rotX:a.rotX+(b.rotX-a.rotX)*t,transY:a.transY+(b.transY-a.transY)*t,transZ:a.transZ+(b.transZ-a.transZ)*t,opacity:a.opacity+(b.opacity-a.opacity)*t};
  }
 }
 return KEYFRAMES[KEYFRAMES.length-1]!;
}

const copy={
 fr:{kicker:"Une autre façon de travailler",opening:"Une école ne se résume pas à des dossiers.",closing:"Elle avance quand ses équipes avancent ensemble.",detail:"Finances, scolarité, enseignement et direction : une vision commune."},
 en:{kicker:"A different way to work",opening:"A school is more than its records.",closing:"It moves forward when its teams move forward together.",detail:"Finance, academic affairs, teaching and leadership: a shared view."},
} as const;

/** One editorial beat in normal document flow, not a second pinned scene. */
export function PerspectiveTextBridge({locale}:{locale:"fr"|"en"}){
 const section=useRef<HTMLElement>(null),text=useRef<HTMLDivElement>(null);
 const t=copy[locale];
 useEffect(()=>{
  const el=section.current,layer=text.current;
  if(!el||!layer)return;
  const mq=window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
  let stop=()=>{};
  const reset=()=>{layer.style.removeProperty("transform");layer.style.removeProperty("opacity");layer.style.removeProperty("will-change");delete el.dataset.perspectiveReady};
  const init=()=>{
   stop();reset();
   if(!mq.matches)return;
   const root=getScrollParent(el);
   let frame=0,target=0,current=0,disposed=false;
   const calculate=()=>{
    const rect=el.getBoundingClientRect();
    const rootRect=root instanceof Window?{top:0}:root.getBoundingClientRect();
    const h=root instanceof Window?window.innerHeight:root.clientHeight;
    const top=rect.top-rootRect.top;
    // Full effect is complete by the centre of the section's natural
    // viewport crossing; no sticky/pinned height or new scroll machinery.
    const start=h*.94,end=-rect.height*.45;
    return Math.max(0,Math.min(1,(start-top)/(start-end)));
   };
   const apply=(p:number)=>{
    const v=interpolateKeyframes(p);
    layer.style.transform=`rotateX(${v.rotX.toFixed(4)}deg) translate3d(0,${v.transY.toFixed(4)}px,${v.transZ.toFixed(4)}px)`;
    layer.style.opacity=v.opacity.toFixed(4);
   };
   const tick=()=>{
    frame=0;if(disposed)return;
    const diff=target-current;
    current=Math.abs(diff)<.0001?target:current+diff*LERP;
    apply(current);
    if(current!==target)frame=requestAnimationFrame(tick);
    else layer.style.removeProperty("will-change");
   };
   const update=()=>{
    target=calculate();
    if(!frame&&Math.abs(target-current)>.0001){
     layer.style.willChange="transform, opacity";
     frame=requestAnimationFrame(tick);
    }
   };
   target=current=calculate();
   apply(current);el.dataset.perspectiveReady="true";
   root.addEventListener("scroll",update,{passive:true});
   window.addEventListener("resize",update,{passive:true});
   stop=()=>{disposed=true;root.removeEventListener("scroll",update);window.removeEventListener("resize",update);cancelAnimationFrame(frame);reset()};
  };
  init();mq.addEventListener("change",init);
  return()=>{mq.removeEventListener("change",init);stop();reset()};
 },[]);
 return <section ref={section} data-testid="home-perspective-text" data-gsap-no-scroll role="region" aria-label={t.kicker} className="relative isolate overflow-hidden border-y border-[#134985] bg-[#102e56] px-5 py-16 text-white sm:px-8 sm:py-20 lg:flex lg:min-h-[27rem] lg:items-center lg:py-16" style={{"--text":"#fff","--text-secondary":"#d6e4f6"} as React.CSSProperties}>
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[.17]" style={{backgroundImage:"radial-gradient(ellipse at 56% 55%,#559ef4 0%,transparent 62%),linear-gradient(#91b9ff25 1px,transparent 1px),linear-gradient(90deg,#91b9ff25 1px,transparent 1px)",backgroundSize:"100% 100%,44px 44px,44px 44px"}}/>
  <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-56 -z-10 h-[32rem] w-[32rem] rounded-full border border-[#609ce1]/[.23]"/>
  <div aria-hidden="true" className="pointer-events-none absolute -bottom-64 -left-24 -z-10 h-[32rem] w-[32rem] rounded-full border border-[#609ce1]/[.17]"/>
  <div className="mx-auto w-full max-w-[74rem] text-center" style={{perspective:"680px",perspectiveOrigin:"50% 50%"}}>
   <p className="mb-5 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[.15em] text-[#d6e4f6]"><span className="size-2 rounded-full bg-[#F58220]" aria-hidden="true"/>{t.kicker}</p>
   <div ref={text} data-testid="perspective-text-layer" className="mx-auto max-w-[62rem]" style={{transformStyle:"preserve-3d",backfaceVisibility:"hidden"}}>
    <p className="font-sans text-[clamp(1.9rem,4.4vw,4rem)] font-semibold leading-[1.13] tracking-[-.04em] text-[#fff]" style={{color:"#fff"}}>{t.opening}</p>
    <h2 className="mt-3 font-sans text-[clamp(2.1rem,4.8vw,4.4rem)] font-semibold leading-[1.09] tracking-[-.045em]" style={{color:"#FFC07C"}}>{t.closing}</h2>
   </div>
   <p className="mx-auto mt-6 max-w-[42rem] text-sm leading-relaxed text-[#d6e4f6] sm:text-base" style={{color:"#d6e4f6"}}>{t.detail}</p>
   <ChevronDown aria-hidden="true" className="mx-auto mt-6 size-5 text-[#FFC07C]"/>
  </div>
 </section>;
}
