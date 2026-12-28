# Pistes pour le cas architecte

Ce sont des arguments à discuter, pas une solution officielle.

**Questions à poser d'abord.** L'heure compte à partir de quoi : la saisie RH ou la fin réelle du contrat ? Tous les accès, ou les plus sensibles ? Que se passe-t-il la nuit et le week-end ? Qui décide d'un départ d'urgence ?

**L'objectif d'une heure.** Couper l'identité centrale en quelques minutes est réaliste. Pour 50 applis sans SSO, une heure partout coûterait très cher. On peut proposer deux engagements : une heure pour le SSO et les applis sensibles, un délai plus long et suivi pour le reste.

**Prestataires.** Les mettre dans le logiciel RH simplifie la source, mais pose des questions juridiques et de responsabilité. Un référentiel séparé marche si chaque personne a un responsable interne et une date de fin obligatoire.

**Applis sans SCIM.** Classer par risque. Connecteurs pour les plus sensibles, tickets suivis pour les autres. Passer une appli derrière le SSO réduit déjà le risque, à condition de fermer les accès locaux.

**Contrôle.** Comparer chaque jour les comptes actifs et les personnes présentes. C'est ce contrôle qui aurait trouvé les 210 comptes.

**Première étape possible.** Nettoyer ces 210 comptes, puis fiabiliser les dates de fin. Automatiser une source fausse ne fait que propager l'erreur plus vite.
