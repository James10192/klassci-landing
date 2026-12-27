"use client";
import NextLink from "next/link";

import {useTranslations} from "next-intl";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right";
import CalendarDays from "lucide-react/dist/esm/icons/calendar-days";
import Video from "lucide-react/dist/esm/icons/video";
import MessageCircle from "lucide-react/dist/esm/icons/message-circle";
import {MarketingNav} from "@/components/marketing/marketing-nav";
import {Logo} from "@/components/ui/logo";
import {Footer} from "@/components/sections/footer";
import {navigationMarketing} from "@/lib/navigation";

const copy={
 fr:{title:"Commençons par votre établissement.",intro:"Fondateur, directeur, éducateur ou responsable administratif : décrivez ce qui vous ralentit. Lors d’un premier échange gratuit, nous cherchons ensemble les difficultés prioritaires et les parcours qui pourraient vous aider.",heading:"Réserver votre diagnostic gratuit.",lead:"Aucun formulaire préalable. La réservation automatique n’est pas encore ouverte : contactez-nous directement, nous conviendrons d’un créneau Google Meet.",whatsapp:"Choisir un créneau via WhatsApp",email:"Contacter par e-mail",student:"Étudiant ou parent ? Accéder aux inscriptions",steps:[["Écouter","Expliquez-nous vos méthodes actuelles et les difficultés rencontrées par vos équipes."],["Identifier les priorités","Nous parcourons les problèmes concrets et identifions les améliorations utiles."],["Proposer une solution","Nous montrons les parcours KLASSCI qui répondent à vos besoins, puis décidons ensemble de la suite."]]},
 en:{title:"Let's start with your institution.",intro:"Founder, director, educator or administrator: tell us what slows you down. In a free first consultation, we'll identify priority challenges and workflows that could help.",heading:"Book your free consultation.",lead:"No preliminary form. Automatic booking is not open yet: contact us directly and we will arrange a Google Meet time.",whatsapp:"Arrange a time via WhatsApp",email:"Contact by email",student:"Student or parent? Go to admissions",steps:[["Listen","Tell us about your current methods and the difficulties your teams face."],["Identify priorities","We explore the actual challenges and identify useful improvements."],["Propose a solution","We show KLASSCI workflows relevant to your needs and agree on the next steps together."]]}
} as const;
const icons=[MessageCircle,CalendarDays,Video];
export function DemoPage({locale,whatsapp}:{locale:"fr"|"en";whatsapp?:string}){
 const t=copy[locale],nav=useTranslations("nav");
 const mail="mailto:klassci@africandigitconsulting.com?subject="+encodeURIComponent(locale==="fr"?"Demande de diagnostic gratuit KLASSCI":"Free KLASSCI consultation request");
 return <>
  <MarketingNav locale={locale}/>
  <main className="bg-bg pt-20 text-text">
   <section className="mx-auto max-w-[92rem] px-5 py-5 sm:px-8 lg:px-12 lg:py-12">
    <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#0a2853] px-6 py-10 text-white sm:px-10 md:py-16 lg:grid lg:grid-cols-[minmax(0,.92fr)_minmax(0,1.08fr)] lg:items-center lg:gap-10 lg:px-14">
     <span aria-hidden className="absolute -right-24 -top-28 -z-10 aspect-square w-[48%] rounded-full border border-[#8ab8fb]/40 bg-[#0453cb]/45"/>
     <div className="min-w-0">
      <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#ffc18a]">KLASSCI · {locale==="fr"?"Diagnostic gratuit":"Free consultation"}</span>
      <h1 className="leading-display mt-4 text-[clamp(3rem,6vw,5.7rem)] font-semibold tracking-[-.045em] text-white" style={{fontFamily:"var(--font-plex-sans), system-ui, sans-serif",color:"#fff"}}>{t.title}</h1>
      <p className="mt-5 max-w-lg text-base leading-relaxed text-[#e3ecff] sm:text-lg" style={{color:"#e3ecff"}}>{t.intro}</p>
      <NextLink href={`/${locale}/inscription`} className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-white underline underline-offset-4 hover:text-[#ffc18a]">{t.student}</NextLink>
     </div>
     <div id="prendre-rendez-vous" data-testid="demo-unavailable" data-gsap-stage className="mt-7 min-w-0 rounded-[1.5rem] bg-[#f5f8ff] p-5 text-[#101c35] shadow-xl sm:p-8 lg:mt-0">
      <h2 className="leading-display font-sans text-2xl font-semibold text-[#101c35] sm:text-3xl" style={{fontFamily:"var(--font-plex-sans), system-ui, sans-serif"}}>{t.heading}</h2><p className="mt-3 text-sm leading-relaxed text-[#465a77]">{t.lead}</p>
      <div className="mt-5 flex flex-col gap-3">
       {whatsapp&&<a data-testid="demo-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-between gap-3 rounded-full bg-[#197344] px-4 py-3 text-sm font-semibold text-white hover:bg-[#115a34] sm:px-5"><span className="flex items-center gap-2"><MessageCircle className="size-5 shrink-0" aria-hidden/>{t.whatsapp}</span><ArrowUpRight className="size-4 shrink-0" aria-hidden/></a>}
       <a href={mail} className="flex min-h-12 items-center justify-between gap-2 rounded-full border border-[#b7cae4] bg-white px-4 py-3 text-sm font-semibold text-[#0340a0] hover:bg-[#e7efff]">{t.email}<ArrowUpRight className="size-4 shrink-0" aria-hidden/></a>
      </div>
     </div>
    </div>
    <ol className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-6 lg:mt-10">
     {t.steps.map(([title,desc],i)=>{const Icon=icons[i];return <li data-gsap-reveal key={title} className="min-w-0 rounded-xl border border-border bg-bg-card p-5"><span className="grid size-11 place-items-center rounded-xl bg-[#e7efff] text-[#0453cb]"><Icon className="size-5" aria-hidden/></span><h3 className="mt-3 font-sans text-lg font-semibold" style={{fontFamily:"var(--font-plex-sans), system-ui, sans-serif"}}>{title}</h3><p className="mt-2 text-sm leading-relaxed text-text-secondary">{desc}</p></li>})}
    </ol>
   </section>
  </main><Footer/>
 </>;
}
