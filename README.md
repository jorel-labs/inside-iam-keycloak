# Keycloak

![Un tableau de douze clés. Chaque lab terminé en allume une.](images/piece.webp)

12 labs guidés pour apprendre l’IAM avec des outils libres. Chaque étape dit où cliquer, ce que tu dois voir et quoi faire si ça bloque.

[![Ouvrir dans GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/jorel-labs/inside-iam-keycloak)

**[Suivre les labs sur le site](https://jorel-labs.github.io/inside-iam-keycloak/)**, avec les cases à cocher et le chronomètre.

Quatre exercices de plus t’attendent dans [exercices](exercices/), avec leurs [corrigés](corriges/).

## Démarrer

1. Clique sur le bouton **Open in GitHub Codespaces**, puis attends que le terminal soit prêt.
2. Lance la commande ci-dessous. Compte quelques minutes.
3. Ouvre le premier lab.

```bash
./labo demarrer
```

## Ce que tu vas faire marcher

1. **Awa** ouvre l’appli Achats.
2. **L’appli** la renvoie vers Keycloak.
3. **Keycloak** vérifie son mot de passe.
4. **Le jeton** dit qui elle est et ce qu’elle peut faire.
5. **L’appli** laisse entrer Awa.

## Tes accès

| Où | Identifiant ou commande | Mot de passe |
|---|---|---|
| Keycloak, port 8080 | `admin` | `admin-labo` |

Tout est fictif : les personnes, l’entreprise et les mots de passe.

## Les 12 labs

| | Lab | Durée | Ce que tu y fais |
|---|---|---|---|
| 0 | [Préparer le labo](labs/00-preparer-le-labo.md) | 10 min | Démarrer Keycloak et l’appli, puis trouver ses repères dans la console. |
| 1 | [Créer un compte et un attribut](labs/01-creer-un-compte-et-un-attribut.md) | 25 min | Lina arrive lundi. Tu crées son compte, tu ajoutes son matricule et elle choisit son mot de passe. |
| 2 | [Groupes et rôles](labs/02-groupes-et-roles.md) | 20 min | Lina rejoint le support. Tu lui donnes l’accès aux tickets par son groupe, jamais en direct. |
| 3 | [Administration déléguée](labs/03-administration-deleguee.md) | 35 min | Karim aide la compta. Il doit gérer les comptes de ce groupe, et rien d’autre. |
| 4 | [Connecter une appli en OIDC](labs/04-connecter-une-appli-en-oidc.md) | 35 min | L’équipe Finance a une appli de notes de frais. Tu la relies à Keycloak et tu lis le jeton qu’elle reçoit. |
| 5 | [Connecter une appli en SAML](labs/05-connecter-une-appli-en-saml.md) | 35 min | Une ancienne appli ne parle que SAML. Tu la relies et tu choisis les attributs envoyés. |
| 6 | [MFA pour les accès sensibles](labs/06-mfa-pour-les-acces-sensibles.md) | 40 min | Awa valide des paiements : elle doit donner un code en plus de son mot de passe. Karim continue comme avant. |
| 7 | [Mots de passe et oubli](labs/07-mots-de-passe-et-oubli.md) | 35 min | Trop d’appels au support pour des mots de passe oubliés. Tu ouvres la réinitialisation par e-mail, avec des garde-fous. |
| 8 | [Sessions et jetons](labs/08-sessions-et-jetons.md) | 25 min | Un compte est suspect. Tu coupes ses sessions et tu mesures ce qui reste ouvert. |
| 9 | [Relier un annuaire LDAP](labs/09-relier-un-annuaire-ldap.md) | 40 min | L’entreprise a déjà un annuaire. Tu le relies en lecture seule, comme on le ferait avec Active Directory. |
| 10 | [Se connecter avec une passkey](labs/10-se-connecter-avec-une-passkey.md) | 20 min | Awa se connecte sans mot de passe, avec l’empreinte ou le code de son appareil. |
| 11 | [Enquêter avec les événements](labs/11-enqueter-avec-les-evenements.md) | 35 min | Karim appelle trois fois avec le même message. Trois causes différentes : les événements te donnent la bonne. |
| 12 | [Défi final, sans aide](labs/12-defi-final-sans-aide.md) | 1 h | Une nouvelle équipe démarre. Voici la demande telle que tu la recevrais. À toi de jouer, sans étapes. |

Fais-les dans l’ordre : chacun utilise ce que tu as construit avant. Une commande vérifie ton travail à la fin de chaque lab.

## À la fin, tu sauras

- Créer des comptes, des groupes et une administration déléguée
- Brancher une appli en OIDC et en SAML
- Régler la MFA, les passkeys et les sessions
- Dépanner une connexion avec les événements

## Arrêter et recommencer

- `./labo arreter` éteint le labo. Arrête aussi le Codespace pour garder ton quota.
- `./labo reparer` relance ce qui bloque.
- `./labo zero` remet tout à neuf et efface tes réglages.

Les autres parcours : https://jorel-labs.github.io/inside-iam/

© Jorel. Licence [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.fr) : partage avec le lien, sans vendre ni publier une version modifiée.
