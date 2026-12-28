# Lab 11 : Enquêter avec les événements

<img src="../images/lab-11.webp" width="180" alt="">

Karim appelle trois fois avec le même message. Trois causes différentes : les événements te donnent la bonne.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-keycloak/lab-11/)

Durée : 35 min

## 1. Garder les traces

1. **Realm settings**, onglet **Events**. Dans **User events settings**, contrôle **Save events** sur **On**.
2. Dans **Admin events settings**, passe **Save events** sur **On**, puis **Save**.

**Tu dois obtenir :** Les deux types d’événements sont enregistrés.

## 2. Premier appel

1. Dans le terminal :
   ```
   ./labo panne 4
   ```
2. En fenêtre privée, essaie d’entrer avec `karim` et `karim-labo`.
3. **Users**, `karim`, onglet **Events**. Déplie le premier **LOGIN_ERROR** et lis la ligne **error**.
4. Répare, puis lance `./labo lab 11`.

**Tu dois obtenir :** Tu as trouvé la cause avant de toucher à quoi que ce soit.

<details><summary>Bon à savoir, ou si ça bloque</summary>

La liste **Users** est vide ? Un annuaire est relié : cherche `karim`. Cause : `user_disabled`, le compte est désactivé. L’interrupteur est en haut de la fiche. En vrai, demande d’abord pourquoi il a été coupé : c’est peut-être un départ.

</details>

## 3. Deuxième appel

1. Lance :
   ```
   ./labo panne 5
   ```
2. Même méthode : tester, lire l’événement, réparer, vérifier.

**Tu dois obtenir :** La page parle d’un mot de passe invalide, mais l’événement dit autre chose.

<details><summary>Bon à savoir, ou si ça bloque</summary>

`user_temporarily_disabled` : trop d’essais ratés. Onglet **Details**, passe **Temporarily locked** sur **Off**. Regarde l’adresse IP des essais : est-ce bien Karim ?

</details>

## 4. Troisième appel

1. Lance :
   ```
   ./labo panne 6
   ```
2. Même méthode.
3. Pour réparer, onglet **Credentials**, **Reset password** : donne-lui `Karim-Revient-2027`, avec **Temporary** sur **Off**. Lance `./labo lab 11` : la vérification remet ensuite `karim-labo`, dont les autres labs ont besoin.

**Tu dois obtenir :** Karim entre dans l’appli.

<details><summary>Bon à savoir, ou si ça bloque</summary>

`invalid_user_credentials` : le mot de passe est faux. En vrai, laisse **Temporary** sur **On** : la personne choisit le sien à la première connexion. `karim-labo` est refusé ? C’est la politique du lab 7 qui fait son travail.

</details>

## 5. Retrouver tes propres actions

1. **Events**, onglet **Admin events**.

**Tu dois obtenir :** Tes changements sur le compte de Karim sont listés, avec l’heure.

## Vérifie ton travail

```bash
./labo lab 11
```

## La même chose dans Okta

Le **System Log**, dans **Reports**. Chaque événement a un `eventType` et un `outcome.result`.

## Explique-le avec tes mots

<details><summary>Pourquoi la page de connexion ne donne-t-elle pas la vraie raison ?</summary>

Le détail aiderait un attaquant. L’utilisateur voit un message neutre, le support lit la cause dans les événements.

</details>

<details><summary>Combien de temps garder ces traces ?</summary>

Assez pour enquêter, sans tout garder pour toujours. La durée se décide avec la sécurité et le responsable des données personnelles.

</details>

[Tous les labs](README.md) · [Lab suivant](12-defi-final-sans-aide.md)
