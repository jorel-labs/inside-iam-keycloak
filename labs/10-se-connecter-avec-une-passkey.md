# Lab 10 : Se connecter avec une passkey

<img src="../images/lab-10.webp" width="180" alt="">

Awa se connecte sans mot de passe, avec l’empreinte ou le code de son appareil.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-keycloak/lab-10/)

Durée : 20 min

## 1. Activer les passkeys

1. **Realm settings**, onglet **Login**, **Enable Passkeys** sur **On**.
2. **Authentication**, **Policies**, **WebAuthn Passwordless Policy** : contrôle que **User verification requirement** vaut **Required**.

**Tu dois obtenir :** La page de connexion propose **Se connecter avec une clé d’accès**.

## 2. Enregistrer la passkey d’Awa

1. En fenêtre privée, ouvre `/realms/entreprise/account/` et connecte-toi avec `awa` et `awa-labo`.
2. **Sécurité du compte**, **Connexion**, puis **Configurer Clé d’accès**.
3. Clique sur **Enregistrement** et suis ton appareil.

**Tu dois obtenir :** La clé d’accès apparaît dans la page **Connexion**.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Ton navigateur refuse ? Une passkey demande une adresse en `https` ou `localhost`. Les deux façons d’ouvrir ce labo conviennent.

</details>

## 3. Te reconnecter sans mot de passe

1. Déconnecte Awa, puis choisis **Se connecter avec une clé d’accès**.

**Tu dois obtenir :** Awa entre sans taper de mot de passe.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Une fenêtre privée fermée peut faire oublier la passkey selon l’appareil. Garde la même fenêtre pour ce test.

</details>

## Vérifie ton travail

```bash
./labo lab 10
```

## La même chose dans Okta

**Okta FastPass** ou l’authenticator **Passkey (FIDO2 WebAuthn)**.

## Explique-le avec tes mots

<details><summary>Pourquoi une passkey résiste au faux site ?</summary>

Elle est liée à l’adresse du vrai site. Sur une copie, le navigateur ne la propose pas.

</details>

<details><summary>Awa change de téléphone. Quel est le piège ?</summary>

La méthode de secours. Si elle est faible, l’attaquant passera par là plutôt que par la passkey.

</details>

[Tous les labs](README.md) · [Lab suivant](11-enqueter-avec-les-evenements.md)
