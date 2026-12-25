import type { StoryKey } from "./home-story";

type Proof = { id: string; width: number; height: number; fr: string; en: string; frDetail: string; enDetail: string };
const proof = (id:string,width:number,height:number,fr:string,en:string,frDetail:string,enDetail:string): Proof => ({id,width,height,fr,en,frDetail,enDetail});

/** Actual screenshots from the presentation instance, cropped and anonymised.
 * No confidential account data, production metrics or synthetic product UI.
 * UI language is French, even on the English landing. */
export const storyProofs: Record<StoryKey, readonly Proof[]> = {
  finance: [
    proof("finance",1296,1000,"Situation par classe","Class balances","Montants attendus, réglés, restant à payer et échus impayés : quatre informations bien distinctes.","Expected, paid, outstanding and overdue amounts are kept distinct."),
    proof("payments",1500,925,"Historique des paiements","Payment history","Un historique filtrable par étudiant, reçu, date et statut de validation.","Search by student, receipt, date and validation status."),
  ],
  scolarite: [
    proof("jury",1500,680,"Délibération et PV","Jury and minutes","Jury de démonstration publié, quorum affiché et procès-verbal numéroté. Une correction passe par la rectification du PV.","Published demonstration jury, quorum and numbered minutes. Corrections go through the minutes amendment process."),
    proof("results",1226,1000,"Résultats LMD","LMD results","Consultez les résultats par classe et génération de bulletins.","Review results by class and report-card generation."),
    proof("student",1215,423,"Réclamation étudiant","Student appeal","L’espace de réclamation indique le délai et le suivi. Aucun dossier n’est ouvert dans cette capture.","The appeal workspace explains the deadline and follow-up. No appeal is open in this screenshot."),
    proof("reclamations",1214,388,"Traitement scolarité","Staff review","L’enseignant émet un avis, le personnel habilité tranche. File de démonstration vide.","The teacher provides an opinion; authorised staff decide. Empty demonstration queue."),
  ],
  gouvernance: [
    proof("audit",1500,683,"Historique d’une moyenne","Grade history","Historique d'une moyenne de test, avec chronologie, rôle, valeurs avant/après et recalcul.","Test grade history with timeline, role, before/after values and recalculation."),
    proof("roles",859,1000,"Permissions par rôle","Role permissions","Les autorisations sont configurables par rôle ; l’écran distingue les droits accordés et non accordés.","Permissions are configurable by role; granted and ungranted actions are visible."),
  ],
  enseignement: [
    proof("detail",1310,815,"Heures par matière","Hours by subject","Par matière : heures planifiées, réalisées, restantes et enseignants affectés.","By subject: planned, delivered and remaining hours, and assigned teachers."),
    proof("hours",1500,953,"Vue par classe","Class overview","Comparez la charge pédagogique prévue et réalisée pour les classes.","Compare planned and completed teaching hours by class."),
  ],
};
