"use client";

import Image from "next/image";
import Maximize2 from "lucide-react/dist/esm/icons/maximize-2";
import Minimize2 from "lucide-react/dist/esm/icons/minimize-2";
import X from "lucide-react/dist/esm/icons/x";
import { m, useReducedMotion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { ParallaxMedia } from "./story-motion";
import { storyProofs } from "@/lib/marketing/story-proofs";
import type { StoryKey } from "@/lib/marketing/home-story";

export function StoryProofGallery({story, locale}: {story:StoryKey;locale:"fr"|"en"}) {
  const items=storyProofs[story];
  const [index,setIndex]=useState(0);
  const [opened,setOpened]=useState(false);
  const [zoomed,setZoomed]=useState(false);
  const dialogRef=useRef<HTMLDialogElement>(null);
  const triggerRef=useRef<HTMLButtonElement>(null);
  const scrollRef=useRef<HTMLDivElement>(null);
  const previousOverflow=useRef<string|null>(null);
  const titleId=useId();
  const reduced=useReducedMotion();
  const active=items[index];
  const fr=locale==="fr";
  const label=fr?"Capture réelle · données de démonstration":"Actual screenshot · demo data";
  const enlarge=fr?"Agrandir la capture":"Enlarge screenshot";
  const closeLabel=fr?"Fermer":"Close";
  const zoomLabel=zoomed?(fr?"Ajuster à la fenêtre":"Fit to window"):(fr?"Zoomer":"Zoom in");
  const src=`/img/proofs/${active.id}.webp`;

  // Native showModal puts the viewer in the top layer even inside the moving
  // story frame, makes the page inert and keeps keyboard focus in the viewer.
  const openViewer=()=>{
    const dialog=dialogRef.current;
    if(!dialog||dialog.open)return;
    setZoomed(false);
    dialog.showModal();
    previousOverflow.current=document.body.style.overflow;
    document.body.style.overflow="hidden";
    setOpened(true);
  };
  const restoreScroll=()=>{
    if(previousOverflow.current!==null){
      document.body.style.overflow=previousOverflow.current;
      previousOverflow.current=null;
    }
  };
  const handleClose=()=>{
    restoreScroll();
    setOpened(false);
    setZoomed(false);
    triggerRef.current?.focus({preventScroll:true});
  };
  const closeViewer=()=>{
    restoreScroll();
    dialogRef.current?.close();
    setOpened(false);
    setZoomed(false);
  };
  useEffect(()=>()=>{if(previousOverflow.current!==null)document.body.style.overflow=previousOverflow.current;},[]);

  const dark=story==="gouvernance",jury=story==="scolarite",teaching=story==="enseignement";
  const tabs=<div role="group" aria-label={fr?"Choisir une preuve visuelle":"Choose visual evidence"} className={"story-proof-tabs flex flex-wrap gap-1.5 "+(jury?"border-b border-[#cbd7e8] pb-3":"")}>
    {items.map((item,i)=><button type="button" key={item.id} data-testid={`proof-${story}-${item.id}`} onClick={()=>setIndex(i)} aria-pressed={index===i} className={"min-h-11 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "+(dark?(index===i?"border-white bg-white text-[#081b3d]":"border-white/30 text-white hover:bg-white/10"):(index===i?"border-[#0453cb] bg-[#0453cb] text-white":"border-[#bdcce0] bg-transparent text-[#14345e] hover:bg-white"))}>{item[locale]}</button>)}
  </div>;
  const picture=<div className={"story-proof-stage relative min-w-0 overflow-hidden "+(dark?"rounded-xl border border-[#6e99d6] bg-[#102c5c] shadow-[0_24px_75px_#0006]":jury?"rounded-2xl border border-[#b7c9e0] bg-white shadow-[0_18px_60px_#25456b20]":teaching?"rounded-xl border border-[#bccce5] bg-white shadow-[0_18px_48px_#25456b18]":"rounded-2xl border border-[#b9cce8] bg-white shadow-[0_24px_55px_#203f6f26]")}>
    <div className={"flex h-9 items-center justify-between gap-3 border-b px-3 sm:px-4 "+(dark?"border-white/15 bg-[#14346a] text-white":"border-[#d3deed] bg-[#f7faff] text-[#14345e]")}>
      <span className="flex items-center gap-1.5" aria-hidden><i className="h-2 w-2 rounded-full bg-[#f58220]"/><i className={"h-2 w-2 rounded-full "+(dark?"bg-[#789bd0]":"bg-[#b5c8e4]")}/><i className={"h-2 w-2 rounded-full "+(dark?"bg-[#789bd0]":"bg-[#b5c8e4]")}/></span>
      <span className="truncate text-[10px] font-semibold uppercase tracking-wider">{active[locale]}</span>
      <span className="text-[10px] font-semibold tracking-wide">KLASSCI</span>
    </div>
    <ParallaxMedia>
      <button type="button" ref={triggerRef} data-testid={`story-proof-open-${story}`} aria-haspopup="dialog" aria-label={`${enlarge} : ${active[locale]}`} onClick={openViewer} className="group relative block w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#0453cb]">
        <m.span key={active.id} initial={reduced?false:{opacity:.5,y:8}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.25}} className={"block w-full overflow-hidden "+(jury?"h-[clamp(12rem,38vw,28rem)]":dark?"h-[clamp(12rem,31vw,24rem)]":teaching?"h-[clamp(12rem,35vw,26rem)]":"h-[clamp(15rem,39vw,32rem)]")}>
          <Image src={src} width={active.width} height={active.height} alt={active[locale]} unoptimized className={"h-full w-full "+(active.height>active.width?"object-contain object-center":"object-cover object-top")} />
        </m.span>
        <span aria-hidden className="pointer-events-none absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full border border-[#d5e1f1] bg-white/95 text-[#0340a0] shadow-lg transition-transform group-hover:scale-110 group-focus-visible:scale-110 motion-reduce:transform-none sm:right-4 sm:top-4"><Maximize2 className="h-5 w-5"/></span>
      </button>
    </ParallaxMedia>
  </div>;
  const caption=<div className={"flex flex-wrap items-start justify-between gap-x-4 gap-y-2 "+(dark?"text-[#d9e6fa]":"text-[#45536c]")}>
    <p aria-live="polite" className="min-w-0 max-w-2xl text-sm leading-relaxed" style={{color:dark?"#d9e6fa":"#45536c"}}>{fr?active.frDetail:active.enDetail}</p>
    <span className="inline-flex min-w-0 max-w-full items-start gap-1.5 break-words text-[10px] font-semibold uppercase tracking-widest"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f58220]"/>{label}</span>
  </div>;
  return <div data-testid={`story-gallery-${story}`} data-proof-layout={story} className={"min-w-0 "+(story==="finance"?"rounded-[1.75rem] bg-[#e6efff] p-3 sm:p-6 lg:p-8":dark?"rounded-2xl bg-[#102c5c]/70 p-3 sm:p-5":"")}>
    {jury?<><div className="mb-4">{tabs}</div>{picture}<div className="mt-3">{caption}</div></>:teaching?<div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_13rem] lg:items-start">{picture}<div className="grid gap-4">{tabs}{caption}</div></div>:<>{picture}<div className="mt-4">{tabs}</div><div className="mt-3">{caption}</div></>}
    <dialog ref={dialogRef} aria-labelledby={titleId} data-testid={`story-proof-dialog-${story}`} onClose={handleClose} onCancel={event=>{event.preventDefault();closeViewer();}} onClick={event=>{if(event.target===event.currentTarget)closeViewer();}} className="m-auto w-[94vw] max-w-[90rem] max-h-[94dvh] overflow-hidden rounded-2xl border border-[#d5e1f1] bg-white p-0 text-[#101c35] shadow-[0_24px_100px_#07163366] backdrop:bg-[#071633]/80 backdrop:backdrop-blur-sm">
      <div className="flex max-h-[94dvh] min-h-0 flex-col">
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#d5e1f1] px-4 py-3 sm:gap-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#0453cb] sm:text-xs">{label}</p>
            <h3 id={titleId} className="mt-1 text-sm font-semibold leading-tight text-[#101c35] sm:text-xl">{active[locale]}</h3>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button type="button" data-testid="proof-dialog-zoom" aria-label={zoomLabel} title={zoomLabel} aria-pressed={zoomed} onClick={()=>{setZoomed(v=>!v);scrollRef.current?.scrollTo({left:0,top:0});}} className="grid h-11 w-11 place-items-center rounded-full border border-[#d5e1f1] text-[#0340a0] transition-colors hover:bg-[#e6efff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0453cb]">{zoomed?<Minimize2 className="h-5 w-5" aria-hidden/>:<Maximize2 className="h-5 w-5" aria-hidden/>}</button>
            <button type="button" data-testid="proof-dialog-close" aria-label={closeLabel} title={closeLabel} onClick={closeViewer} className="grid h-11 w-11 place-items-center rounded-full bg-[#0453cb] text-white transition-colors hover:bg-[#0340a0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0453cb]"><X className="h-5 w-5" aria-hidden/></button>
          </div>
        </div>
        <div ref={scrollRef} data-testid="proof-dialog-media" role="region" tabIndex={0} aria-label={fr?"Zone de visualisation de la capture":"Screenshot viewing area"} className={"min-h-0 flex-1 overflow-auto overscroll-contain bg-[#edf3fc] p-3 sm:p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0453cb] "+(zoomed?"cursor-default":"grid place-items-center")}>
          {opened&&<Image src={src} width={active.width} height={active.height} alt={active[locale]} unoptimized className={zoomed?"block max-w-none rounded-lg":"block max-h-[68dvh] max-w-full rounded-lg object-contain"} style={zoomed?{width:active.width,height:"auto"}:{width:"auto",height:"auto"}}/>}
        </div>
        <p className="shrink-0 border-t border-[#d5e1f1] px-4 py-3 text-xs leading-relaxed text-[#45536c] sm:px-6 sm:text-sm">{fr?active.frDetail:active.enDetail}</p>
      </div>
    </dialog>
  </div>;
}
