import {setRequestLocale} from "next-intl/server";
import {redirect} from "next/navigation";
import {DemoPage} from "@/components/marketing/demo-page";
import {whatsappContactUrl} from "@/lib/marketing/whatsapp-contact";
import {demoBookingUrl} from "@/lib/marketing/demo-booking";
import {buildUniverseMetadata} from "@/lib/seo";

// Resolve the deployment's approved scheduling URL per request, not at build time.
// This allows booking to be enabled/disabled independently of the static homepage.
export const dynamic = "force-dynamic";

export async function generateMetadata({params}:{params:Promise<{locale:string}>}) {
  const {locale:raw}=await params;
  const locale=raw==="en"?"en":"fr";
  return buildUniverseMetadata({locale,
    title:locale==="fr"?"Diagnostic gratuit de votre établissement | KLASSCI":"Free consultation for your institution | KLASSCI",
    description:locale==="fr"?"Parlons de vos difficultés et de vos priorités lors d’un échange gratuit en ligne, sans questionnaire préalable.":"Discuss your challenges and priorities in a free online consultation without a preliminary questionnaire.",
    path:"/demonstration"});
}
export default async function Page({params}:{params:Promise<{locale:string}>}) {
  const {locale:raw}=await params;
  const locale=raw==="en"?"en":"fr";
  setRequestLocale(locale);
  const booking=demoBookingUrl(process.env.DEMO_BOOKING_URL);
  if (booking) redirect(booking);
  return <DemoPage locale={locale} whatsapp={whatsappContactUrl(process.env.KLASSCI_WHATSAPP_BUSINESS,locale,"demo")}/>;
}
