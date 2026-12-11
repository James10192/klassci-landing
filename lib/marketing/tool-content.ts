export const toolContent = {
  "recettes": {
    "fr": {
      "title": "Simulateur de recettes scolaires",
      "intro": "Estimez les recettes et les montants restant à encaisser pour une période, à partir de vos propres hypothèses.",
      "fields": [
        [
          "Effectif facturé",
          "500",
          1,
          1000000
        ],
        [
          "Frais moyens par élève sur la période (FCFA)",
          "350000",
          0,
          100000000
        ],
        [
          "Taux d’encaissement actuel (%)",
          "75",
          0,
          100
        ],
        [
          "Taux d’encaissement envisagé (%)",
          "85",
          0,
          100
        ]
      ],
      "outputs": [
        "Montant théorique facturé",
        "Recettes au taux actuel",
        "Reste à encaisser au taux actuel",
        "Recettes au taux envisagé",
        "Écart entre scénarios"
      ],
      "method": "Effectif × frais moyens = montant théorique. Recettes = montant × taux. L’écart peut être négatif. Hors remises, abandons de créance, frais et saisonnalité ; ne constitue pas une prévision garantie.",
      "link": "Découvrir la gestion financière",
      "solution": "/solutions/finance"
    },
    "en": {
      "title": "School fee collection simulator",
      "intro": "Estimate collections and outstanding fees for a period using your own assumptions.",
      "fields": [
        [
          "Number of billed students",
          "500",
          1,
          1000000
        ],
        [
          "Average fee per student for the period (XOF)",
          "350000",
          0,
          100000000
        ],
        [
          "Current collection rate (%)",
          "75",
          0,
          100
        ],
        [
          "Scenario collection rate (%)",
          "85",
          0,
          100
        ]
      ],
      "outputs": [
        "Theoretical billed amount",
        "Collections at current rate",
        "Outstanding at current rate",
        "Scenario collections",
        "Difference between scenarios"
      ],
      "method": "Students × average fee = theoretical amount. Collections = amount × rate. The difference can be negative. Excludes discounts, write-offs, fees and seasonality; not a guaranteed forecast.",
      "link": "Explore financial management",
      "solution": "/solutions/finance"
    }
  },
  "charge-administrative": {
    "fr": {
      "title": "Estimateur de charge administrative",
      "intro": "Mesurez le temps consacré à une tâche répétitive et comparez un scénario de réduction choisi par vos équipes.",
      "fields": [
        [
          "Nombre d’agents concernés",
          "3",
          1,
          10000
        ],
        [
          "Minutes par agent et par jour",
          "45",
          0,
          1440
        ],
        [
          "Jours travaillés par semaine",
          "5",
          1,
          7
        ],
        [
          "Semaines travaillées par an",
          "40",
          1,
          52
        ],
        [
          "Réduction de temps envisagée (%)",
          "25",
          0,
          100
        ]
      ],
      "outputs": [
        "Charge annuelle actuelle (heures)",
        "Heures potentiellement libérées par an",
        "Charge annuelle restante (heures)"
      ],
      "method": "Agents × minutes × jours × semaines ÷ 60. Les heures potentiellement libérées dépendent uniquement du taux que vous saisissez ; elles ne constituent pas une économie salariale ni une garantie de performance KLASSCI.",
      "link": "Découvrir la gestion académique",
      "solution": "/solutions/scolarite"
    },
    "en": {
      "title": "Administrative workload estimator",
      "intro": "Measure time spent on a repetitive task and compare a reduction scenario chosen by your team.",
      "fields": [
        [
          "Staff involved",
          "3",
          1,
          10000
        ],
        [
          "Minutes per person per day",
          "45",
          0,
          1440
        ],
        [
          "Working days per week",
          "5",
          1,
          7
        ],
        [
          "Working weeks per year",
          "40",
          1,
          52
        ],
        [
          "Scenario time reduction (%)",
          "25",
          0,
          100
        ]
      ],
      "outputs": [
        "Current annual workload (hours)",
        "Potential hours freed per year",
        "Remaining annual workload (hours)"
      ],
      "method": "Staff × minutes × days × weeks ÷ 60. Potential hours freed depend solely on your entered rate; not a payroll saving or a KLASSCI performance guarantee.",
      "link": "Explore academic operations",
      "solution": "/solutions/scolarite"
    }
  }
} as const;
