"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const marketingPath=/^\/(fr|en)(?:\/(?:universite|grande-ecole|college|lms|solutions(?:\/[^/]+)?|securite|a-propos))?\/?$/;

/**
 * ScrollTrigger patterns from https://gsap.com/scroll/ and
 * https://gsap.com/docs/v3/GSAP/gsap.matchMedia().
 * Loaded only for the marketing routes; native scroll, no pinned navigation,
 * no animation on forms, portals, dialogs, or the documentation.
 */
export function MarketingScrollMotion(){
 const pathname=usePathname();
 useEffect(()=>{
   if(!marketingPath.test(pathname))return;
   let cancelled=false;
   let cleanup:(()=>void)|undefined;
   const root=document.querySelector<HTMLElement>("main");
   if(!root)return;
   Promise.all([import("gsap"),import("gsap/ScrollTrigger")]).then(([{gsap},{ScrollTrigger}])=>{
     if(cancelled||!root.isConnected)return;
     gsap.registerPlugin(ScrollTrigger);
     const mm=gsap.matchMedia();
     mm.add({"motion":"(prefers-reduced-motion: no-preference)","desktop":"(min-width: 1024px)","mobile":"(max-width: 1023px)","reduced":"(prefers-reduced-motion: reduce)"},context=>{
       const {motion,desktop}=context.conditions as {motion:boolean;desktop:boolean};
       root.dataset.gsapReady=motion?"true":"reduced";
       if(!motion)return;
       const marked=Array.from(root.querySelectorAll<HTMLElement>("[data-gsap-reveal]"));
       // The older product pages do not yet have editorial wrappers. Reveal only
       // section headings, not a whole interactive card or overlapping Motion layers.
       const headings=Array.from(root.querySelectorAll<HTMLElement>("section h2")).filter(el=>!el.closest("[data-gsap-reveal], [data-gsap-no-scroll], dialog"));
       for(const el of [...marked,...headings]){
         // Keep viewport content, keyboard focus and header visible at all times.
         if(el.getBoundingClientRect().top<innerHeight*.70)continue;
         const direction=el.dataset.gsapDirection||"up";
         const x=desktop?(direction==="left"?-32:direction==="right"?32:0):0;
         gsap.fromTo(el,{x,y:25},{x:0,y:0,duration:.72,delay:Math.min(Number(el.dataset.gsapDelay||0),.2),ease:"power3.out",clearProps:"transform",scrollTrigger:{trigger:el,start:"top 88%",once:true}});
       }
       // Real scroll-linked motion, using separate decorative/visual layers.
       root.querySelectorAll<HTMLElement>("[data-gsap-scrub]").forEach((el)=>{
         const figure=el.closest<HTMLElement>("[data-gsap-stage]")||el;
         const kind=el.dataset.gsapScrub;
         const from=kind==="image"?{y:desktop?36:0}:{scale:desktop ? .94 : .98,y:desktop?28:10};
         const to=kind==="image"?{y:desktop?-36:0}:{scale:1,y:0};
         gsap.fromTo(el,from,{...to,ease:"none",transformOrigin:"center center",scrollTrigger:{trigger:figure,start:"top 95%",end:"center 48%",scrub:.65,invalidateOnRefresh:true}});
       });
       root.querySelectorAll<HTMLElement>("[data-gsap-line]").forEach(el=>{
         gsap.fromTo(el,{scaleX:0},{scaleX:1,ease:"none",transformOrigin:"left center",scrollTrigger:{trigger:el.parentElement!,start:"top 92%",end:"top 48%",scrub:.45}});
       });
       const progress=document.querySelector<HTMLElement>("[data-marketing-progress]");
       if(progress)gsap.fromTo(progress,{scaleX:0},{scaleX:1,ease:"none",scrollTrigger:{trigger:document.documentElement,start:0,end:()=>Math.max(1,document.documentElement.scrollHeight-innerHeight),scrub:.25,invalidateOnRefresh:true}});
       return ()=>{delete root.dataset.gsapReady};
     });
     cleanup=()=>{mm.revert();delete root.dataset.gsapReady};
   }).catch(()=>{if(!cancelled)root.dataset.gsapReady="unavailable";});
   return ()=>{cancelled=true;cleanup?.()};
 },[pathname]);
 return null;
}
