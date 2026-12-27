"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ArrowDown, ArrowRight, BookOpen, Check, ChevronRight, CircleHelp, ClipboardCheck, Database, Eye, FileText, GraduationCap, LayoutDashboard, LockKeyhole, MessageSquare, ShieldCheck, Sparkles, Wallet, X } from "lucide-react";

import { MarketingNav } from "@/components/marketing/marketing-nav";
import { Footer } from "@/components/sections/footer";

gsap.registerPlugin(useGSAP);

type Locale = "fr" | "en";
type Role = "direction" | "scolarite" | "finance";

const roles = [
  { key: "direction", Icon: LayoutDashboard },
  { key: "scolarite", Icon: GraduationCap },
  { key: "finance", Icon: Wallet },
] as const;

const copy = {
  fr: {
    eyebrow: "L’assistante IA de KLASSCI",
    title: "Moins de recherches.",
    accent: "Des décisions mieux éclairées.",
    intro: "Posez vos questions en langage naturel. Nanan recherche les informations de votre établissement, vous montre ce qu’elle trouve et prépare les opérations que votre compte est autorisé à effectuer.",
    cta: "Réserver un diagnostic gratuit",
    explore: "Voir comment Nanan travaille",
    examples: "Une question, trois réalités de terrain",
    exampleNote: "Exemples interactifs · données fictives · aucun appel à une IA",
    account: "Votre assistante KLASSCI",
    conversation: "Conversation illustrative",
    steps: "Étapes consultées",
    from: "Nanan",
    reply: "Exemple de réponse",
    next: "Exemple de suite possible",
    screenshot: "Voir une capture de l’interface réelle",
    screenshotTitle: "Capture publiée dans le journal des nouveautés",
    screenshotNote: "Capture de démonstration de septembre 2026, antérieure à l’identité actuelle de Nanan.",
    close: "Fermer",
    school: "Pour les équipes de l’enseignement supérieur",
    workflowTitle: "Elle prépare. Vous décidez.",
    workflowIntro: "L’IA assiste votre équipe : elle ne choisit pas à la place des responsables. L’écriture dans KLASSCI reste soumise à la validation d’une personne habilitée.",
    workflow: [
      { title: "Comprendre", text: "Les informations utiles sont retrouvées dans les données accessibles à votre compte, avec des étapes visibles." },
      { title: "Préparer", text: "Nanan vérifie ce qui manque et présente une proposition, avec le détail et les éventuels avertissements." },
      { title: "Valider", text: "Vous vérifiez, validez ou refusez. Rien n’est écrit sans votre confirmation pour les opérations proposées." },
    ],
    proposal: "Une proposition, pas une action automatique",
    proposalLabel: "Exemple de demande",
    proposalPrompt: "Génère les bulletins manquants de cette classe.",
    proposalRows: ["Bulletins prêts à générer", "Dossiers à vérifier avant génération"],
    proposalStatus: ["Prêts", "À vérifier"],
    approve: "Valider",
    refuse: "Refuser",
    previewButton: "Voir le principe de validation",
    previewAgain: "Réinitialiser l’exemple",
    accepted: "Exemple validé. Aucune donnée n’a été modifiée.",
    declined: "Exemple refusé. Aucune donnée n’a été modifiée.",
    proposalNote: "Illustration sans données réelles ni exécution d’opération.",
    careTitle: "Ne restez pas bloqué devant un écran.",
    careBody: "Question sur une procédure ? Problème dans l’application ? Lorsque l’aide guidée est disponible dans votre instance, Nanan peut vous accompagner. Si la réponse nécessite l’équipe support, elle prépare votre demande avec le contexte et la capture que vous choisissez de joindre.",
    careCard: ["Poser une question", "Préciser le problème", "Relire votre demande au support"],
    securityTitle: "Votre établissement reste aux commandes.",
    securityBody: "Les informations et les actions accessibles suivent les permissions de votre compte. La disponibilité dépend de l’édition, des réglages de votre instance et des capacités du modèle configuré.",
    safeguards: [
      { title: "Accès limité", text: "Nanan consulte les informations que vous êtes autorisé à voir." },
      { title: "Validation explicite", text: "Les opérations proposées attendent votre décision." },
      { title: "Contexte visible", text: "Les étapes, résultats et propositions restent consultables dans l’échange." },
    ],
    transparent: "Pour aller plus loin",
    note: "Nanan est une assistante intégrée à l’application d’enseignement supérieur. Toutes ses fonctions ne sont pas nécessairement actives dans chaque instance. Les connexions à des assistants IA externes sont un chantier distinct, pas une disponibilité annoncée.",
    docs: "Consulter le journal des nouveautés",
    securityLink: "Découvrir notre approche de la sécurité",
    finalTitle: "Commençons par vos questions, pas par l’outil.",
    finalBody: "Expliquez-nous les opérations qui prennent trop de temps dans votre établissement. Notre équipe vous aide à identifier où Nanan et KLASSCI peuvent être utiles.",
    scenarios: {
      direction: { label: "Direction", prompt: "Combien d’étudiants sont inscrits cette année ?", steps: ["Lecture des indicateurs", "Périmètre autorisé", "Résultat préparé"], result: "Voici un exemple de synthèse des inscriptions de l’année en cours.", stats: [{ label: "Inscriptions", value: "248" }, { label: "Classes actives", value: "12" }], next: "Voir le détail par filière ou classe." },
      scolarite: { label: "Scolarité", prompt: "Qu’est-ce qui manque avant le PV de ce jury ?", steps: ["Vérification du jury LMD", "Lecture des contrôles", "Éléments à vérifier"], result: "Les délibérations sont renseignées. Dans cet exemple, deux signatures restent à recueillir avant le PV.", stats: [{ label: "Signatures reçues", value: "4 / 6" }, { label: "À vérifier", value: "2" }], next: "Ouvrir le suivi du jury pour voir les membres concernés." },
      finance: { label: "Comptabilité", prompt: "Quels paiements attendent une validation ?", steps: ["Recherche des paiements", "Filtre par statut", "Résultat préparé"], result: "Voici un exemple de situation : les paiements en attente restent distincts des paiements validés.", stats: [{ label: "À vérifier", value: "7" }, { label: "Validés", value: "31" }], next: "Afficher la liste des paiements concernés." },
    },
  },
  en: {
    eyebrow: "The KLASSCI AI assistant",
    title: "Less searching.",
    accent: "Better-informed decisions.",
    intro: "Ask questions in everyday language. Nanan looks up information about your institution, shows what she finds and prepares operations your account is authorised to perform.",
    cta: "Book a free diagnostic",
    explore: "See how Nanan works",
    examples: "One question, three real-world roles",
    exampleNote: "Interactive examples · fictional data · no AI request",
    account: "Your KLASSCI assistant",
    conversation: "Illustrative conversation",
    steps: "Steps consulted",
    from: "Nanan",
    reply: "Example response",
    next: "Example next step",
    screenshot: "See a real interface screenshot",
    screenshotTitle: "Screenshot from the published product changelog",
    screenshotNote: "September 2026 demonstration screenshot, before Nanan’s current visual identity.",
    close: "Close",
    school: "For higher education teams",
    workflowTitle: "She prepares. You decide.",
    workflowIntro: "AI supports your team, not replaces its decision-makers. Changes in KLASSCI require confirmation by an authorised person.",
    workflow: [
      { title: "Understand", text: "Relevant information is retrieved from the data your account is allowed to access, with visible steps." },
      { title: "Prepare", text: "Nanan checks what is missing and presents a proposal with details and any warnings." },
      { title: "Approve", text: "Review, approve or decline. Proposed operations are not written without your confirmation." },
    ],
    proposal: "A proposal, not an automatic action",
    proposalLabel: "Example request",
    proposalPrompt: "Generate this class’s missing report cards.",
    proposalRows: ["Report cards ready for generation", "Records requiring review before generation"],
    proposalStatus: ["Ready", "To review"],
    approve: "Approve",
    refuse: "Decline",
    previewButton: "See how approval works",
    previewAgain: "Reset example",
    accepted: "Example approved. No data has been changed.",
    declined: "Example declined. No data has been changed.",
    proposalNote: "Illustration without real data or execution.",
    careTitle: "Do not get stuck on a screen.",
    careBody: "Question about a procedure? A problem in the application? When guided help is available in your instance, Nanan can assist. If the support team is needed, she prepares the request with the context and the screenshot you choose to attach.",
    careCard: ["Ask a question", "Describe the problem", "Review your support request"],
    securityTitle: "Your institution stays in control.",
    securityBody: "Access to information and actions follows your account’s permissions. Availability depends on the product edition, instance settings and the configured model’s capabilities.",
    safeguards: [
      { title: "Restricted access", text: "Nanan consults information you are authorised to see." },
      { title: "Explicit approval", text: "Proposed operations wait for your decision." },
      { title: "Visible context", text: "Steps, results and proposals can be reviewed in the conversation." },
    ],
    transparent: "Further information",
    note: "Nanan is integrated with the higher education application. Not every feature is necessarily active in each instance. Connections to external AI assistants are a separate development project, not an announced available service.",
    docs: "Read the product changelog",
    securityLink: "Discover our approach to security",
    finalTitle: "Let’s begin with your questions, not the tool.",
    finalBody: "Tell us which operations take too much time at your institution. Our team will help identify where Nanan and KLASSCI could be useful.",
    scenarios: {
      direction: { label: "Leadership", prompt: "How many students are enrolled this year?", steps: ["Reading indicators", "Authorised scope", "Result prepared"], result: "Here is an example summary of this academic year’s enrolments.", stats: [{ label: "Enrolments", value: "248" }, { label: "Active classes", value: "12" }], next: "See the breakdown by programme or class." },
      scolarite: { label: "Academic office", prompt: "What is missing before this board’s official minutes?", steps: ["Checking the LMD board", "Reading checks", "Items to review"], result: "Deliberations are recorded. In this example, two signatures still need to be collected before the minutes.", stats: [{ label: "Signatures received", value: "4 / 6" }, { label: "To review", value: "2" }], next: "Open board tracking to see the members concerned." },
      finance: { label: "Accounting", prompt: "Which payments are waiting for validation?", steps: ["Finding payments", "Filtering by status", "Result prepared"], result: "Here is an example: pending payments remain separate from validated payments.", stats: [{ label: "To review", value: "7" }, { label: "Validated", value: "31" }], next: "Display the corresponding payment list." },
    },
  },
} as const;

/** Exact header/empty-state mark from KLASSCIv2:
 * resources/views/components/chatbot/assistant.blade.php and .ast-mark/.ast-nanan
 * in public/css/assistant.css. The sparkle is the separate launcher icon.
 */
function NananMark({ className = "size-[34px] rounded-[11px]" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-grid shrink-0 place-items-center bg-[linear-gradient(135deg,#033a8e,#0453cb_55%,#3b7ddb)] text-white ${className}`}>
      <svg viewBox="0 0 24 24" className="h-[59%] w-[59%]" fill="none">
        <rect x="2.5" y="3" width="19" height="18" rx="8" fill="currentColor"/>
        <g><circle cx="9" cy="11" r="1.6" fill="#0453cb"/><circle cx="15" cy="11" r="1.6" fill="#0453cb"/></g>
        <path d="M9.2 15.2c1.6 1.3 4 1.3 5.6 0" stroke="#0453cb" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    </span>
  );
}

const workflowIcons = [Database, ClipboardCheck, ShieldCheck] as const;
const safeIcons = [LockKeyhole, ShieldCheck, Eye] as const;
const careIcons = [MessageSquare, CircleHelp, FileText] as const;

export function NananPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [role, setRole] = useState<Role>("direction");
  const [approval, setApproval] = useState<"ready" | "pending" | "accepted" | "declined">("ready");
  const [proofOpen, setProofOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const screenshotButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const scenario = t.scenarios[role];

  // The scroll controller handles section-level effects; this isolated GSAP
  // context animates only a changed role's illustrative response.
  useGSAP(() => {
    if (!panel.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo("[data-nanan-reply]", { y: 10 }, {
      y: 0, duration: .35, ease: "power2.out", stagger: .06, clearProps: "transform",
    });
  }, { scope: panel, dependencies: [role], revertOnUpdate: true });

  const cta = (
    <Link href={`/${locale}/demonstration`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0453cb] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0345ad] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0453cb] dark:focus-visible:outline-accent">
      {t.cta}<ArrowRight aria-hidden className="size-4 shrink-0" />
    </Link>
  );

  return (
    <>
      <MarketingNav locale={locale}/>
      <main className="overflow-hidden bg-[#f7f9fc] dark:bg-bg pt-20 text-[#101c35] dark:text-text" data-testid="nanan-page">
        <section className="relative isolate overflow-hidden border-b border-[#d7e3f5] dark:border-border py-12 md:py-20 lg:py-24">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_0%,#dbeaff_0%,transparent_58%)] dark:bg-[radial-gradient(ellipse_at_80%_0%,#203650_0%,transparent_58%)]" />
          <div aria-hidden className="pointer-events-none absolute right-[-8rem] top-[-8rem] -z-10 size-96 rounded-full border border-[#0453cb]/10 sm:size-[42rem]" />
          <div className="container grid min-w-0 gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center lg:gap-12">
            <div className="min-w-0">
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#bad4ff] dark:border-border-strong bg-white dark:bg-bg-card py-1.5 pl-1.5 pr-4 text-sm font-semibold">
                <NananMark/>
                <span>Nanan <span className="text-[#526681] dark:text-text-secondary">· {t.eyebrow}</span></span>
              </div>
              <h1 className="leading-display max-w-[16ch] font-sans text-[clamp(2.6rem,5.6vw,5.6rem)] font-semibold tracking-[-0.055em] [overflow-wrap:anywhere]">
                {t.title}<br/><span className="text-[#0453cb] dark:text-accent-hover">{t.accent}</span>
              </h1>
              <p className="mt-7 max-w-[43ch] text-base leading-relaxed text-[#3a506b] dark:text-text-secondary md:text-lg">{t.intro}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {cta}
                <a href="#nanan-workflow" className="inline-flex min-h-12 items-center gap-2 px-3 text-sm font-semibold text-[#0453cb] dark:text-accent-hover hover:underline">{t.explore}<ArrowDown aria-hidden className="size-4"/></a>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#59718d] dark:text-text-secondary">
                <span className="size-2 rounded-full bg-[#f58220] dark:bg-brand-orange"/>{t.school}
              </div>
            </div>

            <div className="relative min-w-0 rounded-[1.8rem] bg-[#08264b] dark:bg-[#132a47] p-3 shadow-[0_26px_70px_rgba(7,47,102,.19)] sm:p-5">
              <div aria-hidden className="absolute inset-0 rounded-[1.8rem] border border-white/10 bg-[radial-gradient(circle_at_90%_10%,#125eb259,transparent_40%)]" />
              <div className="relative rounded-2xl bg-white dark:bg-bg-card p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <NananMark/>
                    <div><p className="font-semibold leading-tight">Nanan</p><p className="text-xs text-[#59718d] dark:text-text-secondary">{t.account}</p></div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#dbe4ee] dark:border-border px-2.5 py-1.5 text-[11px] font-medium text-[#526681] dark:text-text-secondary"><span className="size-1.5 rounded-full bg-[#f58220] dark:bg-brand-orange"/>{t.conversation}</span>
                </div>
                <p className="mt-5 text-[11px] font-bold uppercase tracking-widest text-[#526681] dark:text-text-secondary">{t.examples}</p>
                <div role="group" aria-label={t.examples} className="mt-2 grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-3">
                  {roles.map(({key, Icon}) => (
                    <button data-testid={`nanan-role-${key}`} key={key} type="button" aria-pressed={role===key} onClick={()=>setRole(key)} className={`inline-flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-xs font-semibold leading-tight transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0453cb] dark:focus-visible:outline-accent ${role===key?"border-[#0453cb] dark:border-accent bg-[#eaf2ff] dark:bg-[#202f45] text-[#0453cb] dark:text-accent-hover":"border-[#e0e7f0] dark:border-border text-[#455a74] dark:text-text-secondary hover:bg-[#f3f7fc] dark:hover:bg-bg-alt"}`}>
                      <Icon aria-hidden className="size-4 shrink-0"/><span className="min-w-0 break-words">{t.scenarios[key].label}</span>
                    </button>
                  ))}
                </div>
                <div ref={panel} aria-live="polite" data-testid="nanan-role-response" className="mt-4 min-w-0 space-y-3 rounded-xl bg-[#f4f7fb] dark:bg-bg-alt p-3 sm:p-4">
                  <p data-nanan-reply className="ml-auto max-w-[91%] rounded-2xl rounded-br-sm bg-[#0453cb] px-4 py-3 text-sm font-medium leading-relaxed text-white">{scenario.prompt}</p>
                  <div data-nanan-reply className="rounded-xl border border-[#dce6f1] dark:border-border bg-white dark:bg-bg-card p-3">
                    <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-[#59718d] dark:text-text-secondary">{t.steps}</p>
                    <ol className="space-y-2">{scenario.steps.map(step=><li className="flex items-center gap-2 text-xs font-medium text-[#3a506b] dark:text-text-secondary" key={step}><span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#dff1e8] dark:bg-[#173b30] text-[#116149] dark:text-[#a4edcc]"><Check aria-hidden className="size-3"/></span>{step}</li>)}</ol>
                  </div>
                  <div data-nanan-reply className="rounded-xl border border-[#dce6f1] dark:border-border bg-white dark:bg-bg-card p-3">
                    <p className="flex items-center gap-2 text-xs font-semibold text-[#0453cb] dark:text-accent-hover"><NananMark className="size-7 rounded-[9px]"/>{t.from} <span className="font-normal text-[#526681] dark:text-text-secondary">· {t.reply}</span></p>
                    <p className="mt-2 text-sm leading-relaxed text-[#263d5e] dark:text-text">{scenario.result}</p>
                    <div className="mt-3 grid grid-cols-2 gap-2">{scenario.stats.map(stat=><div key={stat.label} className="min-w-0 rounded-lg border border-[#dce6f1] dark:border-border bg-[#f8fbff] dark:bg-bg-alt p-2.5"><p className="text-[11px] leading-snug text-[#526681] dark:text-text-secondary">{stat.label}</p><p className="mt-1 text-xl font-semibold tabular-nums text-[#0453cb] dark:text-accent-hover">{stat.value}</p></div>)}</div>
                    <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-[#526681] dark:text-text-secondary"><ChevronRight aria-hidden className="mt-0.5 size-3 shrink-0 text-[#f58220] dark:text-brand-orange"/><span><strong>{t.next} :</strong> {scenario.next}</span></p>
                  </div>
                </div>
                <p className="mt-3 text-[11px] leading-relaxed text-[#526681] dark:text-text-secondary">{t.exampleNote}</p>
                <button type="button" ref={screenshotButton} data-testid="nanan-proof-open" onClick={()=>{setProofOpen(true); dialog.current?.showModal();}} className="mt-2 inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-[#0453cb] dark:text-accent-hover hover:underline"><Eye aria-hidden className="size-4"/>{t.screenshot}</button>
              </div>
            </div>
          </div>
        </section>

        <section id="nanan-workflow" className="bg-white dark:bg-bg py-16 md:py-24 scroll-mt-24">
          <div className="container">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:items-end">
              <div><p className="mb-3 text-xs font-bold uppercase tracking-[.14em] text-[#0453cb] dark:text-accent-hover">01 · Nanan</p><h2 data-gsap-title className="leading-display max-w-[15ch] font-sans text-[clamp(2.2rem,4.6vw,4.2rem)] font-semibold tracking-[-.045em]">{t.workflowTitle}</h2></div>
              <p className="max-w-xl text-base leading-relaxed text-[#3a506b] dark:text-text-secondary md:text-lg">{t.workflowIntro}</p>
            </div>
            <div aria-hidden className="mt-10 h-1 overflow-hidden rounded-full bg-[#dce8f8] dark:bg-bg-alt"><div data-gsap-line className="h-full w-full origin-left bg-gradient-to-r from-[#0453cb] via-[#0453cb] to-[#f58220]"/></div>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {t.workflow.map((item,i)=>{const Icon=workflowIcons[i];return <article data-gsap-reveal data-gsap-delay={i*.07} key={item.title} className="rounded-2xl border border-[#dce6f1] dark:border-border bg-[#f3f7fc] dark:bg-bg-alt p-6"><div className="flex items-center justify-between"><span className="grid size-11 place-items-center rounded-xl bg-white dark:bg-bg-card text-[#0453cb] dark:text-accent-hover"><Icon aria-hidden className="size-5"/></span><span className="font-mono text-xs font-semibold text-[#0453cb] dark:text-accent-hover">0{i+1}</span></div><h3 className="mt-5 text-xl font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-[#3a506b] dark:text-text-secondary">{item.text}</p></article>;})}
            </div>
            <div data-gsap-stage className="relative mt-12 grid min-w-0 overflow-hidden rounded-[1.8rem] bg-[#0b3265] dark:bg-[#132a47] p-6 text-white md:p-10 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-10">
              <div className="min-w-0"><p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#f6b67c]">KLASSCI · Nanan</p><h3 className="leading-display font-sans text-3xl font-semibold text-white md:text-4xl">{t.proposal}</h3><p className="mt-4 text-sm text-[#d1e4ff]">{t.proposalLabel}</p><p className="mt-2 text-xl font-medium text-white" style={{color:"#fff"}}>{t.proposalPrompt}</p></div>
              <div className="mt-6 min-w-0 rounded-2xl border border-white/15 bg-white dark:bg-bg-card p-4 text-[#101c35] dark:text-text shadow-xl sm:p-5 lg:mt-0">
                <div className="flex min-w-0 items-center justify-between gap-2"><span className="flex items-center gap-1.5 text-xs font-bold text-[#0453cb] dark:text-accent-hover"><ClipboardCheck aria-hidden className="size-4 shrink-0"/>{locale==="fr"?"Aperçu":"Preview"}</span><span className="text-[10px] font-medium text-[#526681] dark:text-text-secondary">{t.proposalNote}</span></div>
                <div className="mt-3 divide-y divide-[#e0e7f1] dark:divide-border rounded-lg border border-[#dce6f1] dark:border-border">
                  {t.proposalRows.map((row,i)=><div key={row} className="flex min-w-0 flex-wrap items-center justify-between gap-2 px-3 py-3"><span className="text-sm text-[#3a506b] dark:text-text-secondary">{row}</span><span className={`rounded-full px-2 py-1 text-[11px] font-semibold ${i?"bg-[#ffedd9] dark:bg-[#3d2b17] text-[#854a11] dark:text-[#ffca83]":"bg-[#e0f2e9] dark:bg-[#173b30] text-[#176147] dark:text-[#a4edcc]"}`}>{t.proposalStatus[i]}</span></div>)}
                </div>
                <div className="mt-4" aria-live="polite">
                  {approval==="ready"?<button type="button" data-testid="nanan-approval-preview" onClick={()=>setApproval("pending")} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0453cb] px-3 py-2.5 text-sm font-semibold text-white hover:bg-[#0345ad]">{t.previewButton}<ArrowRight aria-hidden className="size-4"/></button>:approval==="pending"?<div className="grid grid-cols-2 gap-2"><button data-testid="nanan-approval-approve" type="button" onClick={()=>setApproval("accepted")} className="min-h-11 rounded-lg bg-[#0453cb] px-3 py-2.5 text-sm font-semibold text-white">{t.approve}</button><button data-testid="nanan-approval-decline" type="button" onClick={()=>setApproval("declined")} className="min-h-11 rounded-lg border border-[#dce6f1] dark:border-border px-3 py-2.5 text-sm font-semibold text-[#3a506b] dark:text-text-secondary">{t.refuse}</button></div>:<div className="rounded-lg bg-[#edf5ff] dark:bg-[#202f45] p-3"><p className="text-sm font-medium text-[#0453cb] dark:text-accent-hover">{approval==="accepted"?t.accepted:t.declined}</p><button type="button" onClick={()=>setApproval("ready")} className="mt-2 inline-flex min-h-11 items-center text-xs font-semibold text-[#0453cb] dark:text-accent-hover underline">{t.previewAgain}</button></div>}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-[#dbe5f3] dark:border-border bg-[#eaf2ff] dark:bg-[#202f45] py-16 md:py-24">
          <div className="container grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] lg:items-center lg:gap-14">
            <div className="min-w-0"><p className="mb-3 text-xs font-bold uppercase tracking-[.14em] text-[#0453cb] dark:text-accent-hover">02 · KLASSCI Care</p><h2 data-gsap-title className="leading-display max-w-[17ch] font-sans text-[clamp(2.2rem,4.6vw,4.2rem)] font-semibold tracking-[-.045em]">{t.careTitle}</h2><p className="mt-5 max-w-xl text-base leading-relaxed text-[#3a506b] dark:text-text-secondary md:text-lg">{t.careBody}</p></div>
            <div data-gsap-stage className="min-w-0 rounded-[1.8rem] border border-[#d2e2f9] dark:border-border bg-white dark:bg-bg-card p-5 shadow-[0_22px_55px_rgba(7,47,102,.08)] sm:p-7">
              <div data-gsap-scrub="scale" className="min-w-0"><NananMark className="size-12 rounded-[15px] shadow-[0_10px_28px_rgba(4,83,203,.22)]"/><div className="mt-6 space-y-3">{t.careCard.map((step,i)=>{const Icon=careIcons[i];return <div className="flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6f1] dark:border-border bg-[#f8fbff] dark:bg-bg-alt p-3.5" key={step}><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#0453cb] text-white"><Icon aria-hidden className="size-4"/></span><span className="min-w-0 flex-1 text-sm font-semibold text-[#263d5e] dark:text-text">{step}</span><ChevronRight className="size-4 shrink-0 text-[#f58220] dark:text-brand-orange" aria-hidden/></div>})}</div></div>
            </div>
          </div>
        </section>

        <section className="bg-white dark:bg-bg py-16 md:py-24">
          <div className="container">
            <div className="mb-9 max-w-3xl"><p className="mb-3 text-xs font-bold uppercase tracking-[.14em] text-[#0453cb] dark:text-accent-hover">03 · {locale==="fr"?"Confiance":"Trust"}</p><h2 data-gsap-title className="leading-display font-sans text-[clamp(2.2rem,4.6vw,4.2rem)] font-semibold tracking-[-.045em]">{t.securityTitle}</h2><p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3a506b] dark:text-text-secondary md:text-lg">{t.securityBody}</p></div>
            <div className="grid gap-4 md:grid-cols-3">{t.safeguards.map((item,i)=>{const Icon=safeIcons[i];return <article data-gsap-reveal data-gsap-delay={i*.06} className="rounded-2xl border border-[#dce6f1] dark:border-border bg-[#f9fbfe] dark:bg-bg-alt p-5" key={item.title}><span className="grid size-11 place-items-center rounded-xl bg-[#eaf2ff] dark:bg-[#202f45] text-[#0453cb] dark:text-accent-hover"><Icon aria-hidden className="size-5"/></span><h3 className="mt-4 text-lg font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-[#3a506b] dark:text-text-secondary">{item.text}</p></article>})}</div>
            <div className="mt-6 grid gap-4 rounded-xl border border-[#dce6f1] dark:border-border p-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center"><div><h3 className="text-sm font-semibold text-[#0453cb] dark:text-accent-hover">{t.transparent}</h3><p className="mt-2 max-w-4xl text-sm leading-relaxed text-[#526681] dark:text-text-secondary">{t.note}</p></div><div className="grid gap-1"><Link href={`/${locale}/docs/changelog`} className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-[#0453cb] dark:text-accent-hover hover:underline"><BookOpen className="size-4 shrink-0" aria-hidden/>{t.docs}</Link><Link href={`/${locale}/securite`} className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-[#0453cb] dark:text-accent-hover hover:underline"><ArrowRight className="size-4 shrink-0" aria-hidden/>{t.securityLink}</Link></div></div>
          </div>
        </section>

        <dialog ref={dialog} data-testid="nanan-proof-dialog" onClose={()=>{setProofOpen(false); screenshotButton.current?.focus();}} onClick={e=>{if(e.target===dialog.current)dialog.current?.close();}} aria-label={t.screenshotTitle} className="max-h-[90vh] w-[min(94vw,36rem)] overflow-y-auto rounded-2xl border border-[#dce6f1] dark:border-border bg-white dark:bg-bg-card p-0 text-[#101c35] dark:text-text shadow-2xl backdrop:bg-[#071d3b]/70">
          <div className="flex items-center justify-between gap-3 border-b border-[#dce6f1] dark:border-border p-4"><p className="font-semibold">{t.screenshotTitle}</p><button aria-label={t.close} type="button" onClick={()=>dialog.current?.close()} className="grid size-11 shrink-0 place-items-center rounded-full border border-[#dce6f1] dark:border-border text-[#0453cb] dark:text-accent-hover hover:bg-[#eaf2ff] dark:hover:bg-[#202f45]"><X aria-hidden className="size-5"/></button></div>
          <div className="flex flex-col items-center gap-3 bg-[#f4f7fb] dark:bg-bg-alt p-4">{proofOpen&&<Image src="/img/changelog/2026-09/assistant-bureau-apres.webp" alt={t.screenshotTitle} width={480} height={900} unoptimized className="max-h-[65vh] w-auto max-w-full rounded-lg object-contain"/>}<p className="text-center text-xs text-[#526681] dark:text-text-secondary">{t.screenshotNote}</p></div>
        </dialog>
      </main>
      <Footer/>
    </>
  );
}
