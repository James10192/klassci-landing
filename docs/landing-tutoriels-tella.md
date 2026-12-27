# Accueil — tutoriels Tella
La page d'accueil présente une situation illustrée, puis une capture du produit.
Les illustrations vectorielles provisoires ne sont plus affichées à la demande de MD. La hero éditoriale utilise un aperçu réel du produit tant que Create Image ne peut pas générer le portrait. Remplir `lib/marketing/editorial-assets.ts` uniquement après génération et contrôle des nouvelles photographies. Les ODD restent dans leur section (cartes typographiques sans anciennes photos sur l’accueil) et recevront 9 nouvelles images, également sur les pages université et collège.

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


## Direction photo éditoriale (Create Image, aucun ancien visuel)
Portrait hero : responsable d'établissement ivoirienne adulte, personnalité crédible et chaleureuse, tenue contemporaine, tablette neutre, détourée (PNG transparent), cadrage buste avec mains, lumière studio douce, sans marque, texte ni interface fictive.
Scènes : photos documentaires réalistes AVANT la transformation. Quatre situations différentes (voir brief ci-dessus), paysage 16:10, pas de logo ni affichage KLASSCI.
ODD : 9 photos différentes après transformation pour 04 qualité/accès éducation, 05 égalité femmes-hommes, 08 équipes déchargées, 09 formation numérique, 10 accessibilité/inclusion, 12 dématérialisation, 13 sobriété/déplacements évités, 16 gouvernance responsable, 17 coordination de partenaires. Sans affichage de texte, faux label officiel ni statistiques, personnages/lieux distincts et cohérents, pas de réutilisation d’image.
Inspiration : référence utilisateur (capture 24/12), typographie et cartes asymétriques de la galerie https://land-book.com/design/website/education et animation de révélation https://motion.dev/examples/react-scroll-image-reveal. Ne pas copier une composition ou marque exacte.

## Direction visuelle 24/12 23:33
Référence Cognix fournie par MD : grand bandeau à découpe, visuel humain à droite et cartes de détail asymétriques en-dessous. Conserver exclusivement les couleurs de marque KLASSCI (bleu #0453cb et orange #f58220, dérivés bleu foncé/pâle et neutres). Ne pas reprendre la palette de la référence ; aucune statistique inventée. Chaque problème comporte un bandeau (contexte/photo), une carte preuve produit, trois gestes concrets expliqués et une carte bénéfice/action, tutoriel Tella si publié.

### Lot preuves réelles KLASSCIv2 — 25 décembre
Quatre situations prioritaires : reçu/recouvrement, décision de jury et réclamation, audit et permissions, charge pédagogique par classe/matière. Galerie d'écrans de l'instance presentation, recadrés et anonymisés avant publication ; les chiffres sont ceux d'un environnement de démonstration, jamais des résultats clients. Le parcours complet de réclamation reste à filmer plus tard : les deux écrans reçus montrent un état vide. KLASSCI Learn reste séparé, présenté uniquement comme espace de cours en ligne en développement. Les captures Collège seront ajoutées après réception, sans confusion avec les fonctionnalités LMD/BTS. Les photos contextuelles générées et les ODD restent à renouveler.

### Direction artistique — scénarios du 25/12, 01:12 UTC
Références de composition (pas de reprise de palette, de code ou d'images) : [Ramp Reporting](https://ramp.com/reporting) pour la console des finances ; [Linear](https://linear.app/) pour le dossier de travail et l'investigation ; [Attio](https://attio.com/) pour une narration centrée sur l'activité et des preuves en contexte. Quatre compositions : console finance sur blanc, dossier jury panoramique, investigation audit sur bleu nuit et planification pédagogique bleu clair. Les captures sont des extraits réels, cadrés dans la page ; le clic ouvre une boîte de dialogue native avec zoom et fermeture Esc, sans nouvel onglet. Le contenu complet de la capture anonymisée reste visible dans le dialogue. Les photos contextuelles ImageGen seront ajoutées dans les emplacements prévus une fois disponibles.

### Inspiration éditoriale GEERD — 25/12 à 01:56
MD demande une expérience de type produit vivant, pas une collection de screenshots. Référence directe [GEERD](https://geerd.io/) : alternance rythme, récit concret, dossier interactif et coût configurable. Proposition KLASSCI originale (aucun code, texte, actif ou palette de GEERD repris) : fond orbital cobalt/orange, dossier fictif animé par quatre services, captures authentiques uniquement au clic via la visionneuse native éprouvée, quatre micro-illustrations liées aux preuves réelles, scénario avant/avec KLASSCI et coût administratif calculé sur quatre semaines en FCFA. Les données fictives des illustrations sont explicitement identifiées, les résultats clients ne sont pas inventés. Le bandeau existant d'établissements/portails vérifiables est conservé ; les témoignages et métriques non corroborés ne sont pas ajoutés. Les photos Create Image sont toujours attendues et ont leur place dans les situations et à côté des questions, sans remplacer le dossier interactif.

## Retour visuel MD — 25 décembre, 02:18
- [Référence GEERD](https://geerd.io/), capture observée : hub central avec les documents qui convergent, résultats à droite, sans commutateur.
- [React Bits — Folder](https://reactbits.dev/components/folder), observé fermé et ouvert au survol : forme compacte avec papier et rabat. Reprise **du geste**, géométrie CSS indépendante ; pas de redistribution du code React Bits.
- [Magic UI Animated Beam](https://magicui.design/docs/components/animated-beam), démo observée puis composant du registre MIT intégré (licence dans docs/licenses/magic-ui-MIT.md, adaptation framer-motion m). Les lignes convergent vers le **véritable logo KLASSCI** ; le sens est organisationnel, pas une promesse d'intégration automatique.
- Hero reprend le panneau bleu KLASSCI avec découpe diagonale validé par MD, conserve le dossier vivant et les preuves authentiques dans le dialogue.
- Retirer le simulateur de recherches/ressaisies de l'accueil ; l'outil autonome existe toujours dans Ressources.
- Le bouton WhatsApp est prêt et affiché seulement si `KLASSCI_WHATSAPP_BUSINESS` désigne une ligne commerciale publique confirmée. Aucune donnée personnelle ou numéro de test exposé.

## Retour visuel MD — 25 décembre, 02:37
- [GSAP Scroll](https://gsap.com/scroll/) : démonstrations de scrub/parallaxe observées ; limiter l'effet aux couches visuelles et aux titres, sans hijack du scroll ou épinglage de la navbar. [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) et [matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia%28%29/) : contrôleur unique, nettoyage des animations à chaque changement de route. Respect de prefers-reduced-motion.
- [TalentLMS](https://www.talentlms.com/) : mise en scène d'une interface en largeur, panneau pédagogique et détails utiles ; [LearnWorlds](https://www.learnworlds.com/online-course-platform/) : focus visuel par usage. Pas de reprise de leurs écrans, photographies, chiffres, logo ou palette.
- KLASSCI Learn : section autonome avec maquette de cours en ligne en trois vues (séance, supports, activité). Les contrôles ne créent aucun cours ou compte réel. Le volet produit détaillé conserve son parcours LMS existant.
- Les dossiers s'ouvrent au clic, gardent la sélection et se referment lorsque l'autre est choisi ; une animation GSAP distincte accompagne le geste, sans déplacer la grille.
- Navigation commune : page active en FR/EN, menu mobile Escape/focus/scroll, fermeture au changement de largeur ou de route. Les déclencheurs de scroll n'affectent ni menus, ni formulaires, ni modales.

## Retour MD — 25 décembre, 02:52
Référence obligatoire utilisée : [GSAP AI Skills officiels](https://github.com/greensock/gsap-skills) (MIT), fichiers gsap-react / gsap-timeline / gsap-scrolltrigger / gsap-plugins / gsap-performance. `@gsap/react` 2.1.2, `useGSAP` avec scope, revertOnUpdate et contextSafe. Le clic ouvre un vrai dialogue avec le dossier, les réponses et une capture de démonstration anonymisée ; la timeline anime la feuille et les éléments successifs. ScrollTrigger pilote une scène épinglée desktop (sources → faisceaux → convergence au logo → apparition progressive des résultats), avec scrubbing et animation native mobile, sans toucher à la navbar. SplitText révèle les mots des titres marqués ; le hero visual a une parallaxe ample. Pas d'animations forcées en mode réduit.
La réservation Google Calendar reste configurée uniquement quand un vrai planning professionnel est autorisé. En son absence, la page de démo propose directement WhatsApp Business ADC confirmé et email, sans horaires fictifs ni formulaire.

### Motion éditoriale par chapitre
Les quatre dossiers entrent sans déplacer leurs boutons ; les quatre preuves (console, jury, audit, suivi pédagogique) ont une trajectoire propre. Les étapes font progresser un trait orange, les univers opposent icône et texte, les neuf cartes ODD s’animent individuellement et les outils/CTA ont leurs propres accents. GSAP ScrollTrigger scrub limité aux couches internes, sans conflit avec les hover Motion/rubans ni les dialogues. Pas de pin ajouté aux chapitres : scroll natif y compris mobile. La recette `verifier-scroll-editorial.mjs` mesure les transformations à plusieurs positions sur desktop et mobile puis vérifie les interactions, le nettoyage en mode réduit et les débordements.

### Témoignage ESBTP
Photographie réelle du campus ESBTP Yamoussoukro fournie par MD le 25 décembre (IMG_2215.JPG), choisie pour son fronton ESBTP bien lisible. Le visuel externe antérieur est remplacé. Vidéo préexistante `public/videos/testimonial.mp4` (80 s), titre et identité attestés par les sous-titres vers 00:06–00:10 ; extrait cité à 01:06–01:10 (« KLASSCI nous facilite la tâche, notamment dans l’édition de nos bulletins »). Poster issu de la vidéo. Aucun chiffre de gain créé. Vidéo chargée uniquement après ouverture volontaire du dialogue.

### Approche et navigation (25 décembre)
Audit GEERD : /approche, /deploiement, /ai, pages institutions, solutions, plateformes, clients, confiance et ressources. Retenir le passage problème → usage → preuve → accompagnement, sans recopier textes/graphismes ou chiffres. KLASSCI : CTA diagnostic gratuit, sans questionnaire préalable ; /diagnostic demeure une auto-évaluation facultative, /demonstration le rendez-vous. Calendrier Google uniquement si URL de réservation professionnelle configurée ; sinon lien WhatsApp. Barre MarketingNav commune aux pages commerciales et institutionnelles, transitions Next Link et ancres locales, footer animé dans la palette KLASSCI. Portails et documentation gardent leurs contrôles métier. Nanan : exemples illustratifs et preuves existantes de l’assistante, droits, confirmation, limites. Polices IBM Plex locales sous OFL pour un build sans dépendance à Google Fonts.

### Photographies éditoriales (lot du 27 décembre 2026)
Quatorze photographies originales générées avec Create Image, contrôlées visuellement et optimisées en WebP : portrait détouré, quatre situations avant numérisation (reçu/comptabilité, jury/dossier, gouvernance des notes, charge pédagogique), neuf images correspondant aux ODD 04, 05, 08, 09, 10, 12, 13, 16 et 17. Les personnes et établissements représentés sont fictifs. Ce sont des mises en situation, et non des témoignages, des photos d'établissements clients ou des preuves de résultats. Les véritables captures KLASSCI restent exclusivement dans leurs visionneuses dédiées.
