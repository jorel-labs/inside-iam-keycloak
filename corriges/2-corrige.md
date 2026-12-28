# Corrigé de l'exercice 2

**Partie A.** Le SSO est refusé, mais la session ouverte continue et le mot de passe local marche encore. Il reste deux lignes à fermer dans `./labo verifier 2`.

**Partie B.**

```bash
curl -X PATCH "http://localhost:3000/scim/v2/Users/$ID" \
  -H "Authorization: Bearer $JETON" -H "Content-Type: application/scim+json" \
  -d '{"schemas":["urn:ietf:params:scim:api:messages:2.0:PatchOp"],"Operations":[{"op":"replace","path":"active","value":false}]}'
```

Cette appli ferme les sessions quand `active` passe à `false`. **Toutes les applis ne le font pas** : c'est une question à poser avant chaque intégration.

**Partie C.**

- **Le déclencheur :** l'outil IGA ou le fournisseur d'identité, à partir de la date de sortie saisie par les RH.
- **Sans SCIM :** un connecteur, une API propre à l'appli, un fichier d'échange, ou un ticket suivi avec une date limite. Dans tous les cas, un contrôle régulier des comptes restants.
- **Désactiver d'abord :** on garde l'historique et les données, et on peut revenir en arrière. La suppression vient après, selon la durée de conservation prévue.
