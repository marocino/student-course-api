# Student-Course API

[![CI/CD Pipeline](https://github.com/username/student-course-api/actions/workflows/ci.yml/badge.svg)](https://github.com/username/student-course-api/actions/workflows/ci.yml)
[![Codacy Badge](https://app.codacy.com/project/badge/Grade/your-project-id)](https://www.codacy.com/gh/username/student-course-api)
[![Code Coverage](https://codecov.io/gh/username/student-course-api/branch/main/graph/badge.svg)](https://codecov.io/gh/username/student-course-api)

Projet pédagogique pour le module **Tests et Qualité** à l'Efrei.

## 📋 Table des matières

- [Contexte](#contexte)
- [Objectifs pédagogiques](#objectifs-pédagogiques)
- [Fonctionnalités](#fonctionnalités)
- [Architecture](#architecture)
- [Installation](#installation)
- [Utilisation](#utilisation)
- [Tests](#tests)
- [API Documentation](#api-documentation)
- [Outils de qualité](#outils-de-qualité)
- [CI/CD](#cicd)
- [Contribution](#contribution)

## 🎯 Contexte

Ce projet back-end (Node.js/Express) sert de base pour l'évaluation finale du module Tests et Qualité. L'objectif est d'améliorer la qualité du code et la couverture de tests à partir d'un projet existant.

## 🎓 Objectifs pédagogiques

- ✅ Appliquer les standards de qualité : linters (ESLint), formatage (Prettier)
- ✅ Intégrer des outils d'analyse statique : Codacy
- ✅ Réaliser une revue de code collaborative
- ✅ Mettre en place une suite de tests automatisés (unitaires et intégration) avec Jest
- ✅ Intégrer les tests dans une pipeline CI/CD (GitHub Actions)
- ✅ Gérer la couverture de tests (objectif : > 90%)
- ✅ Compléter la documentation technique
- ✅ Finaliser la documentation Swagger
- ✅ Fournir un dépôt Git propre et structuré

## ✨ Fonctionnalités

### Gestion des étudiants

- Créer, lire, modifier et supprimer des étudiants
- Recherche et pagination
- Validation de l'unicité de l'email
- Protection contre la suppression (si inscrit à un cours)

### Gestion des cours

- Créer, lire, modifier et supprimer des cours
- Recherche et pagination
- Validation de l'unicité du titre
- Protection contre la suppression (si des étudiants sont inscrits)

### Gestion des inscriptions

- Inscrire un étudiant à un cours
- Désinscrire un étudiant d'un cours
- Limite de 3 étudiants par cours
- Validation de l'existence de l'étudiant et du cours

## 🏗️ Architecture

```
student-course-api/
├── .github/
│   ├── workflows/
│   │   └── ci.yml              # Pipeline CI/CD
│   └── pull_request_template.md
├── src/
│   ├── app.js                  # Application Express
│   ├── controllers/            # Logique métier
│   │   ├── studentsController.js
│   │   ├── coursesController.js
│   │   └── enrollmentsController.js
│   ├── routes/                 # Définition des routes
│   │   ├── students.js
│   │   └── courses.js
│   └── services/               # Services
│       └── storage.js          # Stockage en mémoire
├── tests/
│   ├── unit/                   # Tests unitaires
│   │   ├── storage.test.js
│   │   └── controllers.test.js
│   └── integration/            # Tests d'intégration
│       └── app.test.js
├── .eslintrc.json              # Configuration ESLint
├── .prettierrc                 # Configuration Prettier
├── .codacy.yml                 # Configuration Codacy
├── jest.config.js              # Configuration Jest
├── swagger.json                # Documentation Swagger
├── swaggerDef.js               # Définition Swagger
└── package.json

```

### Choix techniques

- **Node.js + Express** : Framework web minimaliste et performant
- **Stockage en mémoire** : Pas de base de données pour simplifier le projet pédagogique
- **Jest + Supertest** : Framework de tests complet et facile à utiliser
- **Swagger** : Documentation interactive de l'API
- **ESLint + Prettier** : Standards de code et formatage automatique
- **GitHub Actions** : CI/CD gratuit et intégré à GitHub

## 📦 Installation

### Prérequis

- Node.js >= 18.x
- npm >= 8.x

### Étapes

```bash
# Cloner le dépôt
git clone https://github.com/username/student-course-api.git
cd student-course-api

# Installer les dépendances
npm install

# Lancer l'application en mode développement
npm run dev
```

L'API sera accessible sur `http://localhost:3000`

## 🚀 Utilisation

### Démarrage

```bash
# Mode développement (avec rechargement automatique)
npm run dev

# Mode production
npm start
```

### Scripts disponibles

| Script           | Description                                              |
| ---------------- | -------------------------------------------------------- |
| `npm start`      | Démarre l'application en mode production                 |
| `npm run dev`    | Démarre l'application en mode développement avec nodemon |
| `npm test`       | Lance tous les tests avec couverture                     |
| `npm run lint`   | Vérifie le code avec ESLint                              |
| `npm run format` | Formate le code avec Prettier                            |

## 🧪 Tests

Le projet utilise **Jest** pour les tests unitaires et d'intégration.

### Lancer les tests

```bash
# Tous les tests avec couverture
npm test

# Tests en mode watch
npm test -- --watch

# Tests avec détails
npm test -- --verbose
```

### Couverture de tests

La couverture actuelle est de **96.94%** :

```
---------------------------|---------|----------|---------|---------|
File                       | % Stmts | % Branch | % Funcs | % Lines |
---------------------------|---------|----------|---------|---------|
All files                  |   96.94 |    91.17 |   95.45 |   97.53 |
 src                       |   80.76 |       25 |   33.33 |   80.76 |
 src/controllers           |   98.19 |    90.62 |     100 |     100 |
 src/routes                |     100 |      100 |     100 |     100 |
 src/services              |     100 |      100 |     100 |     100 |
---------------------------|---------|----------|---------|---------|
```

### Types de tests

- **Tests unitaires** : Testent les fonctions isolément (controllers, storage)
- **Tests d'intégration** : Testent l'API complète avec des requêtes HTTP

## 📚 API Documentation

La documentation Swagger est accessible sur `/api-docs` une fois l'application lancée.

### Endpoints principaux

#### Étudiants

- `GET /students` - Liste des étudiants (avec pagination et filtres)
- `GET /students/:id` - Détails d'un étudiant
- `POST /students` - Créer un étudiant
- `PUT /students/:id` - Modifier un étudiant
- `DELETE /students/:id` - Supprimer un étudiant

#### Cours

- `GET /courses` - Liste des cours (avec pagination et filtres)
- `GET /courses/:id` - Détails d'un cours
- `POST /courses` - Créer un cours
- `PUT /courses/:id` - Modifier un cours
- `DELETE /courses/:id` - Supprimer un cours

#### Inscriptions

- `POST /courses/:courseId/students/:studentId` - Inscrire un étudiant
- `DELETE /courses/:courseId/students/:studentId` - Désinscrire un étudiant

### Exemples d'utilisation

```bash
# Lister les étudiants
curl http://localhost:3000/students

# Créer un étudiant
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'

# Inscrire un étudiant à un cours
curl -X POST http://localhost:3000/courses/1/students/1

# Recherche avec pagination
curl "http://localhost:3000/students?name=Alice&page=1&limit=10"
```

## 🔧 Outils de qualité

### ESLint

Configuration basée sur **Airbnb** avec des adaptations pour Node.js.

```bash
# Vérifier le code
npm run lint

# Corriger automatiquement les erreurs
npm run lint -- --fix
```

### Prettier

Formatage automatique du code selon des règles définies.

```bash
# Formater tout le code
npm run format

# Vérifier le formatage
npx prettier --check .
```

### Codacy

Analyse statique du code avec détection de :

- Duplications
- Complexité cyclomatique
- Problèmes de sécurité
- Anti-patterns

Configuration dans `.codacy.yml`

## 🔄 CI/CD

Le projet utilise **GitHub Actions** pour la CI/CD.

### Pipeline

Le pipeline s'exécute à chaque push et pull request sur les branches `main`/`master` :

1. **Lint et Format** : Vérification ESLint et Prettier
2. **Tests** : Exécution de tous les tests avec couverture
3. **Build** : Vérification de la construction

### Badges

Les badges de statut sont affichés en haut du README :

- CI/CD Pipeline status
- Codacy code quality
- Code coverage

## 🤝 Contribution

### Workflow

1. Créer une branche depuis `main`
2. Développer la fonctionnalité ou correction
3. Écrire/mettre à jour les tests
4. Vérifier que les tests passent et la couverture est maintenue
5. Créer une Pull Request avec le template fourni
6. Attendre la revue de code
7. Merger après approbation

### Bonnes pratiques

- ✅ Commits atomiques et messages descriptifs
- ✅ Tests pour toute nouvelle fonctionnalité
- ✅ Couverture de tests maintenue ou améliorée
- ✅ Code formaté avec Prettier
- ✅ Pas d'erreurs ESLint
- ✅ Documentation à jour

### Messages de commit

Suivre la convention :

```
type(scope): description courte

Description détaillée si nécessaire
```

Types : `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

## 📄 Licence

MIT

## 👥 Auteur

EL AMRANI Amine - Projet pédagogique Efrei

---

**À vous de jouer pour continuer à améliorer la qualité et la fiabilité du projet !** 🚀
