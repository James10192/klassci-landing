// Editorial journey: recognition -> concrete workflows -> institutional editions.
// The LMS block describes a vision, never an available commercial product.
export const storyKeys = ["finance", "scolarite", "gouvernance", "enseignement"] as const;
export type StoryKey = typeof storyKeys[number];

export const homeStory = {
  fr: {
    kicker: "Une école, des centaines de décisions chaque jour.",
    title: "Une école. Un seul espace.",
    heroVisualLabel:"Le quotidien, simplifié",
    heroPortraitCaption:"Au service de vos équipes",
    lead: "Paiements égarés, notes ressaisies, réponses qui tardent. KLASSCI relie vos équipes et vos données dans un même espace.",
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
    demo: "Réserver une démonstration",
    student: "Étudiant ? S’inscrire",
    discover: "Découvrir les solutions",
    identity: "À chaque établissement, son parcours.",
    identityIntro: "Vous vous reconnaissez dans ces situations ? Choisissez l’environnement KLASSCI conçu pour votre activité.",
    optional: "À vous de mesurer",
    optionalIntro: "Des outils gratuits et indépendants de la réservation de démonstration.",
    tools: ["Évaluer votre maturité numérique", "Simuler vos recettes scolaires", "Estimer votre charge administrative"],
    close: "Parlons de votre réalité, pas seulement de nos fonctionnalités.",
    closeText: "Découvrez comment KLASSCI pourrait s’intégrer à vos méthodes de travail. Aucun questionnaire de qualification préalable.",
    scenes: {
      finance: {
        role: "Direction · Comptabilité", short: "Un paiement introuvable.",
        headline: "À la fin du mois, savez-vous vraiment qui a payé ?",
        pain: "Les reçus, listes Excel et preuves Mobile Money ne racontent pas toujours la même histoire. La caisse sollicite la scolarité, un étudiant revient avec son reçu, et le directeur attend le total exact.",
        response: "Sur KLASSCI, les encaissements, les frais et le dossier étudiant sont reliés. Retrouvez le solde, suivez les échéances et vérifiez les sommes attendues par classe.",
        moves: ["Retrouver un paiement et son reçu", "Identifier les soldes et impayés", "Consulter la situation financière par classe"],
        details: ["Rechercher dans le dossier étudiant et retrouver le justificatif associé.", "Comparer les montants attendus et les encaissements enregistrés.", "Visualiser les données par classe pour préparer le suivi des échéances."],
        outcome: "Une caisse qui répond avec des informations vérifiables.",
        link: "Explorer la gestion financière"
      },
      scolarite: {
        role: "Scolarité · Enseignants", short: "Des notes dans plusieurs fichiers.",
        headline: "Pourquoi ressaisir le même dossier à chaque étape ?",
        pain: "À la rentrée, les dossiers s’accumulent. Aux examens, les notes arrivent par plusieurs canaux. La scolarité réconcilie les listes, corrige les doublons et les bulletins prennent du retard.",
        response: "KLASSCI rassemble les inscriptions, les classes, les présences, les notes et les résultats autour du dossier étudiant. Les équipes disposent d’un suivi adapté à leur cursus et à leurs droits.",
        moves: ["Centraliser les inscriptions et dossiers", "Suivre classes, présences et évaluations", "Préparer les résultats et documents académiques"],
        details: ["Partir d’un dossier étudiant partagé plutôt que ressaisir les mêmes données.", "Retrouver le suivi de la classe et les résultats selon les droits de chacun.", "Préparer les pièces académiques à partir des données déjà enregistrées."],
        outcome: "Des dossiers plus fiables, de la rentrée aux résultats.",
        link: "Explorer la gestion académique"
      },
      gouvernance: {
        role: "Direction · Administration · Familles", short: "Trois appels pour une réponse.",
        headline: "Diriger une école ne devrait pas dépendre d’un fichier envoyé sur WhatsApp.",
        pain: "Les informations restent chez différentes personnes. Quand un collaborateur est absent ou qu’un parent pose une question, il faut reconstituer la situation à partir de messages, fichiers et appels.",
        response: "KLASSCI propose des espaces par rôle, des tableaux de bord et des permissions pour que les équipes habilitées puissent suivre les opérations et coordonner leur travail. Les familles accèdent aux parcours qui leur sont dédiés.",
        moves: ["Consulter des indicateurs communs", "Attribuer les accès selon les responsabilités", "Suivre les opérations et communiquer"],
        details: ["Rassembler les indicateurs utiles aux équipes de direction.", "Définir les permissions au lieu de partager un accès commun.", "Retrouver les opérations et les informations disponibles pour chaque rôle."],
        outcome: "Une direction qui peut décider sur une information mieux partagée.",
        link: "Explorer le pilotage et les accès"
      },
      enseignement: {
        role: "Établissements · Enseignants · Étudiants", short: "Le cours s’arrête à la sortie.",
        headline: "Et si apprendre ne s’arrêtait plus à la porte de la classe ?",
        pain: "Les supports se perdent entre groupes de discussion, les cours à distance sont difficiles à organiser et l’enseignant manque parfois de visibilité sur ce que ses apprenants ont réellement suivi.",
        response: "KLASSCI Learn, notre espace de cours en ligne en développement, a pour objectif d’aider les établissements à organiser leurs classes en direct, partager les ressources pédagogiques et suivre la progression des étudiants.",
        moves: ["Prolonger les cours des écoles", "Partager les ressources pédagogiques", "Apprendre, pratiquer et suivre sa progression"],
        details: ["Prévoir des classes en direct adaptées aux cours des établissements.", "Rendre les ressources pédagogiques disponibles dans le même espace.", "Donner aux enseignants une meilleure visibilité sur la progression."],
        outcome: "La continuité pédagogique, même hors de la salle de classe.",
        link: "Découvrir KLASSCI Learn"
      }
    }
  },
  en: {
    kicker: "One institution, hundreds of decisions every day.",
    title: "One school. One workspace.",
    heroVisualLabel:"Everyday work, simplified",
    heroPortraitCaption:"Built for your teams",
    lead: "Missing payments, duplicate grades, delayed answers. KLASSCI connects your people and information in one place.",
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
    demo: "Book a demonstration",
    student: "Student? Apply",
    discover: "Explore solutions",
    identity: "The right path for your institution.",
    identityIntro: "Recognise these situations? Choose the KLASSCI environment designed for your work.",
    optional: "Measure your own needs",
    optionalIntro: "Free tools, separate from demo booking.",
    tools: ["Assess your digital readiness", "Simulate school fee collections", "Estimate administrative workload"],
    close: "Let’s talk about your reality, not just our features.",
    closeText: "Explore how KLASSCI could fit your team’s workflows. No preliminary qualification questionnaire.",
    scenes: {
      finance: {
        role: "Leadership · Accounting", short: "A payment you cannot find.",
        headline: "At the end of the month, do you really know who has paid?",
        pain: "Receipts, spreadsheets and mobile-money confirmations do not always tell the same story. Cashiers ask academic staff, a student returns with a receipt and leadership waits for the exact total.",
        response: "KLASSCI connects collections, fees and student records. Find balances, follow due dates and review expected amounts by class.",
        moves: ["Find a payment and its receipt", "Identify balances and outstanding fees", "Review financial status by class"],
        details: ["Search the student record and find the associated receipt.", "Compare expected fees with recorded collections.", "Review data by class to prepare due-date follow-up."],
        outcome: "A finance team that can answer with verifiable information.",
        link: "Explore financial management"
      },
      scolarite: {
        role: "Academic administration · Teachers", short: "Grades in scattered files.",
        headline: "Why enter the same student record at every step?",
        pain: "Applications pile up at intake. At exams, grades arrive through multiple channels. Academic staff reconcile lists and duplicates, while report cards take longer.",
        response: "KLASSCI brings enrolment, classes, attendance, grades and results together around the student record. Teams use workflows suited to their programme and access rights.",
        moves: ["Centralise student records and enrolment", "Follow classes, attendance and assessments", "Prepare results and academic documents"],
        details: ["Start with a shared student record instead of entering information again.", "Review class activity and results according to each role’s access.", "Prepare academic documents from information already recorded."],
        outcome: "More reliable records, from intake to results.",
        link: "Explore academic management"
      },
      gouvernance: {
        role: "Leadership · Administration · Families", short: "Three calls for one answer.",
        headline: "Running a school should not depend on a file sent over WhatsApp.",
        pain: "Information sits with different people. If a colleague is absent or a parent asks a question, the team must reconstruct the situation from messages, files and calls.",
        response: "KLASSCI provides role-based workspaces, dashboards and permissions so authorised teams can follow operations and coordinate. Families can access their dedicated pathways.",
        moves: ["Review shared indicators", "Assign access according to responsibilities", "Track operations and communicate"],
        details: ["Bring leadership indicators together.", "Define permissions instead of sharing one common login.", "Review operations and information available to each role."],
        outcome: "Leadership can make decisions using better-shared information.",
        link: "Explore governance and access"
      },
      enseignement: {
        role: "Institutions · Teachers · Students", short: "Learning ends at the classroom door.",
        headline: "What if learning continued beyond the classroom door?",
        pain: "Materials get lost in group chats, remote classes are hard to organise and teachers may struggle to see what their learners have actually completed.",
        response: "KLASSCI Learn, our online classroom space in development, aims to help schools organise live classes, share learning materials and track student progress.",
        moves: ["Extend school courses online", "Share course resources", "Learn, practise and track progress"],
        details: ["Plan online classes suited to school subjects.", "Keep learning resources available in the same space.", "Give teachers clearer visibility into learner progress."],
        outcome: "Learning continuity, even outside the classroom.",
        link: "Explore KLASSCI Learn"
      }
    }
  }
} as const;
