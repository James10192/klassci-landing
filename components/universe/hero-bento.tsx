"use client";

import Image from "next/image";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right";
import {m} from "framer-motion";
import {FluidBento} from "@/components/universe/fluid-bento";

type Card = { key: string; href: string; label: string; detail: string; image: string; conceptual?: boolean };

export function HeroBento({cards,label,conceptLabel}: {cards:Card[];label:string;conceptLabel:string}) {
  return <FluidBento items={cards.map(card=>card.key)} label={label} variant="editions" testId="hero-bento">
    {(_,index)=>{
      const card=cards[index];
      return <a href={card.href} data-testid={`hero-bento-${card.key}`}
        className="group relative isolate flex h-full min-h-[11rem] min-w-0 flex-col justify-end overflow-hidden rounded-2xl border border-white/20 bg-[#08152d] p-4 text-white shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:p-5">
        <Image src={card.image} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 55vw" quality={70}
          className={`object-cover object-top opacity-70 ${card.conceptual?"object-center":""}`}/>
        <span className="absolute inset-0 bg-gradient-to-t from-[#08152d] via-[#08152d]/85 to-[#08152d]/20" aria-hidden/>
        <span className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-[#08152d]/70"><ArrowUpRight className="h-4 w-4" aria-hidden/></span>
        <m.span layout="position" className="relative z-10 block text-sm font-semibold leading-tight md:text-base">{card.label}</m.span>
        <m.span layout="position" className="relative z-10 mt-1 block text-xs leading-snug text-white/90">{card.detail}</m.span>
        {card.conceptual&&<m.span layout="position" className="relative z-10 mt-2 block text-[0.65rem] font-medium text-white/90">{conceptLabel}</m.span>}
      </a>
    }}
  </FluidBento>;
}
