# Exercice 3 : le cas architecte

**Niveau** Architecture · **Durée** 45 min · **But** choisir une architecture de départ et la défendre. Il n'y a pas une seule bonne réponse.

## La situation

L'entreprise d'Awa a grandi. Toutes les données sont fictives.

- 4 000 salariés, saisis dans un logiciel RH
- 900 prestataires, suivis dans des tableurs par chaque service
- 120 applis : 70 en SSO, dont 25 avec SCIM ; 50 sans SSO
- Un départ est traité en 3 jours en moyenne
- Un audit a trouvé 210 comptes actifs de personnes parties

La direction demande : **« Je veux qu'un départ coupe tous les accès en moins d'une heure. »**

## Le travail

1. **10 min, seul :** quelles questions poses-tu avant de proposer quoi que ce soit ?
2. **20 min, en groupe :** dessine la cible. Fais apparaître la source de vérité, l'outil qui décide, les applis avec et sans SCIM, et le contrôle.
3. **15 min :** présente ta solution, et l'autre groupe la conteste.

## Les choix à trancher

| Sujet | Option A | Option B |
|---|---|---|
| Source des prestataires | Les ajouter au logiciel RH | Un référentiel séparé |
| Applis sans SCIM | Développer des connecteurs | Tickets avec délai et contrôle |
| Déclenchement | Événement en temps réel | Traitement planifié |
| Départ d'urgence | Même circuit | Procédure à part |
| Ordre des applis | Les plus utilisées d'abord | Les plus sensibles d'abord |

## Grille d'évaluation

| Critère | Points |
|---|---|
| L'objectif d'une heure est discuté, pas seulement accepté | 4 |
| Les prestataires ont une source et une date de fin | 4 |
| Les 50 applis sans SSO ont un traitement réaliste | 4 |
| Un contrôle détecte ce qui a échoué | 4 |
| Les étapes sont ordonnées selon le risque | 4 |

[Voir les pistes](../corriges/3-pistes.md)
