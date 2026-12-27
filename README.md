# Savoir+

Plateforme de streaming éducatif : un administrateur publie des leçons vidéo dans un catalogue organisé par système
éducatif, cycle, classe, matière et chapitre, et chaque élève consulte les leçons de sa classe.

Projet de groupe du TP de Programmation Web, niveau 4 (groupe IHM, 10 membres).

| Couche | Choix |
|---|---|
| Front end | React (Vite), dans `frontend/` |
| Back end | Spring Boot, dans `backend/` |
| ORM | JPA (Hibernate) |
| Migrations | Flyway |
| Base de données | MySQL, lancée avec Docker |
| Authentification | JWT : access token court, refresh token révocable |

## Installation

Il faut **Java 21**, **Node.js 22** et **Docker**.

```bash
git clone https://github.com/S-dev237/savoir-plus.git
cd savoir-plus

# 1. La base MySQL (port 3307 de votre machine)
docker compose up -d --wait

# 2. Le back end : http://localhost:8080
cd backend
./mvnw spring-boot:run          # Windows : mvnw.cmd spring-boot:run

# 3. Le front end, dans un autre terminal : http://localhost:5173
cd frontend
npm install
npm run dev
```

Le front end envoie ses appels `/api/...` au back end. Pour vérifier que le back end tourne :
`http://localhost:8080/actuator/health`.

Pour une autre base MySQL, définissez `DB_URL`, `DB_USER` et `DB_PASSWORD` avant de lancer le back end.

## Modifier la base de données

Les tables sont créées par **Flyway** au démarrage du back end, avec les scripts numérotés de
`backend/src/main/resources/db/migration/`. Pour changer la base :

1. Récupérez `master` et vérifiez que la table ou le champ n'existe pas déjà.
2. Modifiez l'entité dans `backend/src/main/java/cm/savoirplus/donnees/` **et** ajoutez un nouveau script, par exemple
   `V5__ajout_miniature.sql`. Ne changez jamais un script déjà fusionné : Flyway refuserait de démarrer.
3. Commencez le message du commit par `[BASE]` et prévenez les modules qui utilisent la même table.

Si une entité ne correspond pas aux tables, le back end refuse de démarrer et indique la colonne en cause.

## Comptes de test

À compléter par le module Authentification :

| Rôle | Identifiant | Mot de passe |
|---|---|---|
| Élève | à définir | à définir |
| Administrateur | à définir | à définir |

## Modules

| Module | Responsable |
|---|---|
| Authentification | tecle victoire|
| Catalogue | Karis et Muriel|
| Visionnage | randy |
| Recherche | à attribuer |
| Interactions | à attribuer |
| Administration | à attribuer |
| Chef de projet et intégration | à attribuer |

## Contribuer

Chacun pousse sur sa propre branche et ouvre une pull request vers `master` ; un autre membre la relit avant
qu'elle entre. Le détail et les conditions sont dans [CONTRIBUTING.md](CONTRIBUTING.md).
