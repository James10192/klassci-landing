# Marketing 2027 — complément à la pile #65–72

- Hero Bento : quatre entrées (université, grande école, collège/lycée, LMS), captures existantes pour les trois premières ; illustration conceptuelle signalée pour LMS. Agrandissement au survol/focus dans un conteneur stable; accès direct au toucher, respect de la réduction des animations.
- Le LMS présente l'expérience d'apprentissage à quatre profils. La leçon et le quiz locaux ne créent pas de compte. L'inscription simple sans compte préalable, les offres indépendantes et autres évolutions restent des hypothèses à valider côté produit. Le nom de marque reste KLASSCI LMS en attendant validation.
- Les CTA de démonstration envoient vers /{locale}/demonstration qui redirige vers le lien public de réservation Google Calendar lorsque DEMO_BOOKING_URL est configuré. Le lien public doit être vérifié et Google Meet configuré par ADC avant publication. Ne pas utiliser un lien de réunion privée. Sans lien valide, fallback email explicite, aucun formulaire de qualification ni réservation fictive.
- Diagnostics et simulateurs facultatifs ; aucune réponse, score ou hypothèse transmise à la réservation.
- La logique CRM de #72 reste disponible derrière son drapeau désactivé pour une intégration future, mais n'est plus appelée par la vitrine. Ne pas l'activer ni compter un clic comme rendez-vous réservé. Prévoir une remontée des rendez-vous réellement confirmés vers adminKLASSCI après validation du fournisseur et du contrat.
- Conserver la demande de devis et les parcours d'inscription étudiant distincts. Pas de migration ni changement de prix. Livraison consolidée sur master après validation CI ; configuration et recette du calendrier professionnel restent distinctes.

- Intégration native de réservation documentée dans [DEMO_BOOKING.md](./DEMO_BOOKING.md), avec une recette de redirection activée et désactivée. Agent IA à connecter après validation du calendrier professionnel.
