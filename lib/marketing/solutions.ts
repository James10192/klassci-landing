// Public capabilities and existing product screenshots.
export const solutions = {
  "finance": {
    "image": "/img/dashboard/finance.png",
    "og": "finance.jpg",
    "fr": {
      "label": "Finances et recouvrement",
      "title": "Gardez une vision claire de vos encaissements.",
      "intro": "Suivez les paiements, les échéances et les soldes dans un même environnement.",
      "problem": "Quand les reçus et les soldes sont dispersés dans plusieurs fichiers, la direction doit reconstituer sa situation financière avant de décider.",
      "steps": [
        [
          "À la caisse",
          "Enregistrez les paiements et éditez les reçus."
        ],
        [
          "Au service financier",
          "Identifiez les échéances et les soldes par étudiant."
        ],
        [
          "À la direction",
          "Consultez les rapports disponibles pour préparer vos décisions."
        ]
      ],
      "question": "Comment adapter le suivi à nos frais de scolarité ?",
      "answer": "Le paramétrage des catégories de frais, échéances et autorisations est à vérifier selon votre établissement.",
      "alt": "Interface KLASSCI de suivi financier"
    },
    "en": {
      "label": "Finance and collections",
      "title": "Keep a clear view of school fee collections.",
      "intro": "Track payments, instalments and balances in one environment.",
      "problem": "When receipts and balances live in separate spreadsheets, leadership must reconstruct its financial position before making decisions.",
      "steps": [
        [
          "Cash desk",
          "Record payments and issue receipts."
        ],
        [
          "Finance office",
          "Identify instalments and balances by student."
        ],
        [
          "Leadership",
          "Review available reports to prepare decisions."
        ]
      ],
      "question": "How can we adapt tracking to our tuition fees?",
      "answer": "Fee categories, instalments and permissions must be configured for your institution.",
      "alt": "KLASSCI financial tracking screen"
    }
  },
  "scolarite": {
    "image": "/img/dashboard/notes-bulletins.png",
    "og": "bulletins.jpg",
    "fr": {
      "label": "Gestion académique",
      "title": "Des dossiers académiques fiables, de la classe au jury.",
      "intro": "Organisez les notes, présences, bulletins et parcours académiques au sein de votre établissement.",
      "problem": "Les notes dispersées et les listes incohérentes compliquent les vérifications avant la publication des résultats.",
      "steps": [
        [
          "Enseignants",
          "Saisissez les notes et suivez les présences."
        ],
        [
          "Scolarité",
          "Vérifiez les dossiers et préparez les bulletins."
        ],
        [
          "Direction des études",
          "Suivez les cursus et crédits selon leur configuration."
        ]
      ],
      "question": "Les règles sont-elles identiques pour tous les cursus ?",
      "answer": "Les parcours LMD et BTS ont des besoins distincts. La démonstration permet de vérifier le paramétrage applicable à vos filières.",
      "alt": "Interface KLASSCI de notes et bulletins"
    },
    "en": {
      "label": "Academic operations",
      "title": "Reliable academic records, from classroom to examination board.",
      "intro": "Organise grades, attendance, report cards and academic programmes across your institution.",
      "problem": "Scattered grades and inconsistent lists make checks difficult before results are published.",
      "steps": [
        [
          "Teachers",
          "Enter grades and track attendance."
        ],
        [
          "Registrar",
          "Check records and prepare report cards."
        ],
        [
          "Academic leadership",
          "Track programmes and credits according to their configuration."
        ]
      ],
      "question": "Are rules identical for all programmes?",
      "answer": "LMD and BTS programmes have different needs. A demonstration helps verify the configuration for your programmes.",
      "alt": "KLASSCI grades and report cards screen"
    }
  },
  "gouvernance": {
    "image": "/img/dashboard/personnel.png",
    "og": "tableau-de-bord.jpg",
    "fr": {
      "label": "Gouvernance et accès",
      "title": "À chacun ses responsabilités, à la direction sa visibilité.",
      "intro": "Organisez les rôles de vos équipes et limitez les accès aux personnes habilitées.",
      "problem": "Les comptes partagés et les droits trop larges compliquent la séparation des responsabilités.",
      "steps": [
        [
          "Administration",
          "Organisez les comptes et rôles de votre personnel."
        ],
        [
          "Équipes",
          "Accédez aux fonctions correspondant à vos missions."
        ],
        [
          "Direction",
          "Consultez les informations de pilotage et historiques disponibles selon vos droits."
        ]
      ],
      "question": "Comment adapter les droits à notre organisation ?",
      "answer": "Les autorisations doivent refléter les responsabilités de chaque équipe. La démonstration permet de vérifier vos besoins de séparation des tâches.",
      "alt": "Interface KLASSCI de gestion du personnel"
    },
    "en": {
      "label": "Governance and access",
      "title": "Clear responsibilities for teams, visibility for leadership.",
      "intro": "Organise team roles and restrict access to authorised staff.",
      "problem": "Shared accounts and overly broad permissions make segregation of duties difficult.",
      "steps": [
        [
          "Administration",
          "Organise staff accounts and roles."
        ],
        [
          "Teams",
          "Access functions relevant to your responsibilities."
        ],
        [
          "Leadership",
          "Review available management information and histories according to your permissions."
        ]
      ],
      "question": "How can access be adapted to our organisation?",
      "answer": "Permissions must reflect team responsibilities. A demonstration helps review your segregation-of-duties requirements.",
      "alt": "KLASSCI staff management screen"
    }
  }
} as const;
export type SolutionKey = keyof typeof solutions;
export const solutionKeys = Object.keys(solutions) as SolutionKey[];
export const solutionPath = (key: SolutionKey) => "/solutions/" + key;
