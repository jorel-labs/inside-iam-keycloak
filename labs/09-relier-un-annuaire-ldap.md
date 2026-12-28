# Lab 9 : Relier un annuaire LDAP

<img src="../images/lab-9.webp" width="180" alt="">

L’entreprise a déjà un annuaire. Tu le relies en lecture seule, comme on le ferait avec Active Directory.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-keycloak/lab-9/)

Durée : 40 min

## 1. Démarrer l’annuaire

1. Dans le terminal :
   ```
   ./labo annuaire
   ```

**Tu dois obtenir :** « Annuaire LDAP démarré ». Il contient Salma, Inès et Victor.

## 2. Le relier

1. **User federation**, **Add Ldap providers**.
2. UI display name : `annuaire`. Vendor : **Other**.
3. Connection URL : `ldap://annuaire:389`, puis **Test connection**.
4. Bind DN : `cn=keycloak,ou=services,dc=entreprise,dc=example`. Bind credentials : `lecture-labo`, puis **Test authentication**.

**Tu dois obtenir :** Deux fois **Successfully connected to LDAP**.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Ce compte de service ne sait que lire. N’utilise jamais le compte administrateur de l’annuaire. En production, utilise `ldaps://` : ici, tout reste dans le labo.

</details>

## 3. Dire où chercher

1. Edit mode : **READ_ONLY**.
2. Users DN : `ou=personnes,dc=entreprise,dc=example`.
3. Laisse les autres valeurs, puis **Save**.

**Tu dois obtenir :** Le message **User federation provider successfully created** apparaît.

## 4. Trouver Salma

1. **Users**, cherche `salma`.
2. En fenêtre privée, connecte Salma avec `salma-labo`.

**Tu dois obtenir :** Salma apparaît et son mot de passe d’annuaire fonctionne.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Son prénom affiche « Salma Exemple » : le mapper **first name** lit l’attribut `cn`. Ouvre-le dans **Mappers** et remplace `cn` par `givenName`. Dès qu’un annuaire est relié, la page **Users** n’affiche plus tout le monde : cherche un nom, ou `*` pour tout voir.

</details>

## 5. Reprendre les groupes

1. **User federation**, `annuaire`, onglet **Mappers**, **Add mapper**.
2. Name : `groupes-annuaire`. Mapper type : **group-ldap-mapper**.
3. LDAP Groups DN : `ou=groupes,dc=entreprise,dc=example`. Mode : **READ_ONLY**. **Save**.
4. Ouvre le mapper, menu **Action**, **Sync LDAP groups to Keycloak**.

**Tu dois obtenir :** Un message annonce des **imported groups**. Salma est dans **paie**.

## Vérifie ton travail

```bash
./labo lab 9
```

## La même chose dans Okta

L’**agent AD** joue ce rôle : il est installé près de l’annuaire et ouvre lui-même la connexion vers Okta.

## Explique-le avec tes mots

<details><summary>Où est vérifié le mot de passe de Salma ?</summary>

Dans l’annuaire. Keycloak lui transmet la vérification et ne garde pas ce mot de passe. Okta appelle cela l’authentification déléguée.

</details>

<details><summary>L’annuaire tombe en panne. Que se passe-t-il ?</summary>

Ses comptes ne peuvent plus ouvrir de nouvelle session. Prévois deux serveurs, et un compte administrateur de secours qui ne dépend pas de l’annuaire.

</details>

[Tous les labs](README.md) · [Lab suivant](10-se-connecter-avec-une-passkey.md)
