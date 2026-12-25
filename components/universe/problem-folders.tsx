"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { ProblemDossier } from "./problem-dossier";
import { gsap } from "gsap";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right";
import Receipt from "lucide-react/dist/esm/icons/receipt";
import GraduationCap from "lucide-react/dist/esm/icons/graduation-cap";
import ShieldCheck from "lucide-react/dist/esm/icons/shield-check";
import CalendarClock from "lucide-react/dist/esm/icons/calendar-clock";
import { homeStory, storyKeys, type StoryKey } from "@/lib/marketing/home-story";

// Visual reference: React Bits Folder https://reactbits.dev/components/folder.
// Independent CSS geometry: the paper rises and the front flap opens, not the page layout.
gsap.registerPlugin(useGSAP);
const config=[
 {Icon:Receipt,tab:"#0340a0",face:"#0453cb",ink:"#fff",fr:"Paiements",en:"Payments"},
 {Icon:GraduationCap,tab:"#294b78",face:"#426b9b",ink:"#fff",fr:"Scolarité",en:"Academic records"},
 {Icon:ShieldCheck,tab:"#c4550e",face:"#f58220",ink:"#101c35",fr:"Traçabilité",en:"Audit trail"},
 {Icon:CalendarClock,tab:"#a9c7ed",face:"#dceafd",ink:"#09264e",fr:"Enseignement",en:"Teaching"}
] as const;

export function ProblemFolders({locale,selected,onSelect}:{locale:"fr"|"en";selected:StoryKey;onSelect:(key:StoryKey)=>void}){
 const s=homeStory[locale];
 const [opened,setOpened]=useState<StoryKey|null>(null);
 const [show,setShow]=useState(false);
 const root=useRef<HTMLDivElement>(null),opener=useRef<HTMLButtonElement|null>(null);
 const {contextSafe}=useGSAP({scope:root});
 const choose=contextSafe((key:StoryKey,button:HTMLButtonElement)=>{
   opener.current=button;setOpened(key);onSelect(key);setShow(true);
   if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   const target=button.querySelector(".folder-art");
   if(target)gsap.fromTo(target,{scale:.86,y:8},{scale:1,y:0,duration:.55,ease:"back.out(2)",overwrite:"auto",clearProps:"transform"});
 });
 return <><div ref={root} className="problem-folders grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-4 md:gap-8" data-testid="problem-bento" role="group" aria-label={s.choose}>
 {storyKeys.map((key,i)=>{
 const {Icon,tab,face,ink}=config[i],title=config[i][locale];
 return <button key={key} type="button" data-folder-scroll data-testid={`home-scene-${key}`} aria-pressed={selected===key} aria-haspopup="dialog" data-open={opened===key?"true":"false"} onClick={event=>choose(key,event.currentTarget)}
 className="problem-folder group flex min-w-0 flex-col items-start gap-3 rounded-xl p-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0453cb]"
 style={{"--folder-tab":tab,"--folder-face":face,"--folder-ink":ink} as React.CSSProperties}>
 <span data-folder-sleeve className="block w-full" aria-hidden="true"><span className="folder-art">
   <span className="folder-back"/>
   <span className="folder-paper folder-paper--back"/>
   <span className="folder-paper folder-paper--front"><Icon className="h-5 w-5 shrink-0"/><i/><i/></span>
   <span className="folder-flap"><span className="flex items-center gap-2"><Icon className="h-5 w-5 shrink-0"/><span>{title}</span></span><ArrowUpRight className="h-4 w-4 shrink-0"/></span>
 </span></span>
 <span className={"block text-base font-semibold leading-snug sm:text-lg [text-wrap:balance] "+(selected===key?"text-[#0340a0]":"text-[#101c35]")}>{s.scenes[key].short.replace(/ \?/g,"\u00a0?")}</span>
 </button>
 })}
 </div><ProblemDossier story={opened??selected} locale={locale} open={show} onClose={()=>setShow(false)} opener={opener}/></>
}
