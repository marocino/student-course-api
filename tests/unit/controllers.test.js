const studentsController = require('../../src/controllers/studentsController');
const coursesController = require('../../src/controllers/coursesController');
const enrollmentsController = require('../../src/controllers/enrollmentsController');
const storage = require('../../src/services/storage');

describe('Students Controller', () => {
  let req;
  let res;

  beforeEach(() => {
    storage.reset();
    storage.seed();
    req = {
      params: {},
      query: {},
      body: {},
    };
    res = {
      json: jest.fn().mockReturnThis(),
      status: jest.fn().mockReturnThis(),
      send: jest.fn().mockReturnThis(),
    };
  });

  describe('listStudents', () => {
    test('should list all students', () => {
      studentsController.listStudents(req, res);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          students: expect.any(Array),
          total: 3,
        })
      );
    });

    test('should filter students by name', () => {
      req.query.name = 'Alice';
      studentsController.listStudents(req, res);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          students: expect.arrayContaining([expect.objectContaining({ name: 'Alice' })]),
          total: 1,
        })
      );
    });

    test('should filter students by email', () => {
      req.query.email = 'bob';
      studentsController.listStudents(req, res);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          total: 1,
        })
      );
    });

    test('should paginate students', () => {
      req.query.page = 2;
      req.query.limit = 1;
      studentsController.listStudents(req, res);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          students: expect.any(Array),
          total: 3,
        })
      );
    });
  });

  describe('getStudent', () => {
    test('should get a student by id', () => {
      req.params.id = 1;
      studentsController.getStudent(req, res);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          student: expect.objectContaining({ id: 1 }),
          courses: expect.any(Array),
        })
      );
    });

    test('should return 404 for non-existent student', () => {
      req.params.id = 999;
      studentsController.getStudent(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ error: 'Student not found' });
    });
  });

  describe('createStudent', () => {
    test('should create a new student', () => {
      req.body = { name: 'New Student', email: 'new@example.com' };
      studentsController.createStudent(req, res);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'New Student',
          email: 'new@example.com',
        })
      );
    });

    test('should return 400 if name is missing', () => {
      req.body = { email: 'test@example.com' };
      studentsController.createStudent(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ error: 'name and email required' });
    });

    test('should return 400 if email is missing', () => {
      req.body = { name: 'Test' };
      studentsController.createStudent(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
    });

    test('should return 400 for duplicate email', () => {
      req.body = { name: 'Duplicate', email: 'alice@example.com' };
      studentsController.createStudent(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ error: 'Email must be unique' });
    });
  });

  describe('updateStudent', () => {
    test('should update a student', () => {
      req.params.id = 1;
      req.body = { name: 'Updated Name' };
      studentsController.updateStudent(req, res);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'Updated Name',
        })
      );
    });

    test('should return 404 for non-existent student', () => {
      req.params.id = 999;
      req.body = { name: 'Test' };
      studentsController.updateStudent(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
    });

    test('should return 400 for duplicate email', () => {
      req.params.id = 1;
      req.body = { email: 'bob@example.com' };
      studentsController.updateStudent(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ error: 'Email must be unique' });
    });
  });

  describe('deleteStudent', () => {
    test('should delete a student', () => {
      req.params.id = 1;
      studentsController.deleteStudent(req, res);
      expect(res.status).toHaveBeenCalledWith(204);
      expect(res.send).toHaveBeenCalled();
    });

    test('should return 404 for non-existent student', () => {
      req.params.id = 999;
      studentsController.deleteStudent(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
    });

    test('should return 400 if student is enrolled in a course', () => {
      req.params.id = 1;
      storage.enroll(1, 1);
      studentsController.deleteStudent(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
    });
  });
});

describe('Courses Controller', () => {
  let req;
  let res;

  beforeEach(() => {
    storage.reset();
    storage.seed();
    req = {
      params: {},
      query: {},
      body: {},
    };
    res = {
      json: jest.fn().mockReturnThis(),
      status: jest.fn().mockReturnThis(),
      send: jest.fn().mockReturnThis(),
    };
  });

  describe('listCourses', () => {
    test('should list all courses', () => {
      coursesController.listCourses(req, res);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          courses: expect.any(Array),
          total: 3,
        })
      );
    });

    test('should filter courses by title', () => {
      req.query.title = 'Math';
      coursesController.listCourses(req, res);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          total: 1,
        })
      );
    });

    test('should filter courses by teacher', () => {
      req.query.teacher = 'Smith';
      coursesController.listCourses(req, res);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          total: 1,
        })
      );
    });
  });

  describe('getCourse', () => {
    test('should get a course by id', () => {
      req.params.id = 1;
      coursesController.getCourse(req, res);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          course: expect.objectContaining({ id: 1 }),
          students: expect.any(Array),
        })
      );
    });

    test('should return 404 for non-existent course', () => {
      req.params.id = 999;
      coursesController.getCourse(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
    });
  });

  describe('createCourse', () => {
    test('should create a new course', () => {
      req.body = { title: 'New Course', teacher: 'New Teacher' };
      coursesController.createCourse(req, res);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          title: 'New Course',
          teacher: 'New Teacher',
        })
      );
    });

    test('should return 400 if title is missing', () => {
      req.body = { teacher: 'Test' };
      coursesController.createCourse(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
    });

    test('should return 400 for duplicate title', () => {
      req.body = { title: 'Math', teacher: 'Someone' };
      coursesController.createCourse(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
    });
  });

  describe('updateCourse', () => {
    test('should update a course', () => {
      req.params.id = 1;
      req.body = { title: 'Updated Math' };
      coursesController.updateCourse(req, res);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          title: 'Updated Math',
        })
      );
    });

    test('should return 404 for non-existent course', () => {
      req.params.id = 999;
      req.body = { title: 'Test' };
      coursesController.updateCourse(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
    });

    test('should return 400 for duplicate title', () => {
      req.params.id = 1;
      req.body = { title: 'Physics' };
      coursesController.updateCourse(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
    });
  });

  describe('deleteCourse', () => {
    test('should delete a course', () => {
      req.params.id = 1;
      coursesController.deleteCourse(req, res);
      expect(res.status).toHaveBeenCalledWith(204);
    });

    test('should return 404 for non-existent course', () => {
      req.params.id = 999;
      coursesController.deleteCourse(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
    });

    test('should return 400 if students are enrolled', () => {
      req.params.id = 1;
      storage.enroll(1, 1);
      coursesController.deleteCourse(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
    });
  });
});

describe('Enrollments Controller', () => {
  let req;
  let res;

  beforeEach(() => {
    storage.reset();
    storage.seed();
    req = {
      params: {},
    };
    res = {
      json: jest.fn().mockReturnThis(),
      status: jest.fn().mockReturnThis(),
      send: jest.fn().mockReturnThis(),
    };
  });

  describe('enrollStudent', () => {
    test('should enroll a student in a course', () => {
      req.params = { studentId: 1, courseId: 1 };
      enrollmentsController.enrollStudent(req, res);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({ success: true });
    });

    test('should return 400 for non-existent student', () => {
      req.params = { studentId: 999, courseId: 1 };
      enrollmentsController.enrollStudent(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
    });

    test('should return 400 for non-existent course', () => {
      req.params = { studentId: 1, courseId: 999 };
      enrollmentsController.enrollStudent(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
    });

    test('should return 400 if student already enrolled', () => {
      req.params = { studentId: 1, courseId: 1 };
      storage.enroll(1, 1);
      enrollmentsController.enrollStudent(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
    });

    test('should return 400 if course is full', () => {
      req.params = { studentId: 1, courseId: 1 };
      storage.enroll(2, 1);
      storage.enroll(3, 1);
      const student4 = storage.create('students', { name: 'Extra', email: 'extra@example.com' });
      storage.enroll(student4.id, 1);
      enrollmentsController.enrollStudent(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
    });
  });

  describe('unenrollStudent', () => {
    test('should unenroll a student from a course', () => {
      storage.enroll(1, 1);
      req.params = { studentId: 1, courseId: 1 };
      enrollmentsController.unenrollStudent(req, res);
      expect(res.status).toHaveBeenCalledWith(204);
    });

    test('should return 404 for non-existent enrollment', () => {
      req.params = { studentId: 1, courseId: 1 };
      enrollmentsController.unenrollStudent(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
    });
  });
});
