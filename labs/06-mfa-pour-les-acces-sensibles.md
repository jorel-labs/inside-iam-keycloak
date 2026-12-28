# Lab 6 : MFA pour les accès sensibles

<img src="../images/lab-6.webp" width="180" alt="">

Awa valide des paiements : elle doit donner un code en plus de son mot de passe. Karim continue comme avant.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-keycloak/lab-6/)

Durée : 40 min

## 1. Marquer les accès sensibles

1. **Realm roles**, **Create role** : `mfa-obligatoire`. **Save**.
2. **Users**, `awa`, **Role mapping**, **Assign role**, **Realm roles**, coche `mfa-obligatoire`, **Assign**.

**Tu dois obtenir :** Awa porte le rôle, Karim non.

<details><summary>Bon à savoir, ou si ça bloque</summary>

En entreprise, donne ce rôle à un groupe. Ici, on va au plus court pour tester une seule personne.

</details>

## 2. Copier le parcours de connexion

1. **Authentication**, onglet **Flows**. Sur la ligne **browser**, menu à trois points, **Duplicate**.
2. Name : `connexion-entreprise`. **Duplicate**.

**Tu dois obtenir :** Le nouveau parcours s’ouvre avec la mention **Not in use**.

<details><summary>Bon à savoir, ou si ça bloque</summary>

On garde toujours l’original : c’est ta porte de sortie si le nouveau parcours bloque tout le monde.

</details>

## 3. Changer la condition

1. Trouve le sous-parcours **Browser - Conditional 2FA**.
2. Supprime les deux lignes qu’il contient : **Condition - user configured** et **Condition - credential**. Garde celle du sous-parcours **Organization**.
3. Sur la ligne du sous-parcours, bouton **+**, **Add condition**, **Condition - user role**, **Add**.
4. Passe cette condition de **Disabled** à **Required**.
5. Clique sur sa roue dentée. Alias : `porte mfa-obligatoire`. **Select Role**, **Realm roles**, coche `mfa-obligatoire`, **Assign**, **Save**.

**Tu dois obtenir :** La condition est **Required** et sa configuration est enregistrée.

## 4. Exiger le code

1. Dans le même sous-parcours, passe **OTP Form** de **Alternative** à **Required**.
2. En haut, menu **Action**, **Bind flow**, **Browser flow**, **Save**.

**Tu dois obtenir :** Le parcours porte la mention **Default**.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Garde ta session d’administration ouverte pendant le test. En cas de problème, tu pourras revenir en arrière.

</details>

## 5. Tester les deux cas

1. En fenêtre privée, connecte Awa à l’appli Achats. Scanne le QR code avec une appli comme FreeOTP, puis saisis le code.
2. Dans une autre fenêtre privée, connecte Karim.

**Tu dois obtenir :** Awa configure son téléphone. Karim entre avec son seul mot de passe.

## Vérifie ton travail

```bash
./labo lab 6
```

## Avant de continuer

Les autres labs utilisent la connexion simple. Remets-la en deux temps : 1. **Authentication**, ouvre **browser**, **Action**, **Bind flow**, **Save**. 2. **Users**, `awa`, **Credentials** : sur la ligne **Otp**, menu à trois points, **Delete**. Sans ce second point, Keycloak continue de demander un code à Awa, et les vérifications des labs 4 et 5 échouent.

## La même chose dans Okta

Une règle de **app sign-in policy** qui vise un groupe, et une **enrollment policy** pour l’authenticator.

## Explique-le avec tes mots

<details><summary>Awa perd son téléphone. Que fait le support ?</summary>

Il vérifie son identité par un canal prévu, supprime l’ancien OTP dans **Credentials**, puis Awa en configure un nouveau. Un simple appel ne suffit pas comme preuve.

</details>

<details><summary>Pourquoi ne pas forcer la MFA à tous dès le premier jour ?</summary>

Un pilote sur un petit groupe montre les blocages réels avant qu’ils touchent toute l’entreprise.

</details>

[Tous les labs](README.md) · [Lab suivant](07-mots-de-passe-et-oubli.md)
