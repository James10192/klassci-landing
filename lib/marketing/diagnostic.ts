// Indicative KLASSCI self-assessment, not a validated benchmark or certification.
export const dimensions = [
  {
    "id": "administration",
    "fr": "Administration",
    "en": "Administration",
    "advice": {
      "fr": "Créer un registre unique des dossiers et documenter le processus d'inscription.",
      "en": "Create a single record register and document the admissions process."
    },
    "questions": [
      {
        "id": "administration-1",
        "fr": "Les dossiers étudiants sont-ils centralisés ?",
        "en": "Are student records centralised?"
      },
      {
        "id": "administration-2",
        "fr": "Les inscriptions suivent-elles un processus documenté ?",
        "en": "Do admissions follow a documented process?"
      }
    ]
  },
  {
    "id": "finance",
    "fr": "Finances",
    "en": "Finance",
    "advice": {
      "fr": "Rapprocher les paiements et les soldes régulièrement, avec un responsable identifié.",
      "en": "Reconcile payments and balances regularly with a designated owner."
    },
    "questions": [
      {
        "id": "finance-1",
        "fr": "Les paiements et soldes sont-ils suivis dans un registre commun ?",
        "en": "Are payments and balances tracked in a shared register?"
      },
      {
        "id": "finance-2",
        "fr": "Les recettes sont-elles rapprochées régulièrement avec les justificatifs ?",
        "en": "Are collections regularly reconciled against supporting records?"
      }
    ]
  },
  {
    "id": "academic",
    "fr": "Scolarité",
    "en": "Academic operations",
    "advice": {
      "fr": "Définir une procédure de contrôle des notes et des bulletins avant publication.",
      "en": "Define a process for checking grades and reports before publication."
    },
    "questions": [
      {
        "id": "academic-1",
        "fr": "Les notes sont-elles saisies dans un système commun ?",
        "en": "Are grades recorded in a shared system?"
      },
      {
        "id": "academic-2",
        "fr": "Les résultats sont-ils vérifiés avant publication ?",
        "en": "Are results checked before publication?"
      }
    ]
  },
  {
    "id": "governance",
    "fr": "Gouvernance et sécurité",
    "en": "Governance and security",
    "advice": {
      "fr": "Attribuer des comptes individuels, revoir les droits et tester la restauration des sauvegardes.",
      "en": "Assign individual accounts, review access and test backup restoration."
    },
    "questions": [
      {
        "id": "governance-1",
        "fr": "Chaque agent dispose-t-il de son propre compte et de droits adaptés ?",
        "en": "Does every staff member have an individual account and appropriate permissions?"
      },
      {
        "id": "governance-2",
        "fr": "Les sauvegardes sont-elles régulières et leur restauration testée ?",
        "en": "Are backups regular and restoration tested?"
      }
    ]
  },
  {
    "id": "communication",
    "fr": "Communication",
    "en": "Communication",
    "advice": {
      "fr": "Définir un canal officiel et un suivi des messages envoyés aux familles ou étudiants.",
      "en": "Define an official channel and track messages sent to families or students."
    },
    "questions": [
      {
        "id": "communication-1",
        "fr": "Existe-t-il un canal officiel pour informer étudiants et familles ?",
        "en": "Is there an official channel for informing students and families?"
      },
      {
        "id": "communication-2",
        "fr": "Les équipes peuvent-elles retrouver les communications importantes ?",
        "en": "Can teams retrieve important communications?"
      }
    ]
  },
  {
    "id": "learning",
    "fr": "Pédagogie et accès numérique",
    "en": "Learning and digital access",
    "advice": {
      "fr": "Identifier les contraintes de connexion et former progressivement les équipes aux usages numériques.",
      "en": "Identify connectivity constraints and progressively train teams in digital practices."
    },
    "questions": [
      {
        "id": "learning-1",
        "fr": "Les équipes disposent-elles d'un accès numérique adapté à leurs tâches ?",
        "en": "Do teams have digital access suitable for their work?"
      },
      {
        "id": "learning-2",
        "fr": "Les enseignants sont-ils accompagnés dans les usages pédagogiques numériques ?",
        "en": "Are teachers supported in digital teaching practices?"
      }
    ]
  }
] as const;
export const questions = dimensions.flatMap(d=>d.questions.map(q=>({...q,dimension:d.id})));
export type Answer = 0|1|2|3;
export type Answers = Record<string,Answer>;
export const version = "1.0";
export function evaluateDiagnostic(answers:Answers){
 if(questions.some(q=>![0,1,2,3].includes(answers[q.id]))) return null;
 const scores=dimensions.map(d=>({id:d.id,score:Math.round(d.questions.reduce((sum,q)=>sum+answers[q.id],0)/(d.questions.length*3)*100)}));
 const score=Math.round(questions.reduce((sum,q)=>sum+answers[q.id],0)/(questions.length*3)*100);
 const priorities=[...scores].sort((a,b)=>a.score-b.score).filter(d=>d.score<100).slice(0,3);
 return {score,scores,priorities};
}
