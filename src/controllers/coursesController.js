const storage = require('../services/storage');

/**
 * @swagger
 * /courses:
 *   get:
 *     summary: Liste des cours avec pagination et recherche
 *     parameters:
 *       - name: title
 *         in: query
 *         schema:
 *           type: string
 *         description: Filtrer par titre (recherche partielle)
 *       - name: teacher
 *         in: query
 *         schema:
 *           type: string
 *         description: Filtrer par enseignant (recherche partielle)
 *       - name: page
 *         in: query
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Numéro de page
 *       - name: limit
 *         in: query
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Nombre d'éléments par page
 *     responses:
 *       200:
 *         description: Liste des cours
 */
exports.listCourses = (req, res) => {
  let courses = storage.list('courses');
  const { title, teacher, page = 1, limit = 10 } = req.query;

  // Filtrage par titre
  if (title) {
    courses = courses.filter((course) => course.title.includes(title));
  }

  // Filtrage par enseignant
  if (teacher) {
    courses = courses.filter((course) => course.teacher.includes(teacher));
  }

  // Pagination
  const start = (page - 1) * limit;
  const paginated = courses.slice(start, start + Number(limit));

  res.json({
    courses: paginated,
    total: courses.length,
  });
};

/**
 * @swagger
 * /courses/{id}:
 *   get:
 *     summary: Récupérer un cours par son ID
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID du cours
 *     responses:
 *       200:
 *         description: Détails du cours avec la liste des étudiants inscrits
 *       404:
 *         description: Cours non trouvé
 */
exports.getCourse = (req, res) => {
  const course = storage.get('courses', req.params.id);

  if (!course) {
    return res.status(404).json({ error: 'Course not found' });
  }

  const students = storage.getCourseStudents(req.params.id);
  return res.json({ course, students });
};

/**
 * @swagger
 * /courses:
 *   post:
 *     summary: Créer un nouveau cours
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               teacher:
 *                 type: string
 *             required:
 *               - title
 *               - teacher
 *     responses:
 *       201:
 *         description: Cours créé avec succès
 *       400:
 *         description: Paramètres invalides ou titre déjà utilisé
 */
exports.createCourse = (req, res) => {
  const { title, teacher } = req.body;

  if (!title || !teacher) {
    return res.status(400).json({ error: 'title and teacher required' });
  }

  const created = storage.create('courses', { title, teacher });

  if (created.error) {
    return res.status(400).json({ error: created.error });
  }

  return res.status(201).json(created);
};

/**
 * @swagger
 * /courses/{id}:
 *   delete:
 *     summary: Supprimer un cours
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID du cours
 *     responses:
 *       204:
 *         description: Cours supprimé
 *       404:
 *         description: Cours non trouvé
 *       400:
 *         description: Impossible de supprimer (étudiants inscrits)
 */
exports.deleteCourse = (req, res) => {
  const result = storage.remove('courses', req.params.id);

  if (result === false) {
    return res.status(404).json({ error: 'Course not found' });
  }

  if (result.error) {
    return res.status(400).json({ error: result.error });
  }

  return res.status(204).send();
};

/**
 * @swagger
 * /courses/{id}:
 *   put:
 *     summary: Mettre à jour un cours
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID du cours
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               teacher:
 *                 type: string
 *     responses:
 *       200:
 *         description: Cours mis à jour
 *       404:
 *         description: Cours non trouvé
 *       400:
 *         description: Titre déjà utilisé par un autre cours
 */
exports.updateCourse = (req, res) => {
  const course = storage.get('courses', req.params.id);

  if (!course) {
    return res.status(404).json({ error: 'Course not found' });
  }

  const { title, teacher } = req.body;

  // Vérifier l'unicité du titre
  if (title) {
    const existingCourse = storage
      .list('courses')
      .find((c) => c.title === title && c.id !== course.id);

    if (existingCourse) {
      return res.status(400).json({ error: 'Course title must be unique' });
    }
  }

  // Mise à jour des champs
  if (title) course.title = title;
  if (teacher) course.teacher = teacher;

  return res.json(course);
};
