import {setRequestLocale} from "next-intl/server";
import {DemoPage} from "@/components/marketing/demo-page";
import {acquisitionConfig} from "@/lib/acquisition/lead";
import {buildUniverseMetadata} from "@/lib/seo";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}){const {locale:raw}=await params;const locale=raw==="en"?"en":"fr";return buildUniverseMetadata({locale,title:locale==="fr"?"Demander une démonstration KLASSCI":"Request a KLASSCI demonstration",description:locale==="fr"?"Présentez votre établissement et vos besoins à notre équipe.":"Tell our team about your institution and needs.",path:"/demonstration"});}
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale:raw}=await params;const locale=raw==="en"?"en":"fr";setRequestLocale(locale);return <DemoPage locale={locale} siteKey={acquisitionConfig()?.siteKey??null}/>;}
