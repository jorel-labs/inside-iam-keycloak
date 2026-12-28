# Lab 7 : Mots de passe et oubli

<img src="../images/lab-7.webp" width="180" alt="">

Trop d’appels au support pour des mots de passe oubliés. Tu ouvres la réinitialisation par e-mail, avec des garde-fous.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-keycloak/lab-7/)

Durée : 35 min. Avant : Lab 1 (le compte de Lina)

## 1. Poser la politique

1. **Authentication**, onglet **Policies**, **Password policy**, **Add policy**.
2. Ajoute **Minimum Length** et mets `12`.
3. Ajoute **Not Recently Used** et mets `5`.
4. Ajoute **Not Username**. **Save**.

**Tu dois obtenir :** Le message **Password policies successfully updated** apparaît.

<details><summary>Bon à savoir, ou si ça bloque</summary>

La politique s’applique au prochain changement. Les anciens mots de passe continuent de fonctionner.

</details>

## 2. Brancher la boîte aux lettres du labo

1. **Realm settings**, onglet **Email**.
2. From : `iam@entreprise.example`. Host : `appli`. Port : `2525`. **Save**.

**Tu dois obtenir :** Le message **Realm successfully updated** apparaît.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Aucun vrai e-mail ne part. Tout arrive dans **Courrier**, dans l’appli.

</details>

## 3. Ouvrir l’oubli de mot de passe

1. **Realm settings**, onglet **Login**, passe **Forgot password** sur **On**.

**Tu dois obtenir :** Le changement est enregistré tout de suite.

## 4. Bloquer les essais en série

1. **Realm settings**, **Security defenses**, **Brute force detection**.
2. Brute Force Mode : **Lockout temporarily**. Max login failures : `5`. **Save**.

**Tu dois obtenir :** Après 5 échecs, un compte est bloqué pour un temps limité.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Un blocage définitif permettrait à n’importe qui de bloquer les comptes des autres.

</details>

## 5. Jouer le scénario

1. En fenêtre privée, ouvre l’appli Achats, **Se connecter avec Keycloak (SSO)**, puis **Mot de passe oublié ?**.
2. Identifiant : `lina`. Ouvre **Courrier** dans l’appli et clique sur le lien reçu.
3. Essaie d’abord `court`, puis un mot de passe de plus de 12 caractères.

**Tu dois obtenir :** Le premier est refusé : « longueur minimale de 12 ». Le second passe.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Le lien n’est valable que quelques minutes. S’il a expiré, recommence la demande.

</details>

## Vérifie ton travail

```bash
./labo lab 7
```

## La même chose dans Okta

La règle de la **password policy**, dans **Security**, **Authenticators**, **Password**.

## Explique-le avec tes mots

<details><summary>La page dit la même chose si le compte n’existe pas. Pourquoi ?</summary>

Sinon, quelqu’un pourrait tester des noms et dresser la liste des comptes de l’entreprise.

</details>

<details><summary>Quelle est la limite de la réinitialisation par e-mail ?</summary>

Qui contrôle la boîte e-mail contrôle le compte. Pour les accès sensibles, exige un second facteur.

</details>

[Tous les labs](README.md) · [Lab suivant](08-sessions-et-jetons.md)
