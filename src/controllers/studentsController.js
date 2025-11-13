const storage = require('../services/storage');

/**
 * @swagger
 * /students:
 *   get:
 *     summary: Liste des étudiants avec pagination et recherche
 *     parameters:
 *       - name: name
 *         in: query
 *         schema:
 *           type: string
 *         description: Filtrer par nom (recherche partielle)
 *       - name: email
 *         in: query
 *         schema:
 *           type: string
 *         description: Filtrer par email (recherche partielle)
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
 *         description: Liste des étudiants
 */
exports.listStudents = (req, res) => {
  let students = storage.list('students');
  const { name, email, page = 1, limit = 10 } = req.query;

  // Filtrage par nom
  if (name) {
    students = students.filter((student) => student.name.includes(name));
  }

  // Filtrage par email
  if (email) {
    students = students.filter((student) => student.email.includes(email));
  }

  // Pagination
  const start = (page - 1) * limit;
  const paginated = students.slice(start, start + Number(limit));

  res.json({
    students: paginated,
    total: students.length,
  });
};

/**
 * @swagger
 * /students/{id}:
 *   get:
 *     summary: Récupérer un étudiant par son ID
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de l'étudiant
 *     responses:
 *       200:
 *         description: Détails de l'étudiant avec ses cours
 *       404:
 *         description: Étudiant non trouvé
 */
exports.getStudent = (req, res) => {
  const student = storage.get('students', req.params.id);

  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }

  const courses = storage.getStudentCourses(req.params.id);
  return res.json({ student, courses });
};

/**
 * @swagger
 * /students:
 *   post:
 *     summary: Créer un nouvel étudiant
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *             required:
 *               - name
 *               - email
 *     responses:
 *       201:
 *         description: Étudiant créé avec succès
 *       400:
 *         description: Paramètres invalides ou email déjà utilisé
 */
exports.createStudent = (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'name and email required' });
  }

  const result = storage.create('students', { name, email });

  if (result.error) {
    return res.status(400).json({ error: result.error });
  }

  return res.status(201).json(result);
};

/**
 * @swagger
 * /students/{id}:
 *   delete:
 *     summary: Supprimer un étudiant
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de l'étudiant
 *     responses:
 *       204:
 *         description: Étudiant supprimé
 *       404:
 *         description: Étudiant non trouvé
 *       400:
 *         description: Impossible de supprimer (étudiant inscrit à des cours)
 */
exports.deleteStudent = (req, res) => {
  const result = storage.remove('students', req.params.id);

  if (result === false) {
    return res.status(404).json({ error: 'Student not found' });
  }

  if (result.error) {
    return res.status(400).json({ error: result.error });
  }

  return res.status(204).send();
};

/**
 * @swagger
 * /students/{id}:
 *   put:
 *     summary: Mettre à jour un étudiant
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de l'étudiant
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: Étudiant mis à jour
 *       404:
 *         description: Étudiant non trouvé
 *       400:
 *         description: Email déjà utilisé par un autre étudiant
 */
exports.updateStudent = (req, res) => {
  const student = storage.get('students', req.params.id);

  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }

  const { name, email } = req.body;

  // Vérifier l'unicité de l'email
  if (email) {
    const existingStudent = storage
      .list('students')
      .find((st) => st.email === email && st.id !== student.id);

    if (existingStudent) {
      return res.status(400).json({ error: 'Email must be unique' });
    }
  }

  // Mise à jour des champs
  if (name) student.name = name;
  if (email) student.email = email;

  return res.json(student);
};
