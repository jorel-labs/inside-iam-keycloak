# Exercice 1 : suivre une connexion, puis la dépanner

**Niveau** Pratique · **Durée** 30 min · **But** savoir dire à quelle étape une connexion OIDC échoue.

## Partie A : quand tout va bien (10 min)

1. Ouvre l'appli Achats et clique sur **Se connecter avec Keycloak (SSO)**.
2. Entre `awa` / `awa-labo`.
   **Vérification :** la page affiche « Bonjour Awa Exemple ».
3. Lis l'ID token affiché et trouve :
   - qui l'a émis (`iss`)
   - pour quelle appli (`aud`)
   - quand il expire (`exp`)
   - à quel groupe Awa appartient
4. Ouvre le **Journal technique** et repère les quatre étapes OIDC.

**Question :** à quelle étape l'appli apprend-elle qui est Awa ?

## Partie B : trois tickets (20 min)

Les trois tickets disent la même chose : *« Bonjour, je n'arrive plus à entrer dans l'appli Achats. Awa »*

Pour chaque panne :

1. Installe-la : `./labo panne 1` (puis 2, puis 3).
2. Teste avec `awa` / `awa-labo` dans une **fenêtre privée**.
3. Remplis la fiche **avant** de toucher à quoi que ce soit.
4. Corrige la cause, sans utiliser `./labo reparer`.
5. Vérifie : `./labo verifier 1`

| | Panne 1 | Panne 2 | Panne 3 |
|---|---|---|---|
| Qui affiche l'erreur : Keycloak ou l'appli ? | | | |
| Dernière étape réussie dans le journal | | | |
| Cause | | | |
| Équipe à prévenir | | | |

Dans Keycloak : **Manage realms**, puis **entreprise**, puis **Clients**, puis **appli-achats**.

## Indices

<details><summary>Panne 1</summary>
L'erreur vient de Keycloak et la page de connexion n'apparaît jamais. Compare l'adresse de retour du journal (étape 1/4) avec celle que Keycloak autorise dans l'onglet Settings.
</details>

<details><summary>Panne 2</summary>
Awa a bien saisi son mot de passe. L'échec arrive quand l'appli, et non Awa, doit prouver son identité. Regarde l'onglet Credentials, puis la commande <code>./labo secret</code>.
</details>

<details><summary>Panne 3</summary>
L'ID token est valide : Keycloak a fait son travail. Le compte dans l'appli est un autre objet. L'exercice 2 montre comment le lire et le modifier par SCIM.
</details>

[Voir le corrigé](../corriges/1-corrige.md)
