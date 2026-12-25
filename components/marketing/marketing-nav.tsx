"use client";
import {usePathname} from "next/navigation";
import {useTranslations} from "next-intl";
import {Link} from "@/i18n/navigation";
import {SiteNav,type LienNav} from "@/components/sections/site-nav";
import {Logo} from "@/components/ui/logo";
import {navigationMarketing} from "@/lib/navigation";
import {track} from "@/lib/analytics/track";
import type {CtaLocation} from "@/lib/analytics/events";

export function MarketingNav({locale,context=[],location="nav"}:{locale:string;context?:LienNav[];location?:CtaLocation}){
 const lang=locale==="en"?"en":"fr",t=useTranslations("nav"),pathname=usePathname();
 const current=pathname?.endsWith("/demonstration");
 const label=lang==="fr"?"Diagnostic gratuit":"Free consultation";
 const onClick=(close:()=>void)=>{close();track("cta_click",{location,locale:lang});};
 return <SiteNav logo={<Logo className="[&_img]:h-8 sm:[&_img]:h-9"/>} seuilLiens="xl"
   libelles={{ouvrirMenu:t("menuOpen"),fermerMenu:t("menuClose")}} liens={navigationMarketing(lang,context)}
   action={({fermerMenu,contexte})=>{
    const css=contexte==="barre"?"inline-flex min-h-11 items-center whitespace-nowrap rounded border border-accent bg-accent px-2.5 text-xs font-semibold text-white dark:text-[#101c35] hover:bg-accent-hover sm:text-sm":"min-h-11 font-serif text-[1.65rem] font-light text-accent";
    return current?<a href="#prendre-rendez-vous" data-testid="nav-diagnostic" onClick={()=>onClick(fermerMenu)} className={css}>{label}</a>:<Link href="/demonstration" data-testid="nav-diagnostic" onClick={()=>onClick(fermerMenu)} className={css}>{label}</Link>;
   }}/>
}
