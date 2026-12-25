// Editorial journey: recognition -> concrete workflows -> institutional editions.
// The LMS block describes a vision, never an available commercial product.
export const storyKeys = ["finance", "scolarite", "gouvernance", "enseignement"] as const;
export type StoryKey = typeof storyKeys[number];

export const homeStory = {
  fr: {
    kicker: "Une école, des centaines de décisions chaque jour.",
    title: "Une école. Des réponses.",
    heroVisualLabel:"Le quotidien, simplifié",
    heroPortraitCaption:"Au service de vos équipes",
    lead: "Qui a payé ? Qui a modifié une moyenne ? Les cours ont-ils été dispensés ? KLASSCI relie vos équipes et leurs données pour que ces questions trouvent une réponse.",
    choose: "Quelle situation vous parle le plus ?",
    explore: "Voir la réponse de KLASSCI",
    situation: "Situation du quotidien",
    watchTutorial: "Voir le tutoriel vidéo",
    before: "Le problème",
    practical:"En pratique",
    steps:"Les gestes du quotidien",
    outcomeLabel:"Ce qui change",
    aim:"Objectif de développement",
    after: "La réponse KLASSCI",
    evidence: "Aperçu de l’interface KLASSCI",
    vision: "KLASSCI Learn · en développement",
    demo: "Réserver un diagnostic gratuit",
    student: "Étudiant ? S’inscrire",
    discover: "Découvrir les solutions",
    identity: "À chaque établissement, son parcours.",
    identityIntro: "Vous vous reconnaissez dans ces situations ? Choisissez l’environnement KLASSCI conçu pour votre activité.",
    optional: "À vous de mesurer",
    optionalIntro: "Des outils gratuits et indépendants de la prise de rendez-vous.",
    tools: ["Évaluer votre maturité numérique", "Simuler vos recettes scolaires", "Estimer votre charge administrative"],
    close: "Parlons de votre réalité, pas seulement de nos fonctionnalités.",
    closeText: "Découvrez comment KLASSCI pourrait s’intégrer à vos méthodes de travail. Aucun questionnaire de qualification préalable.",
    scenes: {
      finance: {
        role: "Direction · Comptabilité", short: "Un étudiant a payé. Où est la preuve ?",
        headline: "Pourquoi un étudiant qui a déjà payé doit-il encore le prouver ?",
        pain: "Les reçus, listes Excel et preuves Mobile Money ne racontent pas toujours la même histoire. La caisse sollicite la scolarité, un étudiant revient avec son reçu, et le directeur attend le total exact.",
        response: "Sur KLASSCI, les encaissements, les frais et le dossier étudiant sont reliés. Retrouvez le solde, suivez les échéances et vérifiez les sommes attendues par classe.",
        moves: ["Retrouver un paiement et son reçu", "Identifier les soldes et impayés", "Consulter la situation financière par classe"],
        details: ["Rechercher dans le dossier étudiant et retrouver le justificatif associé.", "Comparer les montants attendus et les encaissements enregistrés.", "Visualiser les données par classe pour préparer le suivi des échéances."],
        outcome: "Une caisse qui répond avec des informations vérifiables.",
        link: "Explorer la gestion financière"
      },
      scolarite: {
        role: "Scolarité · Enseignants · Jurys", short: "Une décision de jury contestée.",
        headline: "Comment justifier une décision de jury à un étudiant ?",
        pain: "Une moyenne n’explique pas toujours une décision. Entre les feuilles de calcul, les échanges du jury et les résultats publiés, retrouver ce qui a motivé une décision peut devenir difficile. Et si un étudiant conteste sa note ?",
        response: "KLASSCI permet de consulter les résultats LMD, de gérer les jurys et leurs procès-verbaux ainsi que les réclamations de notes. L’enseignant donne son avis, le personnel habilité tranche.",
        moves: ["Consulter les résultats par classe", "Retrouver le jury et son PV", "Suivre une réclamation de note"],
        details: ["Examiner les résultats et bulletins selon le cursus.", "Suivre la composition, le quorum et le statut de publication du jury LMD.", "L’étudiant peut soumettre une contestation ; les équipes habilitées suivent son traitement."],
        outcome: "Des décisions académiques expliquées et documentées.",
        link: "Explorer la gestion académique"
      },
      gouvernance: {
        role: "Direction · Administration · Enseignants", short: "Une moyenne a changé. Par qui ?",
        headline: "Qui a modifié cette moyenne, et quand ?",
        pain: "Un résultat change après une saisie ou un recalcul. Sans historique, la direction doit interroger les collaborateurs pour comprendre l’origine de la modification. Les accès partagés compliquent encore le suivi.",
        response: "Le journal d’audit de KLASSCI présente l’historique des opérations enregistrées, les personnes, les dates et les valeurs avant/après. Les permissions permettent de répartir les actions selon les rôles.",
        moves: ["Retrouver l’origine d’une modification", "Comparer les valeurs avant et après", "Adapter les permissions du personnel"],
        details: ["Consulter la chronologie des événements audités.", "Examiner le détail d’un changement ou recalcul de résultat.", "Configurer les autorisations du personnel, selon les droits disponibles."],
        outcome: "Une responsabilité identifiable, sans devoir reconstituer l’histoire.",
        link: "Explorer le pilotage et les accès"
      },
      enseignement: {
        role: "Direction des études · Coordonnateurs", short: "Des heures de cours manquantes.",
        headline: "Les heures de cours prévues ont-elles réellement été dispensées ?",
        pain: "Un volume horaire figure au programme, mais les absences, les reports et les séances incomplètes rendent le suivi difficile. L’écart peut passer inaperçu jusqu'à l'approche des examens.",
        response: "La charge pédagogique KLASSCI rapproche les heures planifiées et réalisées, par classe et matière. Elle met en évidence le volume restant et les enseignants affectés.",
        moves: ["Comparer prévu et réalisé", "Identifier les heures restantes", "Retrouver les enseignants concernés"],
        details: ["Consulter la charge par classe et par période.", "Repérer les matières dont le volume enregistré reste à couvrir.", "Identifier les enseignants affectés pour organiser la suite."],
        outcome: "Repérer les écarts avant la fin du semestre.",
        link: "Explorer la gestion académique"
      }
    }
  },
  en: {
    kicker: "One institution, hundreds of decisions every day.",
    title: "One school. Clear answers.",
    heroVisualLabel:"Everyday work, simplified",
    heroPortraitCaption:"Built for your teams",
    lead: "Who has paid? Who changed a grade? Were planned classes delivered? KLASSCI connects your people and information so these questions can be answered.",
    choose: "Which situation feels most familiar?",
    explore: "See how KLASSCI helps",
    situation: "An everyday situation",
    watchTutorial: "Watch the video tutorial",
    before: "The problem",
    practical:"In practice",
    steps:"Everyday workflows",
    outcomeLabel:"What changes",
    aim:"Development goal",
    after: "How KLASSCI helps",
    evidence: "KLASSCI interface preview",
    vision: "KLASSCI Learn · in development",
    demo: "Book a free consultation",
    student: "Student? Apply",
    discover: "Explore solutions",
    identity: "The right path for your institution.",
    identityIntro: "Recognise these situations? Choose the KLASSCI environment designed for your work.",
    optional: "Measure your own needs",
    optionalIntro: "Free tools, separate from consultation booking.",
    tools: ["Assess your digital readiness", "Simulate school fee collections", "Estimate administrative workload"],
    close: "Let’s talk about your reality, not just our features.",
    closeText: "Explore how KLASSCI could fit your team’s workflows. No preliminary qualification questionnaire.",
    scenes: {
      finance: {
        role: "Leadership · Accounting", short: "A student paid. Where is the proof?",
        headline: "Why should a student who has paid have to prove it again?",
        pain: "Receipts, spreadsheets and mobile-money confirmations do not always tell the same story. Cashiers ask academic staff, a student returns with a receipt and leadership waits for the exact total.",
        response: "KLASSCI connects collections, fees and student records. Find balances, follow due dates and review expected amounts by class.",
        moves: ["Find a payment and its receipt", "Identify balances and outstanding fees", "Review financial status by class"],
        details: ["Search the student record and find the associated receipt.", "Compare expected fees with recorded collections.", "Review data by class to prepare due-date follow-up."],
        outcome: "A finance team that can answer with verifiable information.",
        link: "Explore financial management"
      },
      scolarite: {
        role: "Academic staff · Teachers · Juries", short: "A jury decision is challenged.",
        headline: "How do you explain a jury decision to a student?",
        pain: "A grade alone may not explain a decision. Spreadsheets, jury discussions and published results can make it difficult to reconstruct why a decision was made. What happens if a student challenges a grade?",
        response: "KLASSCI provides LMD results, jury and minutes workflows and grade appeals. Teachers give an opinion and authorised staff decide.",
        moves: ["Review results by class", "Find the jury and minutes", "Follow a grade appeal"],
        details: ["Review results and report cards suited to the programme.", "Follow the composition, quorum and publication status of an LMD jury.", "Students can submit an appeal; authorised staff track its progress."],
        outcome: "Academic decisions that can be explained and documented.",
        link: "Explore academic management"
      },
      gouvernance: {
        role: "Leadership · Administration · Teachers", short: "A grade changed. Who changed it?",
        headline: "Who changed this grade, and when?",
        pain: "A result changes after an update or recalculation. Without an audit trail, leadership must ask colleagues to understand why. Shared access makes it even harder to trace.",
        response: "KLASSCI's audit log shows recorded events, people, dates and before-and-after values. Permissions help distribute actions according to staff roles.",
        moves: ["Trace a modification", "Compare before and after values", "Adjust staff permissions"],
        details: ["Review the timeline of audited events.", "Examine a result change or recalculation in detail.", "Configure staff authorisations according to available rights."],
        outcome: "Traceable responsibilities without reconstructing the story.",
        link: "Explore governance and access"
      },
      enseignement: {
        role: "Academic leadership · Coordinators", short: "Missing teaching hours.",
        headline: "Were the planned teaching hours actually delivered?",
        pain: "A programme specifies teaching hours, but absences, rescheduling and incomplete sessions make tracking difficult. Gaps can go unnoticed until exams approach.",
        response: "KLASSCI compares planned and completed teaching hours by class and subject, highlighting remaining hours and assigned teachers.",
        moves: ["Compare planned and completed hours", "Identify remaining teaching hours", "Find the assigned teachers"],
        details: ["Review teaching workload by class and period.", "Identify subjects where recorded hours are still outstanding.", "Find the assigned teachers to plan next steps."],
        outcome: "Identify gaps before the end of the semester.",
        link: "Explore academic management"
      }
    }
  }
} as const;
