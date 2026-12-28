# Lab 2 : Groupes et rôles

<img src="../images/lab-2.webp" width="180" alt="">

Lina rejoint le support. Tu lui donnes l’accès aux tickets par son groupe, jamais en direct.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-keycloak/lab-2/)

Durée : 20 min. Avant : Lab 1

## 1. Créer le rôle

1. **Realm roles**, puis **Create role**.
2. Role name : `tickets-lecture`. **Save**.

**Tu dois obtenir :** Le message **Role created** apparaît.

## 2. Créer le groupe et lui donner le rôle

1. **Groups**, puis **Create group**. Name : `support`. **Create**.
2. Ouvre le groupe, onglet **Role mapping**, **Assign role**, **Realm roles**.
3. Coche `tickets-lecture`, puis **Assign**.

**Tu dois obtenir :** Le rôle est listé dans l’onglet **Role mapping** du groupe.

## 3. Ajouter Lina

1. Toujours dans le groupe, onglet **Members**, puis **Add member**.
2. Coche `lina`, puis **Add**.

**Tu dois obtenir :** Le message **1 user added to the group** apparaît.

## 4. Prouver d’où vient le droit

1. **Users**, `lina`, onglet **Role mapping**.
2. Décoche **Hide inherited roles**.

**Tu dois obtenir :** `tickets-lecture` apparaît avec **Inherited** à **True** : il vient du groupe.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Tu ne vois rien ? La case **Hide inherited roles** est encore cochée.

</details>

## Vérifie ton travail

```bash
./labo lab 2
```

## La même chose dans Okta

Un groupe Okta porte directement les applis. Okta a aussi des **group rules** qui remplissent un groupe selon un attribut. Dans ce labo, c’est le fichier RH de l’exercice 4 qui tient ce rôle.

## Explique-le avec tes mots

<details><summary>Lina change d’équipe. Combien d’actions avec un groupe ?</summary>

Une seule : la changer de groupe. Avec des droits directs, il faudrait retrouver chaque droit un par un.

</details>

<details><summary>Quel est le risque des droits directs en revue d’accès ?</summary>

Personne ne sait plus pourquoi ils existent. Un groupe porte une raison et un responsable.

</details>

[Tous les labs](README.md) · [Lab suivant](03-administration-deleguee.md)
