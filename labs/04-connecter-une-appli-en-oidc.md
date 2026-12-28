# Lab 4 : Connecter une appli en OIDC

<img src="../images/lab-4.webp" width="180" alt="">

L’équipe Finance a une appli de notes de frais. Tu la relies à Keycloak et tu lis le jeton qu’elle reçoit.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-keycloak/lab-4/)

Durée : 35 min

## 1. Déclarer l’appli

1. **Clients**, **Create client**. Client type : **OpenID Connect**. Client ID : `appli-frais`. **Next**.
2. **Client authentication** : **On**.
3. Authentication flow : laisse seulement **Standard flow**.
4. **Require PKCE** : **On**, avec **PKCE Method** à **S256**. **Next**.

**Tu dois obtenir :** Tu arrives à l’étape **Login settings**.

## 2. Donner l’adresse de retour exacte

1. Dans l’appli, ouvre **Banc d’essai** et copie l’adresse de retour affichée.
2. Colle-la dans **Valid redirect URIs**, puis **Save**.

**Tu dois obtenir :** Le message **Client created successfully** apparaît.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Pas d’étoile à la fin. Une adresse trop large peut laisser partir un code de connexion vers une page qui n’est pas l’appli.

</details>

## 3. Ajouter les groupes au jeton

1. Dans le client, onglet **Client scopes**, ouvre `appli-frais-dedicated`.
2. **Configure a new mapper**, puis **Group Membership**.
3. Name : `groupes`. Token Claim Name : `groupes`. **Full group path** : **Off**. **Save**.

**Tu dois obtenir :** Le message **Mapping successfully created** apparaît.

## 4. Tester

1. Onglet **Credentials** du client : copie le **Client Secret**.
2. Dans le **Banc d’essai**, en fenêtre privée : Client ID `appli-frais`, colle le secret, **Lancer la connexion**.
3. Connecte-toi avec `awa` et `awa-labo`.

**Tu dois obtenir :** L’ID token contient `"groupes": ["compta"]`. L’access token dure 300 secondes.

<details><summary>Bon à savoir, ou si ça bloque</summary>

**Invalid parameter: redirect_uri** : compare l’adresse caractère par caractère. **unauthorized_client** ou **invalid_client** : recopie le secret.

</details>

## Vérifie ton travail

```bash
./labo lab 4
```

## La même chose dans Okta

**Applications**, **Create App Integration**, OIDC, **Web Application**. Les groupes se règlent dans les claims de l’appli.

## Explique-le avec tes mots

<details><summary>À quoi sert PKCE si l’appli a déjà un secret ?</summary>

PKCE lie le code de connexion au navigateur qui l’a demandé. Un code volé en route ne sert plus à rien.

</details>

<details><summary>Différence entre ID token et access token ?</summary>

L’ID token dit à l’appli qui s’est connecté. L’access token s’adresse à une API et dit ce qu’on peut y faire.

</details>

[Tous les labs](README.md) · [Lab suivant](05-connecter-une-appli-en-saml.md)
