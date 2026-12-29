# Interface de Savoir+

React et Vite. Le module **Catalogue** est fait ; les autres modules ont leur place.

```bash
npm install
npm run dev           # avec le back end sur http://localhost:8080
npm run demo          # sans back end : données inventées, en mémoire
npm run demo:contrat  # pareil, avec seulement les champs du contrat
npm run lint && npm test && npm run build
```

## Où est quoi

| Dossier | Contenu |
|---|---|
| `src/commun/` | `api.js` (tous les appels passent par lui), menu, en-tête, cartes, chargement, liste vide, erreurs |
| `src/catalogue/` | Accueil, Catalogue, Matière, Chapitre |
| `demo/` | Faux back end pour la démonstration et les tests. N'est pas dans le build. |
| `public/miniatures/` | Images de leçons |

## Pages et routes du back end

| Page | Adresse | Appels |
|---|---|---|
| Accueil | `/` | `GET /api/catalogue/accueil`, `GET /api/catalogue/classes/{id}/matieres` |
| Catalogue | `/catalogue?classe=&matiere=` | `GET /api/catalogue/arbre`, `…/classes/{id}/matieres`, `…/matieres/{id}/chapitres` |
| Matière | `/classes/:classeId/matieres/:matiereId` | les mêmes |
| Chapitre | `…/chapitres/:chapitreId` | les mêmes et `…/chapitres/{id}/lecons` |

Toutes les pages lisent aussi `GET /api/profil` pour connaître la classe de l'élève. Un 401 affiche « Me connecter ».

## Champs facultatifs

Le contrat suffit pour que tout marche. Si le back end ajoute ces champs, l'interface montre l'avancement de l'élève et
le poids des vidéos. S'ils manquent, elle n'affiche rien à leur place.

| Champ | Dans | Contenu |
|---|---|---|
| `fil` | MatiereDto | une entrée `{dureeS, positionS, terminee, enCours}` par chapitre |
| `fil` | ChapitreDto | une entrée `{dureeS, positionS, terminee}` par leçon |
| `fil`, `numero` | LeconResumeDto (accueil) | les leçons du même chapitre, et le rang de celle-ci à partir de 1 |
| `positionS`, `terminee` | LeconResumeDto | où l'élève s'est arrêté |
| `tailleOctets` | LeconResumeDto | poids de la vidéo |

## Pour remplir la base

- `lecon.miniature` accepte une adresse comme `/miniatures/thales-longueur.svg` (fichiers de `public/miniatures/`). Sans
  image, l'interface dessine le signe de la matière.
- Le nombre de systèmes, de cycles et de classes est libre.
- Le signe d'une matière est reconnu par son nom, en français ou en anglais (`src/commun/SigneMatiere.jsx`).
- Le repère d'examen (BEPC, Probatoire…) est reconnu par le nom de la classe (`src/catalogue/examens.js`).

## Places laissées aux autres modules

| Module | Où |
|---|---|
| Visionnage | route `/lecons/:id` dans `App.jsx` ; bloc « Reprendre ta leçon » dans `Accueil.jsx` ; menu |
| Recherche | champ de recherche dans `EnTete.jsx` |
| Interactions | propriété `action` de `CarteLecon.jsx` (bouton À regarder plus tard) ; menu |
| Authentification | routes `/connexion` et `/profil` dans `App.jsx` ; `actualiser()` de `useSession()` après une connexion |
| Administration | nouvelles routes dans `App.jsx` |
