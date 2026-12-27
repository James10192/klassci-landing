import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import ShieldCheck from "lucide-react/dist/esm/icons/shield-check";
import Database from "lucide-react/dist/esm/icons/database";
import KeyRound from "lucide-react/dist/esm/icons/key-round";
import FileText from "lucide-react/dist/esm/icons/file-text";

import { composantsInstitutionnels } from "@/components/institutionnel/mdx";
import { NavInstitutionnelle } from "@/components/institutionnel/nav-institutionnelle";
import { Footer } from "@/components/sections/footer";
import { JsonLd } from "@/components/seo/json-ld";
import type { Locale } from "@/i18n/routing";
import {
  cheminInstitutionnel,
  dateLisible,
  PAGES_INSTITUTIONNELLES,
  type DonneesPageInstitutionnelle,
  type SlugInstitutionnel,
} from "@/lib/institutionnel";
import { buildInstitutionnelGraph } from "@/lib/schema";

/**
 * La coquille commune aux quatre pages institutionnelles.
 *
 * Elle reprend la mise en page d'un article : fil d'Ariane, colonne de lecture
 * de 46rem, en-tête, corps MDX, pied de page. C'est délibéré — ces pages se
 * lisent comme un texte suivi, pas comme de la documentation à parcourir, et
 * leur donner une barre latérale et un plan reviendrait à inventer une
 * troisième mise en page pour quatre pages.
 *
 * Aucune n'est cliente : rien ici n'a besoin d'état, et une page d'information
 * légale n'a aucune raison de coûter du JavaScript à quelqu'un qui la consulte
 * depuis un téléphone d'entrée de gamme.
 *
 * Les libellés vivent dans ce fichier plutôt que dans `messages/`. Ce sont
 * sept chaînes, lues à un seul endroit ; les faire voyager par le catalogue de
 * traduction aurait ajouté une dépendance de plus à quatre pages qui n'en ont
 * aucune autre.
 */

const LIBELLES = {
  fr: {
    accueil: "Accueil",
    rubrique: "L'entreprise",
    misAJour: "Mis à jour le",
    aussi: "À lire également",
    titres: {
      "a-propos": "À propos de KLASSCI",
      securite: "Sécurité et protection des données",
      "mentions-legales": "Mentions légales",
      confidentialite: "Politique de confidentialité",
    },
  },
  en: {
    accueil: "Home",
    rubrique: "Company",
    misAJour: "Last updated",
    aussi: "Also worth reading",
    titres: {
      "a-propos": "About KLASSCI",
      securite: "Security and data protection",
      "mentions-legales": "Legal notice",
      confidentialite: "Privacy policy",
    },
  },
} as const;

export async function PageInstitutionnelle({
  locale,
  slug,
  donnees,
}: {
  locale: Locale;
  slug: SlugInstitutionnel;
  donnees: DonneesPageInstitutionnelle;
}) {
  const mots = LIBELLES[locale] ?? LIBELLES.fr;
  const MDX = donnees.body;

  // Le graphe est construit ici, et non dans chacune des quatre routes : elles
  // rendent toutes la meme coquille, et le dupliquer quatre fois aurait garanti
  // qu'une des quatre finisse par diverger.
  const graphe = await buildInstitutionnelGraph(locale, {
    slug,
    chemin: cheminInstitutionnel(slug),
    titre: donnees.title,
    description: donnees.description ?? donnees.resume ?? "",
    dateMaj: donnees.dateMaj,
  });

  // Les trois autres pages du groupe. Le maillage se fait ici, une fois, plutôt
  // que par une liste de liens recopiée en bas de chaque fichier MDX — où elle
  // aurait divergé dès la deuxième relecture.
  const autres = PAGES_INSTITUTIONNELLES.filter((autre) => autre !== slug);

  const editorial=slug==="a-propos"||slug==="securite";
  const fr=locale==="fr";
  const about=slug==="a-propos";
  const cards=about?(fr?[
    ["2023","Premiers établissements accompagnés"],["Abidjan","Édition par African Digit Consulting"],["Terrain","Les équipes produit et accompagnement"]
  ]:[["2023","First institutions supported"],["Abidjan","Published by African Digit Consulting"],["Fieldwork","Product and support teams"]]):(fr?[
    ["Isolation","Une base par établissement"],["Autorisations","Accès selon les responsabilités"],["Réversibilité","Récupération des données"]
  ]:[["Isolation","One database per institution"],["Permissions","Access according to responsibilities"],["Portability","Recover your data"]]);
  return (
    <>
      <JsonLd graph={graphe} />
      <NavInstitutionnelle locale={locale} />
      {/* La barre est en `fixed` : elle ne pousse rien, et sans dégagement le
          fil d'Ariane se retrouve collé dessous. L'enveloppe porte le décalage
          plutôt que le `<main>` — `pt-[57px]` et `py-section` posent tous deux
          un `padding-top`, et c'est l'ordre des règles CSS qui tranche, pas
          celui des classes. Une ambiguïté qu'on ne voit qu'à l'écran. */}
      <div className="pt-[57px]">
        <main className="container py-section">
          <nav
            aria-label={locale === "en" ? "Breadcrumb" : "Fil d'Ariane"}
            className="font-mono text-[0.72rem] uppercase tracking-[0.06em] text-text-muted"
          >
            <Link href={`/${locale}`} className="hover:text-accent">
              {mots.accueil}
            </Link>
            <span aria-hidden className="px-2">
              /
            </span>
            <span className="text-text-muted">{mots.rubrique}</span>
            <span aria-hidden className="px-2">
              /
            </span>
            <span className="text-text-secondary">{mots.titres[slug]}</span>
          </nav>

          {editorial&&<header data-testid={about?"about-editorial":"security-editorial"} className={"relative isolate mt-8 overflow-hidden rounded-[2rem] border px-5 py-9 sm:px-9 md:py-14 lg:px-14 "+(about?"border-[#c7d8ef] bg-[#eaf2ff] text-[#10233f]":"border-[#325a91] bg-[#081b3d] text-white")}>
            <div aria-hidden className={"pointer-events-none absolute -right-28 -top-28 -z-10 aspect-square w-[min(74vw,36rem)] rounded-full border-[4rem] "+(about?"border-white/65":"border-[#0453cb]/45")} />
            <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] lg:gap-14">
              <div className="min-w-0">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{color:about?"#0453cb":"#ffc18a"}}>{about?"ADC · Côte d’Ivoire":fr?"Confiance · KLASSCI":"Trust · KLASSCI"}</p>
                <h1 className="leading-display mt-4 max-w-[17ch] font-sans text-[clamp(2.5rem,5.2vw,5.1rem)] font-semibold tracking-[-.045em]" style={{color:about?"#10233f":"#fff"}}>{donnees.title}</h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg" style={{color:about?"#40536f":"#deebff"}}>{donnees.resume}</p>
                <a href="#details-institutionnels" className={"mt-6 inline-flex min-h-12 items-center gap-3 rounded-full px-5 text-sm font-semibold "+(about?"bg-[#0453cb] text-white":"bg-white text-[#081b3d]")}>{fr?"Lire le détail":"Read the details"}<ArrowRight aria-hidden className="size-4"/></a>
              </div>
              <div data-gsap-stage className="min-w-0">
                <div data-gsap-scrub="scale" className={"relative min-w-0 space-y-3 rounded-[1.6rem] border p-4 sm:p-6 "+(about?"border-[#bdd2ec] bg-white/85":"border-[#3d6298] bg-[#102f58]")}>
                 <span className={"grid size-14 place-items-center rounded-2xl "+(about?"bg-[#e7efff] text-[#0453cb]":"bg-[#0453cb] text-white")}>{about?<FileText className="size-7" aria-hidden/>:<ShieldCheck className="size-7" aria-hidden/>}</span>
                 {cards.map(([title,detail],i)=><div key={title} className={"grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-xl border p-4 "+(about?"border-[#d4e1f1] bg-white":"border-[#5273a1] bg-[#143966]")}>
                    <span aria-hidden className={"grid size-10 shrink-0 place-items-center rounded-lg "+(about?"bg-[#e7efff] text-[#0453cb]":"bg-[#081b3d] text-[#ffc18a]")}>{about?<span className="font-mono text-xs font-bold">0{i+1}</span>:i===0?<Database className="size-5"/>:i===1?<KeyRound className="size-5"/>:<FileText className="size-5"/>}</span>
                    <div><strong className="block text-lg" style={{color:about?"#10233f":"#fff"}}>{title}</strong><span className="text-sm" style={{color:about?"#40536f":"#dbe8ff"}}>{detail}</span></div>
                 </div>)}
                </div>
              </div>
            </div>
          </header>}
          <article id="details-institutionnels" className="mx-auto mt-8 max-w-[46rem] scroll-mt-24">
            <header>
              {!editorial&&<>
              <h1 className="leading-display font-sans text-[2.4rem] font-semibold text-accent sm:text-[2.9rem]">
                {donnees.title}
              </h1>
              {donnees.resume&&<p className="mt-6 border-l-2 border-accent pl-5 text-[1.05rem] leading-relaxed text-text-secondary">{donnees.resume}</p>}</>}
              <div className="mt-7 border-y border-border py-3 font-mono text-[0.72rem] uppercase tracking-[0.06em] text-text-muted">
                <span>{mots.misAJour} </span><time dateTime={donnees.dateMaj}>{dateLisible(donnees.dateMaj,locale)}</time>
              </div>
            </header>

            <div className="mt-2">
              <MDX components={composantsInstitutionnels} />
            </div>
          </article>

          <aside
            className="mx-auto mt-16 max-w-[46rem]"
            aria-labelledby="pages-liees"
          >
            <h2
              id="pages-liees"
              className="font-sans font-semibold text-[0.75rem] uppercase tracking-[0.08em] text-text-muted"
            >
              {mots.aussi}
            </h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-3">
              {autres.map((autre) => (
                <li key={autre}>
                  <Link
                    href={`/${locale}${cheminInstitutionnel(autre)}`}
                    className="block h-full rounded-lg border border-border bg-bg-card p-5 transition-colors duration-200 hover:border-accent"
                  >
                    <span className="block font-sans text-[1.05rem] font-semibold leading-snug text-text">
                      {mots.titres[autre]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </main>
      </div>
      <Footer />
    </>
  );
}
