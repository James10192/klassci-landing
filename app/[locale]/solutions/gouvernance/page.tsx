import {setRequestLocale} from "next-intl/server";
import {SolutionPage} from "@/components/marketing/solution-page";
import {solutions,solutionPath} from "@/lib/marketing/solutions";
import {buildUniverseMetadata} from "@/lib/seo";
import type {Locale} from "@/i18n/routing";
const key="gouvernance" as const;
export async function generateMetadata({params}:{params:Promise<{locale:Locale}>}){const {locale:raw}=await params;const locale=raw==="en"?"en":"fr";const t=solutions[key][locale];return buildUniverseMetadata({locale,title:t.label+" · KLASSCI",description:t.intro,path:solutionPath(key)});}
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale:raw}=await params;const locale=raw==="en"?"en":"fr";setRequestLocale(locale);return <SolutionPage solution={key} locale={locale}/>;}
