"use client";

import Image from "next/image";
import {useEffect,useRef,useState} from "react";
import Play from "lucide-react/dist/esm/icons/play";
import X from "lucide-react/dist/esm/icons/x";
import {track} from "@/lib/analytics/track";

const video="/videos/testimonial.mp4";
const poster="/img/temoignages/nadege-mangoua.webp";
const schoolName="École Spéciale du Bâtiment et des Travaux Publics";
const schoolCampus="Yamoussoukro";
const schoolLogo="/img/clients/esbtp.png";

/** Actual KLASSCI interview. Identity and quotation are checked against the
 * subtitles (00:06–00:10 and 01:05–01:10). No invented performance metrics. */
export function ClientTestimonial({locale}:{locale:"fr"|"en"}){
 const fr=locale==="fr";
 const dialog=useRef<HTMLDialogElement>(null),opener=useRef<HTMLButtonElement>(null),player=useRef<HTMLVideoElement>(null);
 const previousOverflow=useRef("");
 const isOpen=useRef(false),tracked=useRef(false);
 useEffect(()=>()=>{if(isOpen.current)document.body.style.overflow=previousOverflow.current},[]);
 const [open,setOpen]=useState(false);
 const [error,setError]=useState(false);
 const close=()=>{
   player.current?.pause();
   isOpen.current=false;
   setOpen(false);
   if(dialog.current?.open)dialog.current.close();
   document.body.style.overflow=previousOverflow.current;
   opener.current?.focus({preventScroll:true});
 };
 const show=()=>{
   if(!dialog.current||dialog.current.open)return;
   previousOverflow.current=document.body.style.overflow;isOpen.current=true;
   setError(false);setOpen(true);dialog.current.showModal();
   document.body.style.overflow="hidden";
 };
 return <section id="temoignage-esbtp" data-testid="esbtp-testimonial" data-testimonial-scroll aria-labelledby="esbtp-testimonial-heading" className="relative isolate scroll-mt-20 overflow-hidden bg-[#081b3d] text-white">
  <div aria-hidden data-testimonial-photo className="absolute inset-0 -z-20 lg:right-[37%] lg:[mask-image:linear-gradient(to_right,#000_0%,#000_73%,transparent_100%)]">
    <Image src="/img/temoignages/esbtp-yamoussoukro-2215.webp" alt="" fill sizes="100vw" className="object-cover object-[50%_20%]" quality={85}/>
  </div>
  <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061630]/30 via-[#061630]/65 to-[#061630]/95"/>
  <div className="mx-auto grid min-h-[36rem] max-w-[92rem] items-end gap-7 px-5 py-12 sm:px-8 md:py-16 lg:grid-cols-[minmax(0,.91fr)_minmax(0,1.09fr)] lg:gap-14 lg:px-12 lg:py-20">
    <div className="min-w-0 space-y-4 self-end">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-[#081b3d]/65 px-3 py-1.5 text-xs font-semibold"><span className="size-2 rounded-full bg-[#f58220]"/>{fr?"Parole d’établissement":"School voices"}</span>
      <div className="w-fit rounded-xl bg-white p-2.5 shadow-lg"><Image src={schoolLogo} alt="" width={185} height={141} className="h-20 w-auto object-contain sm:h-24"/></div>
      <h2 id="esbtp-testimonial-heading" data-gsap-title lang="fr" className="max-w-[19ch] font-sans text-[clamp(2rem,3.9vw,4.2rem)] font-semibold leading-[1.03] tracking-[-.035em] text-white" style={{color:"#fff"}}>{schoolName}</h2>
      <p className="text-sm font-semibold text-white">{schoolCampus} · Côte d’Ivoire</p>
      <p className="text-xs text-white" style={{color:"#fff"}}>{fr?"Photo du campus de Yamoussoukro":"Photo of the Yamoussoukro campus"}</p>
    </div>
    <div className="min-w-0 space-y-3">
      <article data-testimonial-card className="overflow-hidden rounded-[1.5rem] border border-white/70 bg-[#f6f8fc] text-[#101c35] shadow-[0_20px_65px_#05183265]">
        <div className="grid min-w-0 items-stretch gap-0 sm:grid-cols-[minmax(0,1fr)_minmax(9rem,.56fr)]">
          <div className="flex min-w-0 flex-col justify-center p-5 sm:p-7 lg:p-9">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#0453cb]">{fr?"Témoignage client":"Client testimonial"}</p>
            <span aria-hidden className="mt-4 block font-serif text-6xl leading-[.65] text-[#f58220]">“</span>
            <blockquote lang={fr?"fr":"en"} className="mt-2 text-[clamp(1.5rem,2.8vw,2.55rem)] font-semibold leading-[1.17] tracking-tight">
              {fr?"KLASSCI nous facilite la tâche, notamment dans l’édition de nos bulletins.":"KLASSCI makes our work easier, particularly when preparing our report cards."}
            </blockquote>
            <p className="mt-5 text-base font-semibold" style={{color:"#101c35"}}>Nadège Mangoua</p>
            <p className="mt-1 text-sm leading-snug text-[#435a77]">{fr?"Directrice des études":"Director of Studies"} · {schoolCampus}</p>
            {!fr&&<p className="mt-2 text-xs text-[#435a77]">Translated from the original French interview.</p>}
          </div>
          <button ref={opener} data-testid="esbtp-testimonial-play" type="button" onClick={show} className="group relative isolate min-h-[16rem] overflow-hidden bg-[#081b3d] text-left text-white focus-visible:z-10 focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#f58220] focus-visible:outline-offset-[-5px] sm:min-h-[22rem]" aria-haspopup="dialog" aria-label={fr?"Regarder le témoignage complet de Nadège Mangoua":"Watch Nadège Mangoua’s full interview"}>
            <Image src={poster} alt="" fill sizes="(max-width:639px) 94vw, (max-width:1023px) 35vw, 20vw" className="object-cover object-[50%_37%] transition-transform duration-500 group-hover:scale-[1.04]"/>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#081b3d] via-[#081b3d]/5 to-transparent"/>
            <span aria-hidden className="absolute bottom-5 right-4 z-10 grid size-12 place-items-center rounded-full border border-white bg-white/95 text-[#0453cb] shadow-lg transition group-hover:scale-105"><Play className="ml-1 size-6 fill-current"/></span>
            <span className="absolute inset-x-0 bottom-0 block p-4 pr-20"><strong className="block text-sm">{fr?"Voir la vidéo":"Watch the video"}</strong><span className="mt-1 block font-mono text-[11px]">1 min 20 s · FR</span></span>
          </button>
        </div>
      </article>
      <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
       <div data-testimonial-point className="rounded-xl border border-white/60 bg-white/95 p-4 text-[#101c35] sm:p-5"><span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0453cb]">01 · {fr?"Au quotidien":"Daily work"}</span><p className="mt-2 text-lg font-semibold leading-tight">{fr?"L’édition des bulletins":"Preparing report cards"}</p></div>
       <div data-testimonial-point className="rounded-xl border border-[#6ba4f1]/50 bg-[#0b2b5b]/95 p-4 text-white sm:p-5"><span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#ffba7d]">02 · {fr?"Contrôle":"Checks"}</span><p className="mt-2 text-lg font-semibold leading-tight" style={{color:"#fff"}}>{fr?"Vérifier avant d’éditer, pour limiter les erreurs":"Checking before publishing to limit errors"}</p></div>
      </div>
      <p className="rounded-xl bg-[#081b3d]/80 p-3 text-xs leading-relaxed text-[#e4ecff]">{fr?"Extrait de l’entretien original · 1:06–1:10 · en français.":"Excerpt from the original interview · 1:06–1:10 · in French."}</p>
    </div>
  </div>
  <dialog ref={dialog} data-testid="esbtp-testimonial-dialog" aria-labelledby="esbtp-video-title" onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}} className="m-auto max-h-[94dvh] w-[min(94vw,44rem)] max-w-none overflow-y-auto rounded-2xl border border-white/30 bg-[#081b3d] p-0 text-white shadow-2xl backdrop:bg-[#061630]/80 backdrop:backdrop-blur-sm">
    <div className="flex items-center justify-between gap-4 border-b border-white/20 p-4 sm:px-6">
      <div><h3 id="esbtp-video-title" className="text-base font-semibold text-white">Nadège Mangoua</h3><p lang="fr" className="mt-1 text-xs text-[#d7e5fb]">{schoolName} · {schoolCampus}</p><p className="mt-1 text-xs text-[#d7e5fb]">{fr?"Témoignage original · français":"Original French interview"}</p></div>
      <button type="button" data-testid="esbtp-testimonial-close" onClick={close} autoFocus aria-label={fr?"Fermer la vidéo":"Close video"} className="grid size-11 shrink-0 place-items-center rounded-full border border-white/60 hover:bg-white/15"><X className="size-5" aria-hidden/></button>
    </div>
    {open&&<div className="grid min-w-0 place-items-center p-3 sm:p-5">
      <video ref={player} data-testid="esbtp-testimonial-video" src={video} poster={poster} controls autoPlay playsInline preload="metadata" onPlay={()=>{if(!tracked.current){tracked.current=true;track("video_play",{locale})}}} onError={()=>setError(true)} className="max-h-[69dvh] max-w-full rounded-lg bg-black" aria-label={fr?"Témoignage de Nadège Mangoua":"Nadège Mangoua’s interview"}/>
      {error&&<p role="status" className="mt-3 text-sm text-white">{fr?"Lecture impossible.":"Playback unavailable."} <a href={video} className="underline">{fr?"Ouvrir la vidéo":"Open video"}</a></p>}
    </div>}
  </dialog>
 </section>
}
