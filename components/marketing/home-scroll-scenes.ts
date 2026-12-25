import type { gsap as GSAP } from "gsap";

/**
 * Editorial choreography for the home page. Called inside the route's
 * gsap.matchMedia context; that context owns every tween/ScrollTrigger.
 * Each scene has a stable, unanimated trigger. Interactive parents, native
 * dialogs, Motion layout projections, marquee and folder flap stay untouched.
 */
export function installHomeScrollScenes(root:HTMLElement,gsap:typeof GSAP,desktop:boolean){
 const home=root.querySelector("[data-testid=editorial-hero]");
 if(!home)return;
 const all=(selector:string,scope:ParentNode=root)=>Array.from(scope.querySelectorAll<HTMLElement>(selector));
 const one=(selector:string,scope:ParentNode=root)=>scope.querySelector<HTMLElement>(selector);
 const play=(trigger:HTMLElement,start="top 94%",end="top 43%")=>({
   trigger,start,end,scrub:.48,invalidateOnRefresh:true,
 });
 // Folders: enter as an ordered row without fighting the flap/hover animation.
 // Only their decorative sleeves move; the button's hitbox remains stable.
 for(const [i,button] of all("[data-folder-scroll]").entries()){
   const sleeve=one("[data-folder-sleeve]",button);
   if(!sleeve)continue;
   gsap.fromTo(sleeve,{y:desktop?44+i*12:30,scale:desktop?.86:.94,opacity:.68},
     {y:0,scale:1,opacity:1,ease:"none",scrollTrigger:play(button)});
 }
 // Four distinct proof chapters: console glides in, jury document unfolds,
 // audit arrives diagonally, teaching board settles from above. The reveal
 // is confined to the illustration, not the button or actual evidence dialog.
 const proofMotion:Record<string,{x:number;y:number;scale:number;rotation:number}>={
   finance:{x:64,y:44,scale:.86,rotation:-2},
   scolarite:{x:0,y:64,scale:.91,rotation:0},
   gouvernance:{x:-72,y:30,scale:.88,rotation:-3.5},
   enseignement:{x:0,y:-54,scale:.88,rotation:2},
 };
 for(const chapter of all("[data-layout][data-story-scroll]")){
   const story=chapter.dataset.storyScroll!;
   const visual=one("[data-story-visual]",chapter);
   if(visual){
     const stage=visual.parentElement!;
     const motion=proofMotion[story];
     if(motion){
       gsap.fromTo(visual,{x:desktop?motion.x:0,y:desktop?motion.y:(motion.y<0?-20:28),scale:desktop?motion.scale:.94,rotation:desktop?motion.rotation:0,opacity:.80},
         {x:0,y:0,scale:1,rotation:0,opacity:1,ease:"none",scrollTrigger:play(stage,"top 96%","center 54%")});
     }
   }
   for(const [i,step] of all("[data-story-step]",chapter).entries()){
     const rail=one("[data-step-rule]",step),label=one("[data-step-content]",step);
     const tl=gsap.timeline({defaults:{ease:"none"},scrollTrigger:play(step,"top 95%","top 56%")});
     if(rail)tl.fromTo(rail,{scaleX:0},{scaleX:1,duration:.55,transformOrigin:"left center"},0);
     if(label)tl.fromTo(label,{y:desktop?34+i*8:20,opacity:.72},{y:0,opacity:1,duration:1},.08);
   }
   const outcome=one("[data-story-result]",chapter);
   if(outcome){
     const line=one("[data-result-rule]",outcome);
     if(line)gsap.fromTo(line,{scaleX:0},{scaleX:1,ease:"none",transformOrigin:"left center",scrollTrigger:play(outcome,"top 94%","top 57%")});
   }
 }
 // Story proof from an actual client: background moves independently while
 // quote sheet and the two factual highlights settle into place.
 const testimonial=one("[data-testimonial-scroll]");
 if(testimonial){
   const photo=one("[data-testimonial-photo]",testimonial),card=one("[data-testimonial-card]",testimonial);
   if(photo)gsap.fromTo(photo,{scale:1.16,y:desktop?32:0},{scale:1.10,y:desktop?-24:0,ease:"none",scrollTrigger:play(testimonial,"top bottom","bottom top")});
   if(card)gsap.fromTo(card,{x:desktop?58:0,y:desktop?45:22,scale:.96},{x:0,y:0,scale:1,ease:"none",scrollTrigger:play(testimonial,"top 95%","center 59%")});
   for(const [i,point] of all("[data-testimonial-point]",testimonial).entries())gsap.fromTo(point,{y:desktop?25+i*16:16},{y:0,ease:"none",scrollTrigger:play(point,"top 96%","top 60%")});
 }
 // Editions: decorative icon and copy enter in opposition; hover expansion
 // stays with Motion, never GSAP's pinned/layout transform.
 for(const [i,card] of all("[data-edition-scroll]").entries()){
   const icon=one("[data-edition-icon]",card),copy=one("[data-edition-copy]",card),orbit=one("[data-edition-orbit]",card);
   const tl=gsap.timeline({defaults:{ease:"none"},scrollTrigger:play(card,"top 96%","center 58%")});
   if(orbit)tl.fromTo(orbit,{scale:.55,rotation:desktop?24:0},{scale:1,rotation:0,duration:1},0);
   if(icon)tl.fromTo(icon,{y:desktop?34:18,scale:.68,rotation:desktop?(i%2?12:-12):0},{y:0,scale:1,rotation:0,duration:.8},0);
   if(copy)tl.fromTo(copy,{y:desktop?-35-i*7:-22},{y:0,duration:1},0);
 }
 // Nine impact cards: each row responds to its own position, including
 // the bottom rows on mobile. The m.article hover transform is independent.
 for(const [i,card] of all("[data-impact-scroll]").entries()){
   const content=one("[data-impact-content]",card),badge=one("[data-impact-badge]",card);
   const tl=gsap.timeline({defaults:{ease:"none"},scrollTrigger:play(card,"top 98%","center 59%")});
   if(content)tl.fromTo(content,{y:desktop?18+(i%3)*3:15,scale:.94,opacity:.76},{y:0,scale:1,opacity:1,duration:1},0);
   if(badge)tl.fromTo(badge,{scale:.74},{scale:1,duration:.65,transformOrigin:"left center"},.12);
 }
 // Resources: an arrow travels towards the edge of each independent link.
 for(const [i,link] of all("[data-tool-scroll]").entries()){
   const arrow=one("[data-tool-arrow]",link);
   if(arrow)gsap.fromTo(arrow,{x:desktop?-27-i*5:-14,scale:.75},{x:0,scale:1,ease:"none",scrollTrigger:play(link,"top 96%","top 68%")});
 }
 const close=one("[data-close-scroll]");
 if(close){
   const orbit=one("[data-close-orbit]",close),line=one("[data-close-rule]",close);
   const tl=gsap.timeline({defaults:{ease:"none"},scrollTrigger:play(close,"top 95%","center 56%")});
   if(orbit)tl.fromTo(orbit,{scale:.48,x:desktop?110:45,rotation:-22,opacity:.25},{scale:1,x:0,rotation:0,opacity:1,duration:1});
   if(line)tl.fromTo(line,{scaleX:0},{scaleX:1,transformOrigin:"left center",duration:.85},0);
 }
}
