import {setRequestLocale} from "next-intl/server";
import {GrandeEcolePage} from "@/components/marketing/grande-ecole-page";
import {grandeEcole} from "@/lib/marketing/grande-ecole";
import {buildUniverseMetadata} from "@/lib/seo";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}){const {locale:raw}=await params;const locale=raw==="en"?"en":"fr";const t=grandeEcole[locale];return buildUniverseMetadata({locale,title:t.meta,description:t.intro,path:"/grande-ecole"});}
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale:raw}=await params;const locale=raw==="en"?"en":"fr";setRequestLocale(locale);return <GrandeEcolePage locale={locale}/>;}
