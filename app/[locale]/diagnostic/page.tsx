import {setRequestLocale} from "next-intl/server";
import {DiagnosticPage} from "@/components/marketing/diagnostic-page";
import {buildUniverseMetadata} from "@/lib/seo";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}){const {locale:raw}=await params;const locale=raw==="en"?"en":"fr";return buildUniverseMetadata({locale,title:locale==="fr"?"Diagnostic numérique gratuit des établissements":"Free digital readiness self-assessment",description:locale==="fr"?"Évaluez six dimensions en douze questions, sans inscription. Résultat indicatif immédiat.":"Assess six dimensions in twelve questions, without registration. Immediate indicative results.",path:"/diagnostic"});}
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale:raw}=await params;const locale=raw==="en"?"en":"fr";setRequestLocale(locale);return <DiagnosticPage locale={locale}/>;}
