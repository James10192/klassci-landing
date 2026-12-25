"use client";

import Image from "next/image";
import Maximize2 from "lucide-react/dist/esm/icons/maximize-2";
import { m, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ParallaxMedia } from "./story-motion";
import { storyProofs } from "@/lib/marketing/story-proofs";
import type { StoryKey } from "@/lib/marketing/home-story";

export function StoryProofGallery({story, locale}: {story:StoryKey;locale:"fr"|"en"}) {
  const items=storyProofs[story];
  const [index,setIndex]=useState(0);
  const reduced=useReducedMotion();
  const active=items[index];
  const label=locale==="fr"?"Capture réelle · données de démonstration":"Actual screenshot · demo data";
  const enlarge=locale==="fr"?"Agrandir la capture (nouvel onglet)":"Enlarge screenshot (new tab)";
  const src=`/img/proofs/${active.id}.webp`;
  return <div data-testid={`story-gallery-${story}`} className="min-w-0">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d5e1f1] bg-white px-4 py-3 sm:px-6">
      <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#0340a0]"><span className="h-2 w-2 rounded-full bg-[#0453cb]" aria-hidden/>{label}</span>
      <a target="_blank" rel="noopener noreferrer" href={src} className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-[#0340a0] underline underline-offset-4"><Maximize2 className="h-4 w-4" aria-hidden/>{enlarge}</a>
    </div>
    <div className="bg-[#e6efff] p-3 sm:p-5 lg:p-6">
      <ParallaxMedia>
        <m.div key={active.id} initial={reduced?false:{opacity:0.5,scale:.99}} animate={{opacity:1,scale:1}} transition={{duration:reduced?0:.22}} className="flex h-[clamp(12rem,32vw,29rem)] items-center justify-center bg-[#edf3fc]">
          <Image src={src} width={active.width} height={active.height} alt={active[locale]} sizes="(max-width:1023px) 90vw, 58vw" quality={86} className="max-h-full max-w-full object-contain" style={{width:"auto",height:"auto"}}/>
        </m.div>
      </ParallaxMedia>
    </div>
    <div role="group" aria-label={locale==="fr"?"Choisir une preuve visuelle":"Choose visual evidence"} className="flex flex-wrap gap-2 px-4 pt-4 sm:px-6">
      {items.map((item,i)=><button type="button" key={item.id} data-testid={`proof-${story}-${item.id}`} onClick={()=>setIndex(i)} aria-pressed={index===i} className={"min-h-11 rounded-full border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-sm "+(index===i?"border-[#0453cb] bg-[#0453cb] text-white":"border-border bg-bg-card text-text hover:border-accent")}>{item[locale]}</button>)}
    </div>
    <p aria-live="polite" className="min-h-[3.5rem] px-4 pb-4 pt-3 text-sm leading-relaxed text-text-secondary sm:px-6">{locale==="fr"?active.frDetail:active.enDetail}</p>
  </div>;
}
