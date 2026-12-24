# Accueil KLASSCI — parcours narratif axé sur les problèmes (24 décembre 2026)

## Décisions produit
- Ne pas ouvrir sur un catalogue de modules ou de produits. Le visiteur doit
  pouvoir reconnaître une situation concrète puis comprendre la réponse.
- Hero : situation interactive (finances, scolarité, gouvernance, enseignement),
  lien vers la scène correspondante et accès direct à la démonstration.
- Quatre chapitres pleine largeur : douleur, réponse, action métier, capture
  produit existante (ou concept explicitement signalé pour le futur LMS).
  Pas de ROI, statistiques, témoignages ou gains inventés.
- Après les scènes, choix de l'édition : Université = LMD ; Grande École =
  BTS ; Collège/Lycée ; nouveau LMS pour les cours en ligne et les autres
  formations. Ce découpage désigne les offres commerciales KLASSCI, pas une
  affirmation réglementaire sur toutes les écoles.
- Le LMS garde les établissements et leurs cours en ligne comme cœur du
  produit. Élargissement envisagé vers les formateurs et les centres :
  apprentissage par cohortes, ateliers et parcours à son rythme, inspiré
  notamment par les mécanismes de Maven
  (https://maven.com/resources/announcement-maven-course-builder).
  Il ne s'agit pas d'une intégration Maven, ni d'un lancement de catalogue,
  d'inscriptions, de paiements ou d'une feuille de route datée.
- Les outils diagnostic/simulateurs restent facultatifs et distincts de la
  démonstration ; pas de questionnaire ni de modification du mécanisme Meet.
- Navigation, FAQ et titres marketing cohérents FR/EN. Aucun changement
  de programme académique, portail étudiant, données clients ou backend.

## Recette
- 320/390/768/1440 px, FR/EN et navigation clavier : aucun débordement.
- Sélection explicite de chacune des quatre situations, lien vers le bon
  chapitre, alternance des sections, démo et inscriptions sans questionnaire.
- Dans la scène Learn, aperçu conceptuel des cours scolaires ; aucune action ne crée un vrai cours ou un compte.
- Le Bento des segments se trouve après les quatre scènes, avec agrandissement
  au survol et focus ; BTS/LMD distincts.
- CI : TypeScript, build, SEO, graphes, budget, accessibilité et parcours Chromium.


## Révision du 24 décembre, second retour MD
- Sur la landing principale, nom provisoire **KLASSCI Learn** et uniquement
  les cours en ligne pour les écoles. Le projet plus large de formations
  indépendantes est réservé à la page produit /lms ; le nom définitif et le
  logo suivront une validation distincte.
- Composant réutilisable dérivé du pattern **Fluid Expanding Grid** de
  useLayouts (https://uselayouts.com/docs/components/fluid-expanding-grid),
  utilisant les animations de layout de Motion
  (https://motion.dev/docs/react-layout-animations). Adaptation à quatre
  cases stables, sans réordonnancement, boutons/liens natifs et navigation
  clavier. La projection par transform de Motion remplace la transition CSS
  des pistes de grille ; ressort calibré pour éviter le rebond excessif.
  domMax chargé uniquement dans ce composant, réduit le mouvement si demandé.
- Les tailles des grilles restent fixes sur grand écran pour que le texte et
  les CTA ne bougent pas. Sur tactile, toutes les fonctions restent accessibles
  par clic, sans magnification dépendante du survol.
- Correction du contraste du dernier titre relevé dans l'audit axe-core.
- Recette desktop en animation normale, passages rapides entre cartes,
  stabilité de la boîte, aucune erreur JS ; mobile et mode réduit conservés.


## Troisième révision, 24 décembre 22:48
MD a signalé que la précédente animation était techniquement fluide mais
visuellement trop proche de l'ancienne proposition. Le hero devient une
composition asymétrique de quatre situations illustrées : chaque tuile
est un véritable aperçu de l'interface (Learn : concept), l'état mis en
avant occupe une surface fortement accrue, le titre/CTA et dimensions de
grille restent stables. Le clic choisit la situation, le survol/focus
agrandit la carte, pas de questionnaire. Sur mobile, grille tactile lisible.

Le mouvement narratif s'appuie sur les composants documentés de Motion :
- https://motion.dev/examples/react-parallax (useScroll + useTransform)
- https://motion.dev/docs/react-scroll-animations (révélations et scroll)
- https://ui.aceternity.com/components/hero-parallax (direction de profondeur)
- https://uselayouts.com/docs/components/fluid-expanding-grid (layout)

Parallaxe de la couche décorative du hero et des captures au défilement,
révélation des chapitres, progression de lecture. Pas de scroll hijacking,
aucun changement de position de l'information essentielle, désactivation
des effets parallaxe et révélation via prefers-reduced-motion. Pas de
nouvelle bibliothèque GSAP : Motion est déjà installé et suffit à ces
effets. Recette normal/reduced motion avec mesure réelle de translation
au scroll et agrandissement significatif.
