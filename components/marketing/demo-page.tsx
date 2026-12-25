"use client";

import {useTranslations} from "next-intl";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right";
import CalendarDays from "lucide-react/dist/esm/icons/calendar-days";
import Video from "lucide-react/dist/esm/icons/video";
import MessageCircle from "lucide-react/dist/esm/icons/message-circle";
import {SiteNav} from "@/components/sections/site-nav";
import {Logo} from "@/components/ui/logo";
import {Footer} from "@/components/sections/footer";
import {navigationMarketing} from "@/lib/navigation";

const copy={
 fr:{title:"Voyons KLASSCI en action.",intro:"Une démonstration adaptée à votre établissement. Découvrez les parcours qui vous concernent, échangez avec notre équipe et posez vos questions.",heading:"Convenons d’un créneau.",lead:"La réservation automatique n’est pas encore ouverte. Écrivez-nous directement : notre équipe conviendra avec vous d’un créneau et vous transmettra l’invitation.",whatsapp:"Demander un créneau sur WhatsApp",email:"Contacter par e-mail",student:"Étudiant ou parent ? Accéder aux inscriptions",steps:[["Échange","Dites-nous simplement que vous souhaitez une démo."],["Créneau","Notre équipe convient d’une heure avec vous."],["Google Meet","L’invitation est transmise une fois le rendez-vous confirmé."]]},
 en:{title:"See KLASSCI in action.",intro:"A demonstration tailored to your institution. Explore the workflows that matter to you, meet our team and ask your questions.",heading:"Let's arrange a time.",lead:"Automatic booking is not open yet. Contact us directly: our team will agree a time with you and send the invitation.",whatsapp:"Request a time on WhatsApp",email:"Contact by email",student:"Student or parent? Go to admissions",steps:[["Get in touch","Simply tell us you would like a demo."],["Agree a time","Our team will agree a time with you."],["Google Meet","An invitation is sent once your appointment is confirmed."]]}
} as const;
const icons=[MessageCircle,CalendarDays,Video];
export function DemoPage({locale,whatsapp}:{locale:"fr"|"en";whatsapp?:string}){
 const t=copy[locale],nav=useTranslations("nav");
 const mail="mailto:klassci@africandigitconsulting.com?subject="+encodeURIComponent(locale==="fr"?"Demande de démonstration KLASSCI":"KLASSCI demonstration request");
 return <>
  <SiteNav logo={<Logo/>} seuilLiens="xl" libelles={{ouvrirMenu:nav("menuOpen"),fermerMenu:nav("menuClose")}} liens={navigationMarketing(locale)}
   action={({fermerMenu})=><a onClick={fermerMenu} href={whatsapp||mail} target={whatsapp?"_blank":undefined} rel={whatsapp?"noopener noreferrer":undefined} className="inline-flex min-h-11 items-center rounded bg-accent px-3 text-sm font-semibold text-white">{whatsapp?"WhatsApp":t.email}</a>}/>
  <main className="bg-bg pt-20 text-text">
   <section className="mx-auto max-w-[92rem] px-5 py-5 sm:px-8 lg:px-12 lg:py-12">
    <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#0a2853] px-6 py-10 text-white sm:px-10 md:py-16 lg:grid lg:grid-cols-[minmax(0,.92fr)_minmax(0,1.08fr)] lg:items-center lg:gap-10 lg:px-14">
     <span aria-hidden className="absolute -right-24 -top-28 -z-10 aspect-square w-[48%] rounded-full border border-[#8ab8fb]/40 bg-[#0453cb]/45"/>
     <div className="min-w-0">
      <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#ffc18a]">KLASSCI · {locale==="fr"?"Démonstration":"Demonstration"}</span>
      <h1 className="mt-4 text-[clamp(3rem,6vw,5.7rem)] font-semibold leading-[.99] tracking-[-.045em] text-white" style={{fontFamily:"var(--font-plex-sans), system-ui, sans-serif",color:"#fff"}}>{t.title}</h1>
      <p className="mt-5 max-w-lg text-base leading-relaxed text-[#e3ecff] sm:text-lg">{t.intro}</p>
      <a href={`/${locale}/inscription`} className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-white underline underline-offset-4 hover:text-[#ffc18a]">{t.student}</a>
     </div>
     <div data-testid="demo-unavailable" className="mt-7 min-w-0 rounded-[1.5rem] bg-[#f5f8ff] p-5 text-[#101c35] shadow-xl sm:p-8 lg:mt-0">
      <h2 className="font-sans text-2xl font-semibold text-[#101c35] sm:text-3xl" style={{fontFamily:"var(--font-plex-sans), system-ui, sans-serif"}}>{t.heading}</h2><p className="mt-3 text-sm leading-relaxed text-[#465a77]">{t.lead}</p>
      <div className="mt-5 flex flex-col gap-3">
       {whatsapp&&<a data-testid="demo-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-between gap-3 rounded-full bg-[#197344] px-4 py-3 text-sm font-semibold text-white hover:bg-[#115a34] sm:px-5"><span className="flex items-center gap-2"><MessageCircle className="size-5 shrink-0" aria-hidden/>{t.whatsapp}</span><ArrowUpRight className="size-4 shrink-0" aria-hidden/></a>}
       <a href={mail} className="flex min-h-12 items-center justify-between gap-2 rounded-full border border-[#b7cae4] bg-white px-4 py-3 text-sm font-semibold text-[#0340a0] hover:bg-[#e7efff]">{t.email}<ArrowUpRight className="size-4 shrink-0" aria-hidden/></a>
      </div>
     </div>
    </div>
    <ol className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-6 lg:mt-10">
     {t.steps.map(([title,desc],i)=>{const Icon=icons[i];return <li key={title} className="min-w-0 border-t border-border pt-4"><span className="grid size-11 place-items-center rounded-xl bg-[#e7efff] text-[#0453cb]"><Icon className="size-5" aria-hidden/></span><h3 className="mt-3 font-sans text-lg font-semibold" style={{fontFamily:"var(--font-plex-sans), system-ui, sans-serif"}}>{title}</h3><p className="mt-2 text-sm leading-relaxed text-text-secondary">{desc}</p></li>})}
    </ol>
   </section>
  </main><Footer/>
 </>;
}
