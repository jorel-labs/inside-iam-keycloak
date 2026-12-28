# Exercice 2 : le départ d'Awa

**Niveau** Pratique · **Durée** 25 min · **But** constater que couper le SSO ne suffit pas, puis fermer tous les accès.

Commence par `./labo reparer`.

## Partie A : couper le SSO (10 min)

1. **Navigateur 1 :** connecte Awa par **Entrer sans SSO**, avec `awa` / `ancien-mdp-awa`. Laisse la page ouverte.
2. Dans Keycloak, realm **entreprise** : **Users > awa**, passe **Enabled** sur Off et confirme.
3. **Navigateur 2, en privé :** essaie le SSO avec `awa` / `awa-labo`.
   **Vérification :** Keycloak refuse.
4. **Navigateur 1 :** recharge la page. Que se passe-t-il ?
5. **Navigateur 2 :** essaie **Entrer sans SSO** avec `ancien-mdp-awa`. Que se passe-t-il ?
6. Lance `./labo verifier 2`. Quels accès restent ouverts ?

## Partie B : couper le compte par SCIM (10 min)

Les commandes se lancent dans le terminal du labo.

```bash
JETON=jeton-scim-labo

# 1. Trouver Awa
curl -s -G http://localhost:3000/scim/v2/Users \
  -H "Authorization: Bearer $JETON" \
  --data-urlencode 'filter=userName eq "awa"'

# 2. Copier son id
ID=colle-ici-son-id
```

3. Écris la requête `PATCH` qui passe `active` à `false`.
4. Recharge le navigateur 1. Que s'est-il passé ?
5. **Vérification finale :** `./labo verifier 2` affiche `RÉUSSI`.

## Partie C : pour réfléchir (5 min)

- Qui aurait dû déclencher ce `PATCH`, et à partir de quelle information ?
- Que faire pour une appli qui n'a pas SCIM ?
- Pourquoi désactiver plutôt que supprimer ?

<details><summary>Indice pour le PATCH</summary>
Le corps contient <code>schemas</code> (avec <code>urn:ietf:params:scim:api:messages:2.0:PatchOp</code>) et une liste <code>Operations</code>. Chaque opération a <code>op</code>, <code>path</code> et <code>value</code>. L'en-tête Content-Type vaut <code>application/scim+json</code>.
</details>

[Voir le corrigé](../corriges/2-corrige.md)
