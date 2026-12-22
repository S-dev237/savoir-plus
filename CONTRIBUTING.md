# Contribuer à Savoir+

Tout le monde peut contribuer : récupérer le code, l'essayer, commenter, le modifier et pousser ses changements.
**N'attendez personne.** Si vous avez une idée ou un résultat, venez avec : une pull request qui marche et qui
montre ce qu'elle améliore fait plus avancer le projet qu'une question restée sans réponse.

Une seule règle ne se discute pas : **personne ne pousse directement sur `master`**. Tout passe par une pull
request, et c'est là qu'on discute de ce qui entre.

## Pourquoi c'est important pour la note

Le TP note Git sur 2 points : **chaque membre fait des commits réguliers sous son propre nom**, et la note de groupe
peut être ajustée selon l'historique de chacun. Donc :

- **Configurez votre identité une fois**, avec l'adresse e-mail de votre compte GitHub, sinon vos commits ne vous
  sont pas attribués :
  ```bash
  git config --global user.name "Prénom Nom"
  git config --global user.email "adresse-de-votre-compte@github"
  ```
- **Commitez souvent**, par petites étapes : un commit par chose qui marche, pas un seul gros commit à la fin.
- **Codez vous-même votre partie.** Relire le code d'un autre ne remplace pas le vôtre. Si un outil génère du code,
  vous devez savoir l'expliquer et le déclarer dans le rapport (consigne du TP).
- Les pull requests sont intégrées en *rebase* : **tous vos commits arrivent dans `master` sous votre nom**, pas
  un seul commit résumé.

## Le chemin d'une contribution

1. **Récupérez le code** : `git clone git@github.com:S-dev237/savoir-plus.git`. Si vous n'êtes pas encore
   collaborateur, faites un *fork* sur GitHub et clonez-le ; tout le reste est identique.
2. **Créez une branche** à partir de `master` à jour :
   ```bash
   git switch master && git pull
   git switch -c catalogue/arborescence
   ```
   Nommez la branche d'après votre module : `auth/`, `catalogue/`, `visionnage/`, `recherche/`, `interactions/`,
   `admin/`, ou `fix/`, `docs/`, `chore/`.
3. **Travaillez et poussez aussi souvent que vous voulez** sur votre branche : elle est à vous.
4. **Ouvrez une pull request vers `master`** tôt, en brouillon (*draft*) si ce n'est pas fini. Les autres voient
   ce que vous faites et la CI vous dit tout de suite si quelque chose casse.
5. **Avis d'experts** : passez la PR en « Ready for review ». Un autre membre la relit, vous corrigez ce qui est
   signalé.
6. **Elle est intégrée** quand les conditions ci-dessous sont remplies. N'importe quel collaborateur peut le faire.

## Les conditions pour entrer dans `master`

GitHub les vérifie lui-même : tant qu'une condition manque, le bouton d'intégration reste bloqué.

| Condition | Pourquoi |
|---|---|
| **CI « Front end » verte** : lint, tests Vitest, build | L'interface compile et ne régresse pas. |
| **CI « Back end » verte** : compilation et tests Maven | L'API démarre et ne régresse pas. |
| **Une approbation** d'un autre membre | C'est l'avis d'experts du plan de travail. La dernière personne à avoir poussé ne peut pas approuver sa propre PR. |
| **Toutes les conversations résolues** | Une remarque ne se perd pas : on la corrige, ou on explique pourquoi non. |
| **Branche à jour avec `master`** | Les tests ont tourné sur le code tel qu'il sera après l'intégration. |

Un nouveau commit après une approbation l'annule : la personne qui relit doit revoir la dernière version.

## Avant de pousser : lancez la CI chez vous

```bash
cd frontend && npm ci && npm run lint && npm test && npm run build
cd backend && ./mvnw verify          # Windows : mvnw.cmd verify
```

Si tout passe chez vous, la CI passera aussi. Les tests du back end utilisent une base H2 en mémoire : ils ne
demandent ni MySQL ni Docker.

## Écrire une bonne pull request

- **Une PR, un sujet.** Une petite PR se relit en dix minutes ; une énorme attend des jours.
- **Montrez le résultat** : une capture d'écran (sur téléphone, de préférence) pour une page, une requête et sa
  réponse pour l'API.
- **Ajoutez des tests** pour ce qui compte : règles de sécurité, accès refusés, validation des données.
- Le modèle de PR vous rappelle tout cela à l'ouverture.

## Relire le travail des autres

Relire est une contribution à part entière, et ça prépare la soutenance : chacun doit pouvoir expliquer
n'importe quelle partie du projet.

- Commentez sur les lignes concernées, et dites si c'est **bloquant** ou une simple **suggestion**.
- Essayez le code si vous pouvez : `gh pr checkout <numéro>`.
- Approuvez quand vous intégreriez vous-même le code en l'état. Il n'a pas besoin d'être parfait, seulement
  meilleur qu'avant.

## Règles propres au projet

- **Interface en français**, adaptée au téléphone : la plupart des élèves ont des smartphones d'entrée de gamme et
  une connexion faible.
- **Sécurité** : mots de passe hachés (BCrypt), jamais renvoyés par l'API ; rôle fixé par le serveur ; données
  saisies validées.
- **Secrets** : rien de secret dans le dépôt. `.env` est ignoré, seul `.env.example` est partagé.
- **Outils gratuits uniquement** (consigne du TP) : pas de service qui demande une carte bancaire.
- **Le README doit toujours permettre de lancer le projet** : un projet qui ne démarre pas en suivant le README ne
  peut pas dépasser la moitié des points. Si vous changez l'installation, mettez le README à jour dans la même PR.

## Signaler un bug ou proposer une tâche

Ouvrez une *issue* (onglet **Issues**, **New issue**) avec le modèle qui correspond, et l'étiquette de votre
module. Pas besoin d'attendre qu'on vous l'attribue : si vous voulez la traiter, dites-le en commentaire et ouvrez
la PR.
