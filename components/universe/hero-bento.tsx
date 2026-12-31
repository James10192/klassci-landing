"use client";
import NextLink from "next/link";

import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right";
import GraduationCap from "lucide-react/dist/esm/icons/graduation-cap";
import Building2 from "lucide-react/dist/esm/icons/building-2";
import BookOpen from "lucide-react/dist/esm/icons/book-open";
import MonitorPlay from "lucide-react/dist/esm/icons/monitor-play";
import {EdukweMark} from "@/components/lms/edukwe-brand";
import {m} from "framer-motion";
import {FluidBento} from "@/components/universe/fluid-bento";

type Card = { key: string; href: string; label: string; detail: string; conceptual?: boolean };
const identity = [
  {Icon:GraduationCap,tone:"bg-[#0453cb] text-white",art:"bg-white/15 border-white/30 text-white"},
  {Icon:Building2,tone:"bg-[#e6efff] text-[#09264e]",art:"bg-white/70 border-[#bad0ed] text-[#0453cb]"},
  {Icon:BookOpen,tone:"bg-[#f58220] text-[#101c35]",art:"bg-white/40 border-[#c76816] text-[#101c35]"},
  {Icon:MonitorPlay,tone:"bg-[#2039C9] text-white",art:"bg-[#171A30] border-white/20 text-[#F8FAFF]"},
];
export function HeroBento({cards,label,conceptLabel}: {cards:Card[];label:string;conceptLabel:string}) {
  return <FluidBento items={cards.map(card=>card.key)} label={label} variant="editions" testId="hero-bento">
    {(_,index)=>{
      const card=cards[index],{Icon,tone,art}=identity[index];
      return <NextLink href={card.href} data-edition-scroll data-testid={`hero-bento-${card.key}`} className={"group relative isolate flex h-full min-h-[11rem] min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#9fb9dd]/35 p-4 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:p-5 "+tone+(card.key==="lms"?" edukwe-bento":"")}>
        {card.key!=="lms"&&<><span data-edition-orbit aria-hidden className="absolute -right-16 -top-24 h-64 w-64 rounded-full border border-current opacity-10"/><span aria-hidden className="absolute -right-8 -top-16 h-44 w-44 rounded-full border border-current opacity-10"/></>}
        <span className="relative z-10 flex items-start justify-between gap-2">
           <span data-edition-icon className={"grid h-12 w-12 shrink-0 place-items-center rounded-xl border "+art}>{card.key==="lms"?<EdukweMark className="h-8 w-8"/>:<Icon className="h-7 w-7" aria-hidden/>}</span>
           <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-current"><ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden/></span>
        </span>
        <span data-edition-copy className="relative z-10 mt-5">
         <m.span layout="position" className="block text-sm font-semibold leading-tight md:text-lg">{card.label}</m.span>
         <m.span layout="position" className="mt-1 block text-xs leading-snug">{card.detail}</m.span>
         {card.conceptual&&<m.span layout="position" className="mt-2 block text-[0.65rem] font-medium">{conceptLabel}</m.span>}
        </span>
      </NextLink>
    }}
  </FluidBento>;
}
