import {setRequestLocale} from "next-intl/server";
import {ToolPage} from "@/components/marketing/tool-page";
import {toolContent} from "@/lib/marketing/tool-content";
import {toolPath} from "@/lib/marketing/tools";
import {buildUniverseMetadata} from "@/lib/seo";
const tool="charge-administrative" as const;
export async function generateMetadata({params}:{params:Promise<{locale:string}>}){const {locale:raw}=await params;const locale=raw==="en"?"en":"fr";const t=toolContent[tool][locale];return buildUniverseMetadata({locale,title:t.title,description:t.intro,path:toolPath(tool)});}
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale:raw}=await params;const locale=raw==="en"?"en":"fr";setRequestLocale(locale);return <ToolPage locale={locale} tool={tool}/>;}
