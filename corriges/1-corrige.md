# Corrigé de l'exercice 1

**Partie A.** L'appli apprend qui est Awa à l'étape 4, quand elle a vérifié l'ID token : signature, émetteur, audience, expiration et nonce. À l'étape 2, elle n'a reçu qu'un code.

| | Panne 1 | Panne 2 | Panne 3 |
|---|---|---|---|
| Qui affiche l'erreur | Keycloak | L'appli | L'appli |
| Dernière étape réussie | 1/4 | 2/4 | 4/4 |
| Cause | `redirect_uri` non autorisée | Secret du client changé dans Keycloak, pas dans l'appli | Compte désactivé dans l'appli |
| Équipe à prévenir | IAM | IAM et équipe de l'appli | Équipe qui gère le provisioning |

## Panne 1

**Clients > appli-achats > Settings > Valid redirect URIs** contient `/retour`. L'appli envoie `/callback`. Remets l'adresse exacte affichée dans le journal, puis **Save**.

N'utilise pas `*` pour aller plus vite : une adresse de retour trop large peut envoyer le code à un site malveillant.

## Panne 2

**Clients > appli-achats > Credentials** : copie le **Client Secret**, puis :

```bash
./labo secret LE_SECRET_COPIÉ
```

Dans la vraie vie, un secret se change des deux côtés, à une heure prévue, avec un retour arrière prêt.

## Panne 3

Le compte d'Awa dans l'appli a `active: false`. On le réactive par SCIM (`JETON` et `ID` s'obtiennent comme dans l'exercice 2) :

```bash
curl -X PATCH "http://localhost:3000/scim/v2/Users/$ID" \
  -H "Authorization: Bearer $JETON" -H "Content-Type: application/scim+json" \
  -d '{"schemas":["urn:ietf:params:scim:api:messages:2.0:PatchOp"],"Operations":[{"op":"replace","path":"active","value":true}]}'
```

**Avant de réactiver un compte, demande pourquoi il a été coupé.** C'est peut-être un vrai départ.

## À retenir

Repère d'abord **qui affiche l'erreur**, puis **la dernière étape réussie**. À elles deux, ces questions désignent presque toujours la bonne équipe.
