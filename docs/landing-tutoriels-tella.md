# Accueil — tutoriels Tella
La page d'accueil présente une situation illustrée, puis une capture du produit.
Les quatre illustrations vectorielles dédiées (`public/img/scenarios/*.svg`) sont originales et indépendantes des ODD ;
remplacer uniquement les champs `photo` dans `VISUALS` par des photographies dédiées si validées. Les ODD gardent leurs visuels et leur section.

## Brief des nouvelles images
Photos éditoriales réalistes, Côte d'Ivoire, format paysage 16:10, sans texte/logo/interface inventée :
- Finance : comptable avec registres papier, reçu et calculatrice, en recherche d'un encaissement.
- Scolarité : agent administratif et étudiant majeur, dossiers papier, files et listes à comparer.
- Gouvernance : direction d'école en réunion avec plusieurs dossiers et sources d'information.
- Enseignement : enseignant préparant un cours à distance, ordinateur portable et casque.

## Publication des vidéos
Une vidéo courte (60–90 s), publiée et validée, avec exemple fictif et données personnelles masquées :
1. Montrer le problème en 5–10 secondes.
2. Enregistrer la manipulation réelle dans KLASSCI, pas un mockup généré.
3. Montrer le résultat et inviter à la démonstration.
4. Ajouter sous-titres et version ou sous-titres EN.

Ajouter le lien HTTPS public Tella à `lib/marketing/story-tutorials.ts` pour le scénario et la langue concernés.
Avant publication, aucune fausse vignette ni chargement d'iframe. Les liens sortants ne
se chargent qu'après clic. Mesure `home_situation_select`, `home_tutorial_click` et CTA démo
dans le catalogue analytique existant; un clic ne prouve pas une lecture ni une conversion.
