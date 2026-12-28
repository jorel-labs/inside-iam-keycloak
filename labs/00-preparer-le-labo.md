# Lab 0 : Préparer le labo

Démarrer Keycloak et l’appli, puis trouver ses repères dans la console.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-keycloak/lab-0/)

Durée : 10 min

## 1. Démarrer le labo

1. Sur GitHub, ouvre le dépôt, puis **Code**, **Codespaces**, **Create codespace on main**.
2. Si l’éditeur demande **Faites-vous confiance aux auteurs des fichiers de ce dossier ?**, approuve le dossier.
3. Attends le message **Labo prêt** dans le terminal. Le premier démarrage prend plusieurs minutes.
4. Sur ton ordinateur avec Docker, lance plutôt :
   ```
   ./labo demarrer
   ```

**Tu dois obtenir :** Le terminal affiche l’adresse de l’appli et celle de Keycloak.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Dans Codespaces, les adresses se trouvent aussi dans l’onglet **Ports** : 8080 pour Keycloak, 3000 pour l’appli.

</details>

## 2. Entrer dans la console

1. Ouvre l’adresse de Keycloak terminée par `/admin/`.
2. Connecte-toi avec `admin` et `admin-labo`.
3. Clique sur **Manage realms**, puis sur **entreprise**.

**Tu dois obtenir :** En haut à gauche, tu lis **Entreprise d’Awa** à côté de **Current realm**.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Vérifie toujours ce nom avant de créer quelque chose. Dans le realm **Keycloak** (master), tes comptes existeraient, mais Awa et l’appli ne les verraient pas.

</details>

## 3. Repérer les outils du labo

1. Ouvre l’appli Achats. En haut, tu as quatre liens : **Journal technique**, **Comptes**, **Banc d’essai** et **Courrier**.
2. Garde un terminal ouvert : `./labo lab 1` vérifie le lab 1, `./labo lab 2` le lab 2, et ainsi de suite.

**Tu dois obtenir :** L’appli affiche « Bienvenue dans l’appli Achats ».

<details><summary>Bon à savoir, ou si ça bloque</summary>

Pour tout remettre à neuf à n’importe quel moment : `./labo zero`. Tes réglages Keycloak sont alors effacés.

</details>

## La même chose dans Okta

Une organisation Okta joue le rôle du realm. L’adresse de ton organisation remplace celle de Keycloak.

## Explique-le avec tes mots

<details><summary>Pourquoi ne pas travailler dans le realm master ?</summary>

Le realm master sert à administrer Keycloak lui-même. Chaque entreprise ou environnement a son propre realm, avec ses comptes et ses règles.

</details>

[Tous les labs](README.md) · [Lab suivant](01-creer-un-compte-et-un-attribut.md)
