# Lab 3 : Administration déléguée

<img src="../images/lab-3.webp" width="180" alt="">

Karim aide la compta. Il doit gérer les comptes de ce groupe, et rien d’autre.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-keycloak/lab-3/)

Durée : 35 min

## 1. Activer les permissions fines

1. **Realm settings**, onglet **General**, passe **Admin Permissions** sur **On**, puis **Save**.
2. Recharge la page.

**Tu dois obtenir :** Le menu **Permissions** apparaît à gauche.

## 2. Laisser Karim entrer dans la console

1. **Users**, `karim`, onglet **Role mapping**, **Assign role**, **Client roles**.
2. Cherche `query-users`, coche la ligne **realm-management**, puis **Assign**.

**Tu dois obtenir :** `query-users` est dans la liste de Karim.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Ce rôle permet d’ouvrir la recherche. Il ne montre aucun compte à lui seul.

</details>

## 3. Dire qui : la policy

1. **Permissions**, onglet **Policies**, **Create policy**, type **User**.
2. Name : `karim-support`. Users : choisis `karim`. **Save**.

**Tu dois obtenir :** Le message **Successfully created the policy** apparaît.

## 4. Dire quoi et sur qui : la permission

1. **Permissions**, onglet **Permissions**, **Create permission**, type **Groups**.
2. Name : `support-sur-compta`.
3. Authorization scopes : choisis `manage-members`. La liste se referme : rouvre-la et ajoute `view-members`.
4. Enforce access to : **Specific Groups**, **Add groups**, coche `compta`, **Add**.
5. **Assign existing policies**, coche `karim-support`, **Assign**, puis **Save**.

**Tu dois obtenir :** Le message **Successfully created the permission** apparaît.

## 5. Vérifier avec le compte de Karim

1. En fenêtre privée, ouvre l’adresse de Keycloak terminée par `/admin/entreprise/console/`.
2. Connecte-toi avec `karim` et `karim-labo`, puis ouvre **Users**.

**Tu dois obtenir :** Karim voit Awa, et personne d’autre.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Karim ne voit personne ? Contrôle que le groupe est bien `compta` et que les deux scopes sont choisis.

</details>

## Vérifie ton travail

```bash
./labo lab 3
```

## La même chose dans Okta

Un **rôle personnalisé** (les actions permises) associé à un **resource set** (sur quoi), dans **Security**, **Administrators**.

## Explique-le avec tes mots

<details><summary>Pourquoi ne pas donner manage-users à Karim ?</summary>

Ce rôle couvre tous les comptes du realm, y compris ceux de la direction. On limite l’action et le périmètre.

</details>

<details><summary>Que faut-il surveiller ensuite ?</summary>

Les actions de Karim. Le lab 11 active les événements d’administration, qui gardent cette trace.

</details>

[Tous les labs](README.md) · [Lab suivant](04-connecter-une-appli-en-oidc.md)
