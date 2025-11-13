const express = require('express');

const {
  listCourses,
  getCourse,
  createCourse,
  deleteCourse,
  updateCourse,
} = require('../controllers/coursesController');

const { enrollStudent, unenrollStudent } = require('../controllers/enrollmentsController');

const router = express.Router();

// Routes CRUD pour les cours
router.get('/', listCourses);
router.get('/:id', getCourse);
router.post('/', createCourse);
router.put('/:id', updateCourse);
router.delete('/:id', deleteCourse);

// Routes pour les inscriptions
router.post('/:courseId/students/:studentId', enrollStudent);
router.delete('/:courseId/students/:studentId', unenrollStudent);

module.exports = router;
