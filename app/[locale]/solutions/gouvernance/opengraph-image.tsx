import {carteDePage} from "@/lib/og/cartes";
import {generateMetadata} from "./page";
export {size,contentType,parLangue as generateStaticParams} from "@/lib/og/cartes";
export const alt="KLASSCI";
export default async function Image({params}:{params:Promise<{locale:string}>}){return carteDePage(generateMetadata,await params,"universite",{type:"ecran",fichier:"tableau-de-bord.jpg"});}
