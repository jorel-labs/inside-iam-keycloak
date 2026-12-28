# Lab 1 : Créer un compte et un attribut

<img src="../images/lab-1.webp" width="180" alt="">

Lina arrive lundi. Tu crées son compte, tu ajoutes son matricule et elle choisit son mot de passe.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-keycloak/lab-1/)

Durée : 25 min

## 1. Déclarer l’attribut matricule

1. **Realm settings**, onglet **User profile** (sur un petit écran, il se cache derrière la flèche à droite des onglets), puis **Create attribute**.
2. Dans **Attribute [Name]**, écris `matricule`.
3. Partie **Permission** : dans **Who can edit?**, laisse seulement **Admin**. Dans **Who can view?**, coche **User** et **Admin**.
4. Clique sur **Create**.

**Tu dois obtenir :** Le message **User Profile configuration has been saved** apparaît.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Dans les formulaires, le champ peut s’appeler `profile.attributes.matricule` : c’est sa clé de traduction, le champ fonctionne quand même.

</details>

## 2. Créer le compte de Lina

1. **Users**, puis **Add user**.
2. Username : `lina`. Email : `lina@entreprise.example`. First name : `Lina`. Last name : `Exemple`.
3. Matricule : `E-1042`. Clique sur **Create**.

**Tu dois obtenir :** La fiche de Lina s’ouvre avec le message **The user has been created**.

## 3. Donner un mot de passe temporaire

1. Sur la fiche, onglet **Credentials**, puis **Set password**.
2. Écris `Bienvenue-Lina-1` deux fois et laisse **Temporary** sur **On**.
3. **Save**, puis **Save password**.

**Tu dois obtenir :** Une ligne **Password** apparaît dans l’onglet.

## 4. Te connecter comme Lina

1. Ouvre une fenêtre privée à l’adresse de Keycloak terminée par `/realms/entreprise/account/`.
2. Connecte-toi avec `lina` et le mot de passe temporaire.
3. Choisis un nouveau mot de passe, puis note-le : tu en auras besoin au lab 7.

**Tu dois obtenir :** Lina voit son espace personnel et son matricule, qu’elle ne peut pas modifier.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Sans fenêtre privée, ton navigateur garde la session de quelqu’un d’autre.

</details>

## 5. Essayer l’appli Achats

1. Dans la même fenêtre privée, ouvre l’appli et clique sur **Se connecter avec Keycloak (SSO)**.

**Tu dois obtenir :** « Aucun compte dans l’appli ». Keycloak a reconnu Lina, mais l’appli ne la connaît pas.

<details><summary>Bon à savoir, ou si ça bloque</summary>

C’est normal. L’authentification et la création des comptes dans les applis sont deux sujets distincts. L’exercice 4 montre comment un fichier RH crée les deux.

</details>

## Vérifie ton travail

```bash
./labo lab 1
```

## La même chose dans Okta

**Directory**, **Profile Editor** pour l’attribut, puis **Directory**, **People**, **Add person** pour le compte.

## Explique-le avec tes mots

<details><summary>Pourquoi interdire à Lina de modifier son matricule ?</summary>

Des règles d’accès peuvent s’appuyer sur cet attribut. Si Lina pouvait le changer, elle pourrait se donner des droits.

</details>

<details><summary>Un compte sans mot de passe temporaire, quel risque ?</summary>

L’administrateur connaîtrait le mot de passe définitif. On ne pourrait plus savoir qui s’est vraiment connecté.

</details>

[Tous les labs](README.md) · [Lab suivant](02-groupes-et-roles.md)
