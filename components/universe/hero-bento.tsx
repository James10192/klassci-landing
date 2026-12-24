import Image from "next/image";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right";

type Card = { key: string; href: string; label: string; detail: string; image: string; conceptual?: boolean };

export function HeroBento({cards, label, conceptLabel}: {cards: Card[]; label: string; conceptLabel: string}) {
  return <nav aria-label={label} data-testid="hero-bento" className="hero-bento grid min-w-0 gap-3">
    {cards.map(card => <a key={card.key} href={card.href} data-testid={`hero-bento-${card.key}`}
      className="hero-bento-card group relative isolate flex min-w-0 flex-col justify-end overflow-hidden rounded-2xl border border-white/20 bg-[#08152d] p-4 text-white shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:p-5">
      <Image src={card.image} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 35vw" quality={70}
        className={`object-cover object-top opacity-70 transition-transform duration-500 motion-reduce:transition-none group-hover:scale-105 group-focus-visible:scale-105 ${card.conceptual ? "object-center" : ""}`}/>
      <span className="absolute inset-0 bg-gradient-to-t from-[#08152d] via-[#08152d]/85 to-[#08152d]/20" aria-hidden/>
      <span className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-[#08152d]/70"><ArrowUpRight className="h-4 w-4" aria-hidden/></span>
      <span className="relative z-10 text-sm font-semibold leading-tight md:text-base">{card.label}</span>
      <span className="relative z-10 mt-1 text-xs leading-snug text-white/90">{card.detail}</span>
      {card.conceptual && <span className="relative z-10 mt-2 text-[0.65rem] font-medium text-white/90">{conceptLabel}</span>}
    </a>)}
  </nav>;
}
