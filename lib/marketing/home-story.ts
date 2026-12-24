// Editorial journey: recognition -> concrete workflows -> institutional editions.
// The LMS block describes a vision, never an available commercial product.
export const storyKeys = ["finance", "scolarite", "gouvernance", "enseignement"] as const;
export type StoryKey = typeof storyKeys[number];

export const homeStory = {
  fr: {
    kicker: "Une école, des centaines de décisions chaque jour.",
    title: "Votre établissement mérite mieux que des informations dispersées.",
    lead: "Un paiement introuvable, une note ressaisie, un parent qui attend une réponse. KLASSCI relie les équipes pour que chacun retrouve la bonne information, au bon moment.",
    choose: "Quelle situation vous parle le plus ?",
    explore: "Voir la réponse de KLASSCI",
    situation: "Situation du quotidien",
    before: "Le problème",
    after: "La réponse KLASSCI",
    evidence: "Aperçu de l’interface KLASSCI",
    vision: "Vision du nouveau LMS · en développement",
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
        role: "Direction · Comptabilité", short: "Un paiement reçu, mais toujours introuvable.",
        headline: "À la fin du mois, savez-vous vraiment qui a payé ?",
        pain: "Les reçus, listes Excel et preuves Mobile Money ne racontent pas toujours la même histoire. La caisse sollicite la scolarité, un étudiant revient avec son reçu, et le directeur attend le total exact.",
        response: "Sur KLASSCI, les encaissements, les frais et le dossier étudiant sont reliés. Retrouvez le solde, suivez les échéances et vérifiez les sommes attendues par classe.",
        moves: ["Retrouver un paiement et son reçu", "Identifier les soldes et impayés", "Consulter la situation financière par classe"],
        outcome: "Une caisse qui répond avec des informations vérifiables.",
        link: "Explorer la gestion financière"
      },
      scolarite: {
        role: "Scolarité · Enseignants", short: "Les notes circulent dans plusieurs fichiers.",
        headline: "Pourquoi ressaisir le même dossier à chaque étape ?",
        pain: "À la rentrée, les dossiers s’accumulent. Aux examens, les notes arrivent par plusieurs canaux. La scolarité réconcilie les listes, corrige les doublons et les bulletins prennent du retard.",
        response: "KLASSCI rassemble les inscriptions, les classes, les présences, les notes et les résultats autour du dossier étudiant. Les équipes disposent d’un suivi adapté à leur cursus et à leurs droits.",
        moves: ["Centraliser les inscriptions et dossiers", "Suivre classes, présences et évaluations", "Préparer les résultats et documents académiques"],
        outcome: "Des dossiers plus fiables, de la rentrée aux résultats.",
        link: "Explorer la gestion académique"
      },
      gouvernance: {
        role: "Direction · Administration · Familles", short: "Il faut appeler trois personnes pour avoir une réponse.",
        headline: "Diriger une école ne devrait pas dépendre d’un fichier envoyé sur WhatsApp.",
        pain: "Les informations restent chez différentes personnes. Quand un collaborateur est absent ou qu’un parent pose une question, il faut reconstituer la situation à partir de messages, fichiers et appels.",
        response: "KLASSCI propose des espaces par rôle, des tableaux de bord et des permissions pour que les équipes habilitées puissent suivre les opérations et coordonner leur travail. Les familles accèdent aux parcours qui leur sont dédiés.",
        moves: ["Consulter des indicateurs communs", "Attribuer les accès selon les responsabilités", "Suivre les opérations et communiquer"],
        outcome: "Une direction qui peut décider sur une information mieux partagée.",
        link: "Explorer le pilotage et les accès"
      },
      enseignement: {
        role: "Établissements · Formateurs · Apprenants", short: "Le cours s’arrête quand la salle se vide.",
        headline: "Et si apprendre ne s’arrêtait plus à la porte de la classe ?",
        pain: "Les supports se perdent entre groupes de discussion, les cours à distance sont difficiles à organiser et l’enseignant manque parfois de visibilité sur ce que ses apprenants ont réellement suivi.",
        response: "Le nouveau KLASSCI LMS veut d’abord accompagner les écoles dans leurs cours en ligne : ressources, classe en direct, activités et progression. Il ouvrira aussi la formation à des centres et formateurs indépendants, avec des parcours par cohorte, ateliers et formations à leur rythme.",
        moves: ["Prolonger les cours des écoles", "Organiser une formation et sa cohorte", "Apprendre, pratiquer et suivre sa progression"],
        outcome: "Une vision qui relie l’école à de nouvelles formes d’apprentissage.",
        link: "Explorer la vision du LMS"
      }
    }
  },
  en: {
    kicker: "One institution, hundreds of decisions every day.",
    title: "Your institution deserves better than scattered information.",
    lead: "A missing payment, a grade entered twice, a parent waiting for an answer. KLASSCI connects teams so each person can find the right information at the right time.",
    choose: "Which situation feels most familiar?",
    explore: "See how KLASSCI helps",
    situation: "An everyday situation",
    before: "The problem",
    after: "How KLASSCI helps",
    evidence: "KLASSCI interface preview",
    vision: "New LMS vision · in development",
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
        role: "Leadership · Accounting", short: "A payment received, but impossible to find.",
        headline: "At the end of the month, do you really know who has paid?",
        pain: "Receipts, spreadsheets and mobile-money confirmations do not always tell the same story. Cashiers ask academic staff, a student returns with a receipt and leadership waits for the exact total.",
        response: "KLASSCI connects collections, fees and student records. Find balances, follow due dates and review expected amounts by class.",
        moves: ["Find a payment and its receipt", "Identify balances and outstanding fees", "Review financial status by class"],
        outcome: "A finance team that can answer with verifiable information.",
        link: "Explore financial management"
      },
      scolarite: {
        role: "Academic administration · Teachers", short: "Grades are scattered across several files.",
        headline: "Why enter the same student record at every step?",
        pain: "Applications pile up at intake. At exams, grades arrive through multiple channels. Academic staff reconcile lists and duplicates, while report cards take longer.",
        response: "KLASSCI brings enrolment, classes, attendance, grades and results together around the student record. Teams use workflows suited to their programme and access rights.",
        moves: ["Centralise student records and enrolment", "Follow classes, attendance and assessments", "Prepare results and academic documents"],
        outcome: "More reliable records, from intake to results.",
        link: "Explore academic management"
      },
      gouvernance: {
        role: "Leadership · Administration · Families", short: "Three calls are needed to get one answer.",
        headline: "Running a school should not depend on a file sent over WhatsApp.",
        pain: "Information sits with different people. If a colleague is absent or a parent asks a question, the team must reconstruct the situation from messages, files and calls.",
        response: "KLASSCI provides role-based workspaces, dashboards and permissions so authorised teams can follow operations and coordinate. Families can access their dedicated pathways.",
        moves: ["Review shared indicators", "Assign access according to responsibilities", "Track operations and communicate"],
        outcome: "Leadership can make decisions using better-shared information.",
        link: "Explore governance and access"
      },
      enseignement: {
        role: "Institutions · Trainers · Learners", short: "Learning stops when the classroom empties.",
        headline: "What if learning continued beyond the classroom door?",
        pain: "Materials get lost in group chats, remote classes are hard to organise and teachers may struggle to see what their learners have actually completed.",
        response: "The new KLASSCI LMS aims first to support schools with online courses: resources, live classes, activities and progress. It will also broaden access for training centres and independent trainers through cohort programmes, workshops and self-paced learning.",
        moves: ["Extend school courses online", "Organise a course and its cohort", "Learn, practise and track progress"],
        outcome: "A vision connecting schools with new ways to learn.",
        link: "Explore the LMS vision"
      }
    }
  }
} as const;
