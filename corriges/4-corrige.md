# Corrigé de l'exercice 4

**Partie A.** Lina et Omar arrivent. Au second aperçu, il n'y a plus rien à faire, car le programme compare un état voulu à un état réel. On peut donc le relancer sans risque : on dit qu'il est *idempotent*.

**Partie B.** Les deux lignes modifiées :

```
1001;Awa;Exemple;awa;Achats;CDI;
1002;Karim;Exemple;karim;Informatique;CDI;2026-01-31
```

Awa gagne `achats` et **perd `compta`**. C'est ce retrait qu'on oublie le plus souvent quand on travaille à la main. Karim est désactivé dans Keycloak et dans l'appli, et ses sessions sont fermées.

**Partie C.** Rien n'est coupé. Le programme s'arrête, parce que la part de départs dépasse la limite de `regles.json`. Sans ce garde-fou, un export RH vide bloquerait toute l'entreprise.

**Partie D.**

- **Omar :** il sera coupé à la date prévue. Il faut un responsable interne et un rappel avant l'échéance.
- **Service inconnu :** le labo bloque toute la synchronisation, pour rendre l'erreur visible. En production, on préfère souvent mettre cette personne de côté, alerter, et continuer pour les autres.
- **`regles.json` :** peu de personnes, avec une relecture. Modifier une règle revient à donner des droits à tout un service.
