# Réservation des démonstrations KLASSCI

## Livraison immédiate : intégration native de Google Calendar
La page de réservation native Google Calendar présente les créneaux réellement
disponibles, bloque le créneau réservé et peut créer automatiquement le lien
Google Meet. Aucun agent IA, OAuth ou formulaire de qualification dans la
landing n'est nécessaire pour ce premier palier. Google demande uniquement
prénom, nom et e-mail pour confirmer la réservation ; ne pas ajouter de questions.

**Configuration par ADC (aucun agenda personnel).**
1. Dans le compte Google professionnel dédié aux démonstrations, ouvrir
   Google Calendar sur ordinateur et créer un planning de rendez-vous
   « Démonstration KLASSCI ». Durée proposée 30 min, fuseau Africa/Abidjan,
   horaires et délai minimal à confirmer par l'équipe commerciale.
2. Activer la vérification des disponibilités, ajouter les calendriers/co-hôtes
   professionnels selon l'abonnement, choisir Google Meet, confirmation et
   rappels selon les options disponibles. Garder les invités privés, ne pas
   partager l'agenda lui-même. Activer la vérification e-mail si disponible.
3. Copier l'URL publique de la page de réservation (pas une salle Meet).
   Dans Vercel, renseigner DEMO_BOOKING_URL pour l'environnement Preview puis
   Production uniquement après recette. Les URL autorisées sont les liens
   publics Google Calendar (calendar.google.com/calendar/appointments/schedules/…
   ou calendar.app.google/…). Aucun secret ni jeton dans le navigateur.
4. Tester en preview avec un créneau fictif et un compte de test autorisé :
   créneaux occupés absents, réservation unique, invitation reçue, lien Meet,
   annulation, retour du créneau. Annuler le test. FR/EN et mobile.
5. Le site redirige directement depuis /fr/demonstration et /en/demonstration.
   Si la configuration est absente/invalide, la page propose l'e-mail sans
   inventer de disponibilité. Pour désactiver, vider la variable et redéployer.
   La redirection est testée en CI sans accéder au compte Google.

Sources officielles :
- https://support.google.com/calendar/answer/10729749?hl=fr
- https://support.google.com/calendar/answer/16287054?hl=fr

## Évolution agent IA (non activée)
L'agent pourra guider le prospect, mais la source de vérité sera un service
de réservation déterministe dans adminKLASSCI. Contrat minimal :
lecture de créneaux agrégés sans titres/détails d'événements (freeBusy),
choix explicite du créneau, nom et e-mail, vérification finale, verrou durable
et idempotence, création de l'événement avec conferenceDataVersion=1,
confirmation uniquement après disponibilité du lien Meet, annulation et
replanification. OAuth serveur limité à l'agenda professionnel, tokens
chiffrés, limites anti-abus et journal. Aucun contenu conversationnel ne peut
outrepasser les règles de réservation. CRM uniquement pour rendez-vous confirmé,
pas sur le clic. Le mécanisme doit remplacer, et non doubler, le planning natif
pour un même agenda si une coordination atomique ne peut être garantie.

L'intégration native reste le parcours de repli tant que l'agent n'a pas passé
les tests de réservation, de doublons, de permissions et d'annulation.
