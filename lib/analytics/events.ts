// Typed event catalogue for KLASSCI landing analytics.
// Each event name maps to a strict props type so calls to track() are checked.

/**
 * Les endroits d'ou part un appel a l'action.
 *
 * Nomme et exporte : les barres de navigation partagent desormais une meme
 * coquille, et chaque page lui passe ses propres declencheurs — il leur faut un
 * type a annoter, sans quoi la liste se contourne par une chaine libre et le
 * catalogue cesse d'etre un catalogue.
 */
export type CtaLocation =
  | "nav"
  | "nav_docs"
  | "nav_inscription"
  | "hub_inscription"
  | "hub_nav_contact"
  | "hub_hero_demo"
  | "hub_benefits_demo"
  | "hub_administrative_cost"
  | "grande_ecole_demo"
  | "hero_primary"
  | "hero_secondary"
  | "letter"
  | "pricing_essentiel"
  | "pricing_pro"
  | "pricing_elite"
  | "pricing_elite_trial"
  | "pricing_compare_open"
  | "pricing_partenaire"
  | "footer";

export type AnalyticsEventMap = {
  cta_click: {
    location: CtaLocation;
    locale: "fr" | "en";
  };
  home_situation_select: { situation: "finance" | "scolarite" | "gouvernance" | "enseignement"; locale: "fr" | "en" };
  home_tutorial_click: { situation: "finance" | "scolarite" | "gouvernance" | "enseignement"; locale: "fr" | "en" };
  solution_demo_click: { solution: "finance" | "scolarite" | "gouvernance"; locale: "fr" | "en" };
  lms_profile_select: { role: "etablissement" | "centre" | "formateur" | "apprenant"; locale: "fr" | "en" };
  lms_interest_click: { role: "etablissement" | "centre" | "formateur" | "apprenant"; locale: "fr" | "en" };
  lms_preview_start: { locale: "fr" | "en" };
  lms_preview_complete: { locale: "fr" | "en" };
  diagnostic_start: { locale: "fr" | "en" };
  diagnostic_complete: { locale: "fr" | "en" };
  diagnostic_contact_click: { locale: "fr" | "en" };
  free_tool_contact_click: { tool: "recettes" | "charge-administrative"; locale: "fr" | "en" };
  demo_started: { locale: "fr" | "en" };
  demo_requested: { locale: "fr" | "en" };
  feature_modal_open: {
    feature: "notes" | "finance" | "planning" | "presences" | "lmd" | "personnel" | "accessibilite";
    locale: "fr" | "en";
  };
  faq_open: {
    index: number;
    locale: "fr" | "en";
  };
  contact_submit: {
    school_type: string;
    has_phone: boolean;
    has_message: boolean;
    locale: "fr" | "en";
  };
  contact_submit_success: {
    locale: "fr" | "en";
  };
  contact_submit_error: {
    locale: "fr" | "en";
  };
  /** Le visiteur dit qui il est avant d'écrire : un étudiant est renvoyé au portail. */
  contact_profil: {
    profil: "etablissement" | "etudiant";
    locale: "fr" | "en";
  };
  contact_vers_portail: {
    cible: "inscription" | "reinscription" | "rendez_vous";
    locale: "fr" | "en";
  };
  /** Un « établissement » dont le message parle d'inscription : on a demandé confirmation. */
  contact_alerte_etudiant: {
    locale: "fr" | "en";
  };
  language_switch: {
    from: "fr" | "en";
    to: "fr" | "en";
  };
  theme_toggle: {
    to: "light" | "dark";
  };
  video_play: {
    locale: "fr" | "en";
  };
};

export type AnalyticsEventName = keyof AnalyticsEventMap;

export type EventProps<N extends AnalyticsEventName> = AnalyticsEventMap[N];
