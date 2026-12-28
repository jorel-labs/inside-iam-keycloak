# Exercice 4 : les RH pilotent les comptes

**Niveau** Pratique · **Durée** 40 min · **But** faire suivre les comptes à partir d'une seule source : le fichier RH.

Commence par `./labo zero`.

## La situation

Jusqu'ici, chaque compte était modifié à la main. On décide que **le fichier RH fait foi**. Un programme le compare à Keycloak et à l'appli, puis corrige les écarts.

- `rh/salaries.csv` : les personnes, leur service et leur date de fin
- `rh/regles.json` : le groupe donné à chaque service

## Partie A : l'arrivée (10 min)

1. Ouvre `rh/salaries.csv`. Qui est dans le fichier, mais pas encore dans Keycloak ?
2. Regarde sans agir : `./labo rh apercu`
3. Applique : `./labo rh appliquer`
4. Retrouve Lina dans Keycloak (**Users**, onglet **Groups**).
5. Relance `./labo rh apercu`. Pourquoi n'y a-t-il plus rien à faire ?

## Partie B : la mobilité et le départ (15 min)

1. Dans le fichier, fais passer Awa au service `Achats`.
2. Donne à Karim une date de fin passée, par exemple `2026-01-31`.
3. Lance l'aperçu. **Avant d'appliquer**, note le groupe qu'Awa va perdre.
4. Applique, puis vérifie : `./labo verifier 4`

## Partie C : le fichier cassé (10 min)

1. Garde une copie : `cp rh/salaries.csv /tmp/copie.csv`
2. Efface toutes les lignes sauf la première, celle des titres.
3. Que va-t-il se passer ? Écris ta réponse, puis lance `./labo rh appliquer`.
4. Remets le fichier : `cp /tmp/copie.csv rh/salaries.csv`

## Partie D : pour réfléchir (5 min)

- Omar est prestataire. Que se passera-t-il si sa mission est prolongée, mais pas sa `date_fin` ?
- Une personne arrive dans un service qui n'a pas de règle. Vaut-il mieux bloquer, ou créer un compte sans droits ?
- Qui doit pouvoir modifier `regles.json` ?

<details><summary>Indice pour la partie B</summary>
Le séparateur est le point-virgule, la date s'écrit AAAA-MM-JJ et le nom du service doit être exactement celui de <code>regles.json</code>.
</details>

[Voir le corrigé](../corriges/4-corrige.md)
