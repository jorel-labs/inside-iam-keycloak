# Lab 5 : Connecter une appli en SAML

<img src="../images/lab-5.webp" width="180" alt="">

Une ancienne appli ne parle que SAML. Tu la relies et tu choisis les attributs envoyés.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-keycloak/lab-5/)

Durée : 35 min

## 1. Déclarer l’appli

1. Dans le **Banc d’essai**, copie l’**Entity ID**. Ici, l’adresse ACS est identique.
2. **Clients**, **Create client**, Client type : **SAML**. Client ID : colle l’Entity ID. **Next**.
3. **Valid redirect URIs** : colle l’ACS URL. **Save**.

**Tu dois obtenir :** La fiche du client s’ouvre, avec la mention **SAML**.

## 2. Régler les signatures

1. Onglet **Keys** : passe **Client signature required** sur **Off**, puis **Yes**.
2. Onglet **Settings**, partie **Signature and Encryption** : passe **Sign assertions** sur **On**, puis **Save**.

**Tu dois obtenir :** Le message **Client successfully updated** apparaît.

<details><summary>Bon à savoir, ou si ça bloque</summary>

L’appli du labo ne signe pas ses demandes. En entreprise, demande à l’éditeur s’il peut les signer.

</details>

## 3. Choisir les attributs

1. Onglet **Client scopes**, ouvre la ligne qui finit par `-dedicated`.
2. **Configure a new mapper**, **User Property**. Name : `email`. Dans la case **Type a key** de **Property** : `email`. SAML Attribute Name : `email`. **Save**.
3. Keycloak te ramène à la liste des mappers. **Add mapper**, **By configuration**, **User Property**. Name : `prenom`. Property : `firstName`. SAML Attribute Name : `prenom`. **Save**.
4. Encore **Add mapper**, **By configuration**, **Group list**. Name : `groupes`. Group attribute name : `groupes`. **Full group path** : **Off**. **Save**.

**Tu dois obtenir :** Trois mappers sont listés.

## 4. Tester

1. En fenêtre privée, **Banc d’essai**, **Partir de l’appli (SP-initiated)**.
2. Connecte-toi avec `awa` et `awa-labo`.
3. Ouvre **Voir le XML** et retrouve `Audience`, `NameID` et `Signature`.

**Tu dois obtenir :** Tous les contrôles sont à **OK**, et tu vois `email`, `prenom` et `groupes`.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Le banc d’essai affiche la réponse mais ne vérifie pas la signature. Une vraie appli doit la vérifier avec le certificat de Keycloak.

</details>

## Vérifie ton travail

```bash
./labo lab 5
```

## La même chose dans Okta

**Create App Integration**, **SAML 2.0**. L’ACS s’appelle **Single sign-on URL** et l’Entity ID **Audience URI (SP Entity ID)**.

## Explique-le avec tes mots

<details><summary>À quoi sert l’audience ?</summary>

Elle dit pour quelle appli la réponse est faite. Sans ce contrôle, une réponse destinée à une appli pourrait servir à entrer dans une autre.

</details>

<details><summary>Le certificat de Keycloak va expirer. Que prévoir ?</summary>

Donner le nouveau certificat à chaque appli SAML avant la bascule, sinon toutes les connexions échouent en même temps.

</details>

[Tous les labs](README.md) · [Lab suivant](06-mfa-pour-les-acces-sensibles.md)
