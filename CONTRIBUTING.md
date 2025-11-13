# Guide de Contribution

Merci de votre int�r�t pour ce projet ! Ce guide vous aidera � contribuer efficacement.

## =� Table des mati�res

- [Code de conduite](#code-de-conduite)
- [Comment contribuer](#comment-contribuer)
- [Standards de code](#standards-de-code)
- [Tests](#tests)
- [Process de revue](#process-de-revue)

## > Code de conduite

- Soyez respectueux et professionnel
- Acceptez les critiques constructives
- Concentrez-vous sur ce qui est meilleur pour le projet
- Aidez les autres contributeurs

## =� Comment contribuer

### 1. Fork et Clone

```bash
# Fork le projet sur GitHub
# Puis clonez votre fork
git clone https://github.com/votre-username/student-course-api.git
cd student-course-api

# Ajoutez le d�p�t original comme remote
git remote add upstream https://github.com/original/student-course-api.git
```

### 2. Cr�er une branche

```bash
# Mettez � jour votre branche main
git checkout main
git pull upstream main

# Cr�ez une nouvelle branche pour votre fonctionnalit�
git checkout -b feature/ma-nouvelle-fonctionnalite
# ou
git checkout -b fix/correction-bug
```

### 3. D�velopper

- �crivez du code propre et bien document�
- Suivez les standards de code (voir ci-dessous)
- Ajoutez/mettez � jour les tests
- Testez localement

### 4. Commit

Utilisez des messages de commit clairs et descriptifs :

```bash
# Format
type(scope): description courte

# Exemples
feat(students): ajouter validation de l'�ge
fix(courses): corriger la limite d'inscription
docs(readme): mettre � jour les exemples
test(integration): ajouter tests pour les enrollments
```

**Types de commit :**

- `feat` : Nouvelle fonctionnalit�
- `fix` : Correction de bug
- `docs` : Documentation
- `style` : Formatage, points-virgules manquants, etc.
- `refactor` : Refactoring de code
- `test` : Ajout de tests
- `chore` : Maintenance, d�pendances, etc.

### 5. Push et Pull Request

```bash
# Push votre branche
git push origin feature/ma-nouvelle-fonctionnalite

# Cr�ez une Pull Request sur GitHub
# Utilisez le template fourni
```

## =� Standards de code

### ESLint

Le projet utilise ESLint avec la configuration Airbnb :

```bash
# V�rifier le code
npm run lint

# Corriger automatiquement
npm run lint -- --fix
```

**R�gles importantes :**

- Utiliser `const` par d�faut, `let` si n�cessaire, jamais `var`
- Pr�f�rer les arrow functions
- Pas de `console.log` dans le code production (sauf dans les gestionnaires d'erreurs)
- Nommer les variables de mani�re descriptive
- Limiter la complexit� des fonctions

### Prettier

Le code doit �tre format� avec Prettier :

```bash
# Formater le code
npm run format

# V�rifier le formatage
npx prettier --check .
```

**Configuration :**

- Indentation : 2 espaces
- Point-virgules : oui
- Guillemets : simples
- Largeur max : 100 caract�res

### Structure du code

```javascript
// L Mauvais
const x = require('./y');
exports.foo = (a, b) => {
  if (!a) return b.status(404).json({ error: 'Not found' });
  return b.json(a);
};

//  Bon
const storage = require('../services/storage');

exports.getStudent = (req, res) => {
  const student = storage.get('students', req.params.id);

  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }

  return res.json(student);
};
```

### Documentation JSDoc/Swagger

Tous les endpoints doivent �tre document�s :

```javascript
/**
 * @swagger
 * /students:
 *   get:
 *     summary: Liste des �tudiants
 *     parameters:
 *       - name: page
 *         in: query
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: OK
 */
exports.listStudents = (req, res) => {
  // ...
};
```

## >� Tests

### Exigences

- **Couverture minimale** : 90%
- Tous les tests doivent passer
- Tests unitaires ET d'int�gration

### �crire des tests

```javascript
// Test unitaire
describe('studentsController', () => {
  test('should list students', () => {
    const req = { query: {} };
    const res = {
      json: jest.fn(),
    };

    studentsController.listStudents(req, res);

    expect(res.json).toHaveBeenCalled();
  });
});

// Test d'int�gration
test('GET /students should return students', async () => {
  const res = await request(app).get('/students');
  expect(res.statusCode).toBe(200);
  expect(res.body.students).toBeDefined();
});
```

### Lancer les tests

```bash
# Tous les tests
npm test

# Mode watch
npm test -- --watch

# Avec d�tails
npm test -- --verbose

# Couverture
npm test -- --coverage
```

## =@ Process de revue

### Checklist avant la PR

- [ ] Code format� avec Prettier
- [ ] Pas d'erreurs ESLint
- [ ] Tous les tests passent
- [ ] Couverture maintenue/am�lior�e
- [ ] Documentation � jour
- [ ] Commits clairs et atomiques
- [ ] Pas de code comment� laiss�
- [ ] Pas de `console.log` de debug

### Checklist PR

Utilisez le template de PR fourni et assurez-vous de :

1. **D�crire clairement** les changements
2. **Expliquer pourquoi** (pas seulement quoi)
3. **Lister les tests** effectu�s
4. **Mentionner les impacts** potentiels
5. **Ajouter des captures d'�cran** si pertinent

### Revue de code

Les reviewers v�rifieront :

-  Respect des standards de code
-  Tests appropri�s et complets
-  Documentation claire
-  Pas de r�gression
-  Performance
-  S�curit�

### Apr�s la revue

- R�pondez aux commentaires
- Effectuez les modifications demand�es
- Marquez les conversations comme r�solues
- Re-demandez une revue apr�s les changements

## = Signaler un bug

Ouvrez une issue avec :

1. **Titre clair** du probl�me
2. **Description d�taill�e**
3. **Steps to reproduce** (�tapes pour reproduire)
4. **Comportement attendu** vs observ�
5. **Environnement** (OS, Node version, etc.)
6. **Captures d'�cran** si pertinent

## =� Proposer une fonctionnalit�

Ouvrez une issue de type "Feature Request" avec :

1. **Description** de la fonctionnalit�
2. **Cas d'usage**
3. **B�n�fices** attendus
4. **Alternatives** consid�r�es
5. **Complexit�** estim�e

## =� Questions

Si vous avez des questions :

1. Consultez d'abord la documentation
2. Cherchez dans les issues existantes
3. Ouvrez une nouvelle issue si n�cessaire

## =O Merci !

Merci de prendre le temps de contribuer � ce projet ! Chaque contribution, aussi petite soit-elle, est appr�ci�e.

---

**Note** : Ce projet est � but p�dagogique pour le module Tests et Qualit� de l'Efrei.
