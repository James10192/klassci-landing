import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { NananPage } from "@/components/marketing/nanan-page";
import { buildUniverseMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = raw === "en" ? "en" : "fr";
  return buildUniverseMetadata({
    locale,
    title: locale === "fr" ? "Nanan, l’assistante IA de KLASSCI" : "Nanan, the KLASSCI AI assistant",
    description: locale === "fr"
      ? "Interrogez les données de votre établissement, préparez vos opérations et gardez la maîtrise des décisions avec Nanan, selon vos droits."
      : "Ask questions about your institution’s data, prepare operations and stay in control of decisions with Nanan, according to your access rights.",
    path: "/nanan",
  });
}

export default async function Page({ params }: Props) {
  const { locale: raw } = await params;
  const locale = raw === "en" ? "en" : "fr";
  setRequestLocale(locale);
  return <NananPage locale={locale} />;
}
