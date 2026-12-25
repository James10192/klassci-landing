"use client";

import Image from "next/image";
import Maximize2 from "lucide-react/dist/esm/icons/maximize-2";
import Minimize2 from "lucide-react/dist/esm/icons/minimize-2";
import X from "lucide-react/dist/esm/icons/x";
import { m, useReducedMotion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { ProofIllustration } from "./proof-illustration";
import { storyProofs } from "@/lib/marketing/story-proofs";
import type { StoryKey } from "@/lib/marketing/home-story";

export function StoryProofGallery({story, locale, mode="chapter"}: {story:StoryKey;locale:"fr"|"en";mode?:"chapter"|"hero"}) {
  const items=storyProofs[story];
  const [index,setIndex]=useState(mode==="hero"&&story==="finance"?1:0);
  const [opened,setOpened]=useState(false);
  const [ready,setReady]=useState(false);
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
  const enlarge=fr?"Voir la vraie interface":"View actual interface";
  const scope=mode==="hero"?"hero-":"";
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
  // The native dialog needs its hydrated click handler. A premature click
  // must not be silently lost while the initial client bundle is attaching.
  useEffect(()=>{setReady(true);return ()=>{if(previousOverflow.current!==null)document.body.style.overflow=previousOverflow.current;};},[]);

  const dark=story==="gouvernance",jury=story==="scolarite",teaching=story==="enseignement";
  const tabs=<div role="group" aria-label={fr?"Choisir une preuve visuelle":"Choose visual evidence"} className={"story-proof-tabs flex flex-wrap gap-1.5 "+(jury?"border-b border-[#cbd7e8] pb-3":"")}>
    {items.map((item,i)=><button type="button" key={item.id} data-testid={`${scope}proof-${story}-${item.id}`} onClick={()=>setIndex(i)} disabled={!ready} aria-pressed={index===i} className={"min-h-11 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "+(dark?(index===i?"border-white bg-white text-[#081b3d]":"border-white/30 text-white hover:bg-white/10"):(index===i?"border-[#0453cb] bg-[#0453cb] text-white":"border-[#bdcce0] bg-transparent text-[#14345e] hover:bg-white"))}>{item[locale]}</button>)}
  </div>;
  const picture=<div className={"relative min-w-0 "+(mode==="hero"?"pb-11":"pb-12")}>
      <div className={"relative min-w-0 overflow-hidden "+(mode==="hero"?"min-h-[13rem]":"rounded-2xl border border-[#c2d4eb] bg-[radial-gradient(ellipse_at_15%_10%,#f8fbff_0%,#dbe9fc_70%)] p-4 sm:p-7")}>
        <div data-story-visual={mode==="chapter"?"true":undefined}><m.div key={active.id} initial={reduced?false:{opacity:.65,y:10}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.3}} className={mode==="hero"?"":"mx-auto w-full max-w-[32rem]"}>
          <ProofIllustration proofId={active.id} locale={locale} compact={mode==="hero"}/>
        </m.div></div>
      </div>
      <button type="button" ref={triggerRef} data-testid={`${scope}story-proof-open-${story}`} aria-haspopup="dialog" aria-label={`${enlarge} : ${active[locale]}`} onClick={openViewer} disabled={!ready} className="group absolute inset-0 flex cursor-zoom-in disabled:cursor-wait items-end justify-end rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0453cb]"><span className={"flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors "+(dark&&mode==="chapter"?"border-white/35 bg-white/10 text-white group-hover:bg-white/20":"border-[#b8cbe7] bg-white text-[#0340a0] group-hover:bg-[#e6efff]")}><span>{enlarge}</span><Maximize2 className="h-4 w-4 shrink-0 transition-transform group-hover:scale-110" aria-hidden/></span></button>
  </div>;
  const caption=<div className={"flex flex-wrap items-start justify-between gap-x-4 gap-y-2 "+(dark?"text-[#d9e6fa]":"text-[#45536c]")}>
    <p aria-live="polite" className="min-w-0 max-w-2xl text-sm leading-relaxed" style={{color:dark?"#d9e6fa":"#45536c"}}>{fr?active.frDetail:active.enDetail}</p>
    <span className="inline-flex min-w-0 max-w-full items-start gap-1.5 break-words text-[10px] font-semibold uppercase tracking-widest"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f58220]"/>{fr?"Capture réelle disponible au clic":"Actual screenshot available on click"}</span>
  </div>;
  return <div data-testid={`${scope}story-gallery-${story}`} data-proof-layout={story} className={"min-w-0 "+(mode==="hero"?"":story==="finance"?"rounded-[1.75rem] bg-[#e6efff] p-3 sm:p-6 lg:p-8":dark?"rounded-2xl bg-[#102c5c]/70 p-3 sm:p-5":"")}>
    {mode==="hero"?picture:jury?<div className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)] lg:items-center">{picture}<div className="space-y-4">{tabs}{caption}</div></div>:teaching?<div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_13rem] lg:items-start">{picture}<div className="grid gap-4">{tabs}{caption}</div></div>:<>{picture}<div className="mt-4">{tabs}</div><div className="mt-3">{caption}</div></>}
    <dialog ref={dialogRef} aria-labelledby={titleId} data-testid={`${scope}story-proof-dialog-${story}`} onClose={handleClose} onCancel={event=>{event.preventDefault();closeViewer();}} onClick={event=>{if(event.target===event.currentTarget)closeViewer();}} className="m-auto w-[94vw] max-w-[90rem] max-h-[94dvh] overflow-hidden rounded-2xl border border-[#d5e1f1] bg-white p-0 text-[#101c35] shadow-[0_24px_100px_#07163366] backdrop:bg-[#071633]/80 backdrop:backdrop-blur-sm">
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
