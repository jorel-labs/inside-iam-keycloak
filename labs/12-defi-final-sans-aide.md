# Lab 12 : Défi final, sans aide

<img src="../images/lab-12.webp" width="180" alt="">

Une nouvelle équipe démarre. Voici la demande telle que tu la recevrais. À toi de jouer, sans étapes.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-keycloak/lab-12/)

Durée : 60 min

## 1. Nadia et son équipe

1. Crée un attribut `equipe`, modifiable par les administrateurs seulement.
2. Crée Nadia Exemple : identifiant `nadia`, e-mail `nadia@entreprise.example`, équipe `Pilotage`.
3. Son mot de passe définitif est `Projet-Pilote-2027`.
4. Elle appartient au groupe `projets`, qui donne le rôle `projets-edition`.

**Tu dois obtenir :** Le rôle vient du groupe, jamais d’un droit direct.

<details><summary>Indice</summary>

Labs 1 et 2.

</details>

## 2. Son appli

1. Relie l’appli `appli-projets` en OIDC, avec un secret et PKCE S256. Un seul flux est ouvert.
2. L’adresse de retour est celle du banc d’essai.
3. Le jeton contient un claim `equipe`.

**Tu dois obtenir :** Nadia se connecte par le banc d’essai et son jeton contient `"equipe": "Pilotage"`.

<details><summary>Indice</summary>

Lab 4. Le mapper s’appelle **User Attribute**.

</details>

## 3. Les garde-fous

1. L’oubli de mot de passe est ouvert.
2. Les essais en série bloquent le compte pour un temps.
3. Les événements de connexion et d’administration sont enregistrés.

**Tu dois obtenir :** Les trois réglages sont actifs.

<details><summary>Indice</summary>

Labs 7 et 11.

</details>

## Vérifie ton travail

```bash
./labo lab 12
```

## Et après ?

<details><summary>Présente ton travail en deux minutes.</summary>

Dis qui a accès à quoi, par quel groupe, ce qui se passe à son départ, et où sont les traces. C’est ce qu’on attend de toi en entretien ou devant un client.

</details>

[Tous les labs](README.md)
