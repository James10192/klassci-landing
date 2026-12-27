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
// with its original sticky-stage architecture and a readable middle hold.
const KEYFRAMES=[
 {p:0,rotX:42,transY:.48,transZ:-30,opacity:0},
 {p:.15,rotX:30,transY:.23,transZ:-10,opacity:1},
 {p:.38,rotX:0,transY:0,transZ:0,opacity:1},
 {p:.64,rotX:0,transY:0,transZ:0,opacity:1},
 {p:.82,rotX:-24,transY:-.20,transZ:30,opacity:1},
 {p:.94,rotX:-36,transY:-.46,transZ:45,opacity:0},
 {p:1,rotX:-36,transY:-.46,transZ:45,opacity:0},
] as const;
const LERP=.08;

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

/** A full-screen sticky stage; native scroll drives the text before releasing it. */
export function PerspectiveTextBridge({locale}:{locale:"fr"|"en"}){
 const section=useRef<HTMLElement>(null),stage=useRef<HTMLDivElement>(null),text=useRef<HTMLDivElement>(null);
 const t=copy[locale];
 useEffect(()=>{
  const el=section.current,screen=stage.current,layer=text.current;
  if(!el||!screen||!layer)return;
  const mq=window.matchMedia("(min-height: 560px) and (prefers-reduced-motion: no-preference)");
  let stop=()=>{};
  const reset=()=>{layer.style.removeProperty("transform");layer.style.removeProperty("opacity");layer.style.removeProperty("will-change");delete el.dataset.perspectiveReady;delete el.dataset.perspectiveProgress};
  const init=()=>{
   stop();reset();
   if(!mq.matches)return;
   const root=getScrollParent(el);
   let frame=0,target=0,current=0,disposed=false;
   const calculate=()=>{
    const rect=el.getBoundingClientRect();
    const rootRect=root instanceof Window?{top:0}:root.getBoundingClientRect();
    const distance=rect.height-screen.getBoundingClientRect().height;
    // Like the useLayouts original, progress is based on the outer track,
    // not the viewport crossing. The sticky stage is exactly one viewport.
    return distance<=0?0:Math.max(0,Math.min(1,(rootRect.top-rect.top)/distance));
   };
   const apply=(p:number)=>{
    const v=interpolateKeyframes(p);
    const y=v.transY*screen.clientHeight;
    layer.style.transform=`rotateX(${v.rotX.toFixed(4)}deg) translate3d(0,${y.toFixed(4)}px,${v.transZ.toFixed(4)}px)`;
    layer.style.opacity=v.opacity.toFixed(4);
    el.dataset.perspectiveProgress=p.toFixed(4);
   };
   const tick=()=>{
    frame=0;if(disposed)return;
    const diff=target-current;
    // A fast scroll must never leave visible text animating after unpinning.
    current=target===0||target===1||Math.abs(diff)<.0001?target:current+diff*LERP;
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
 return <section ref={section} data-testid="home-perspective-text" data-gsap-no-scroll role="region" aria-label={t.kicker} className="perspective-editorial-track relative bg-[#102e56] text-white" style={{"--text":"#fff","--text-secondary":"#d6e4f6"} as React.CSSProperties}>
  <div ref={stage} data-testid="perspective-text-stage" className="perspective-editorial-stage isolate flex items-center justify-center overflow-hidden border-y border-[#134985] px-5 py-16 sm:px-8 sm:py-20">
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[.17]" style={{backgroundImage:"radial-gradient(ellipse at 56% 55%,#559ef4 0%,transparent 62%),linear-gradient(#91b9ff25 1px,transparent 1px),linear-gradient(90deg,#91b9ff25 1px,transparent 1px)",backgroundSize:"100% 100%,44px 44px,44px 44px"}}/>
  <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-56 -z-10 h-[32rem] w-[32rem] rounded-full border border-[#609ce1]/[.23]"/>
  <div aria-hidden="true" className="pointer-events-none absolute -bottom-64 -left-24 -z-10 h-[32rem] w-[32rem] rounded-full border border-[#609ce1]/[.17]"/>
  <div className="mx-auto w-full max-w-[74rem] text-center" style={{perspective:"680px",perspectiveOrigin:"50% 50%"}}>
   <div ref={text} data-testid="perspective-text-layer" className="mx-auto max-w-[62rem]" style={{transformStyle:"preserve-3d",backfaceVisibility:"hidden"}}>
   <p className="mb-5 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[.15em] text-[#d6e4f6]"><span className="size-2 rounded-full bg-[#F58220]" aria-hidden="true"/>{t.kicker}</p>
    <p className="font-sans text-[clamp(1.9rem,4.4vw,4rem)] font-semibold leading-display tracking-[-.04em] text-[#fff]" style={{color:"#fff"}}>{t.opening}</p>
    <h2 className="leading-display mt-3 font-sans text-[clamp(2.1rem,4.8vw,4.4rem)] font-semibold tracking-[-.045em]" style={{color:"#FFC07C"}}>{t.closing}</h2>
   <p className="mx-auto mt-6 max-w-[42rem] text-sm leading-relaxed text-[#d6e4f6] sm:text-base" style={{color:"#d6e4f6"}}>{t.detail}</p>
   </div>
  </div>
   <ChevronDown aria-hidden="true" className="absolute bottom-8 left-1/2 size-5 -translate-x-1/2 text-[#FFC07C]"/>
  </div>
 </section>;
}
