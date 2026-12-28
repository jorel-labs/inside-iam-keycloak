# Lab 8 : Sessions et jetons

<img src="../images/lab-8.webp" width="180" alt="">

Un compte est suspect. Tu coupes ses sessions et tu mesures ce qui reste ouvert.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-keycloak/lab-8/)

Durée : 25 min. Avant : Lab 4

## 1. Régler les durées

1. **Realm settings**, onglet **Sessions**. SSO Session Idle : `15` **Minutes**. SSO Session Max : `8` **Hours**. **Save**.
2. Onglet **Tokens** : **Revoke Refresh Token** sur **On**, avec **Refresh Token Max Reuse** à `0`. **Save**.

**Tu dois obtenir :** Deux messages de réussite apparaissent.

## 2. Ouvrir une session de test

1. En fenêtre privée, **Banc d’essai**, connecte Awa au client `appli-frais`. Recopie son secret comme au lab 4 : **Clients**, `appli-frais`, **Credentials**.
2. Clique sur **Renouveler le jeton**.

**Tu dois obtenir :** « Nouveau jeton obtenu : la session Keycloak est encore ouverte. »

## 3. Couper les sessions

1. Dans la console : **Users**, `awa`, onglet **Sessions**.
2. Regarde les applis ouvertes, puis **Logout all sessions** et **Confirm**.

**Tu dois obtenir :** La liste des sessions est vide.

## 4. Mesurer l’effet

1. Reviens au banc d’essai et clique encore sur **Renouveler le jeton**.

**Tu dois obtenir :** « Renouvellement refusé : invalid_grant (Session not active). »

<details><summary>Bon à savoir, ou si ça bloque</summary>

L’access token déjà distribué reste valable jusqu’à sa fin, 5 minutes au plus. Une appli qui a sa propre session peut aussi rester ouverte plus longtemps.

</details>

## Vérifie ton travail

```bash
./labo lab 8
```

## La même chose dans Okta

La durée se règle dans la **global session policy**. Sur la fiche d’une personne : **More Actions**, **Clear User Sessions**.

## Explique-le avec tes mots

<details><summary>Compte piraté : dans quel ordre agir ?</summary>

Désactiver le compte ou changer le mot de passe, couper les sessions, contrôler les facteurs MFA ajoutés récemment, puis lire les événements. Couper les sessions en premier laisserait l’attaquant se reconnecter.

</details>

<details><summary>Pourquoi garder un access token court ?</summary>

On ne peut pas toujours le rappeler. Sa durée est le temps maximal pendant lequel un jeton volé sert encore.

</details>

[Tous les labs](README.md) · [Lab suivant](09-relier-un-annuaire-ldap.md)
