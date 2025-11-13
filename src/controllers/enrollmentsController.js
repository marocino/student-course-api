const storage = require('../services/storage');

/**
 * @swagger
 * /courses/{courseId}/students/{studentId}:
 *   post:
 *     summary: Inscrire un étudiant à un cours
 *     parameters:
 *       - name: courseId
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID du cours
 *       - name: studentId
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de l'étudiant
 *     responses:
 *       201:
 *         description: Inscription réussie
 *       400:
 *         description: Erreur (cours plein, étudiant déjà inscrit, etc.)
 */
exports.enrollStudent = (req, res) => {
  const { studentId, courseId } = req.params;
  const result = storage.enroll(studentId, courseId);

  if (result.error) {
    return res.status(400).json({ error: result.error });
  }

  return res.status(201).json({ success: true });
};

/**
 * @swagger
 * /courses/{courseId}/students/{studentId}:
 *   delete:
 *     summary: Désinscrire un étudiant d'un cours
 *     parameters:
 *       - name: courseId
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID du cours
 *       - name: studentId
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de l'étudiant
 *     responses:
 *       204:
 *         description: Désinscription réussie
 *       404:
 *         description: Inscription non trouvée
 */
exports.unenrollStudent = (req, res) => {
  const { studentId, courseId } = req.params;
  const result = storage.unenroll(studentId, courseId);

  if (result.error) {
    return res.status(404).json({ error: result.error });
  }

  return res.status(204).send();
};
