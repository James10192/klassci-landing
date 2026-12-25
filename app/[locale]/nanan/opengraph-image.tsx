import { carteDePage } from "@/lib/og/cartes";

import { generateMetadata } from "./page";

export { size, contentType } from "@/lib/og/cartes";
export const alt = "Nanan · KLASSCI";

// Préconstruite au déploiement, dans chaque langue.
export { parLangue as generateStaticParams } from "@/lib/og/cartes";

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const routeParams = await params;
  // Pas de capture générique : une autre interface représenterait mal Nanan.
  return carteDePage(generateMetadata, routeParams, "institutionnel", {type:"document", mention: routeParams.locale==="en"?"Nanan · AI":"Nanan · IA"});
}
