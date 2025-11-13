const request = require('supertest');
const app = require('../../src/app');
const storage = require('../../src/services/storage');

describe('Student-Course API integration', () => {
  beforeEach(() => {
    storage.reset();
    storage.seed();
  });

  test('GET /students should return seeded students', async () => {
    const res = await request(app).get('/students');
    expect(res.statusCode).toBe(200);
    expect(res.body.students.length).toBe(3);
    expect(res.body.students[0].name).toBe('Alice');
  });

  test('POST /students should create a new student', async () => {
    const res = await request(app)
      .post('/students')
      .send({ name: 'David', email: 'david@example.com' });
    expect(res.statusCode).toBe(201);
    expect(res.body.name).toBe('David');
  });

  test('POST /students should not allow duplicate email', async () => {
    const res = await request(app)
      .post('/students')
      .send({ name: 'Eve', email: 'alice@example.com' });
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('Email must be unique');
  });

  test('DELETE /courses/:id should not delete a course if students are enrolled', async () => {
    const courses = await request(app).get('/courses');
    const courseId = courses.body.courses[0].id;
    await request(app).post(`/courses/${courseId}/students/1`);
    const res = await request(app).delete(`/courses/${courseId}`);
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('Cannot delete course: students are enrolled');
  });

  test('PUT /students/:id should update a student', async () => {
    const res = await request(app).put('/students/1').send({ name: 'Updated Alice' });
    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe('Updated Alice');
  });

  test('PUT /courses/:id should update a course', async () => {
    const courses = await request(app).get('/courses');
    const courseId = courses.body.courses[0].id;
    const res = await request(app).put(`/courses/${courseId}`).send({ title: 'Advanced Math' });
    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe('Advanced Math');
  });

  test('GET /students/:id should return student with courses', async () => {
    const courses = await request(app).get('/courses');
    const courseId = courses.body.courses[0].id;
    await request(app).post(`/courses/${courseId}/students/1`);
    const res = await request(app).get('/students/1');
    expect(res.statusCode).toBe(200);
    expect(res.body.student).toBeDefined();
    expect(res.body.courses).toHaveLength(1);
  });

  test('GET /courses/:id should return course with students', async () => {
    const courses = await request(app).get('/courses');
    const courseId = courses.body.courses[0].id;
    await request(app).post(`/courses/${courseId}/students/1`);
    const res = await request(app).get(`/courses/${courseId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.course).toBeDefined();
    expect(res.body.students).toHaveLength(1);
  });

  test('POST /courses should create a new course', async () => {
    const res = await request(app)
      .post('/courses')
      .send({ title: 'Chemistry', teacher: 'Dr. White' });
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('Chemistry');
  });

  test('POST /courses should not allow duplicate title', async () => {
    const res = await request(app).post('/courses').send({ title: 'Math', teacher: 'Someone' });
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('Course title must be unique');
  });

  test('DELETE /courses/:courseId/students/:studentId should unenroll student', async () => {
    const courses = await request(app).get('/courses');
    const courseId = courses.body.courses[0].id;
    await request(app).post(`/courses/${courseId}/students/1`);
    const res = await request(app).delete(`/courses/${courseId}/students/1`);
    expect(res.statusCode).toBe(204);
  });

  test('GET /students with pagination should work', async () => {
    const res = await request(app).get('/students?page=1&limit=2');
    expect(res.statusCode).toBe(200);
    expect(res.body.students.length).toBe(2);
    expect(res.body.total).toBe(3);
  });

  test('GET /students with name filter should work', async () => {
    const res = await request(app).get('/students?name=Alice');
    expect(res.statusCode).toBe(200);
    expect(res.body.students.length).toBe(1);
    expect(res.body.students[0].name).toBe('Alice');
  });

  test('GET /courses with title filter should work', async () => {
    const res = await request(app).get('/courses?title=Math');
    expect(res.statusCode).toBe(200);
    expect(res.body.courses.length).toBe(1);
    expect(res.body.courses[0].title).toBe('Math');
  });

  test('DELETE /students/:id should delete a student', async () => {
    const res = await request(app).delete('/students/1');
    expect(res.statusCode).toBe(204);
  });

  test('DELETE /students/:id should not delete enrolled student', async () => {
    const courses = await request(app).get('/courses');
    const courseId = courses.body.courses[0].id;
    await request(app).post(`/courses/${courseId}/students/1`);
    const res = await request(app).delete('/students/1');
    expect(res.statusCode).toBe(400);
  });

  test('GET /students/:id should return 404 for non-existent student', async () => {
    const res = await request(app).get('/students/999');
    expect(res.statusCode).toBe(404);
  });

  test('GET /courses/:id should return 404 for non-existent course', async () => {
    const res = await request(app).get('/courses/999');
    expect(res.statusCode).toBe(404);
  });

  test('404 handler should work', async () => {
    const res = await request(app).get('/non-existent-route');
    expect(res.statusCode).toBe(404);
    expect(res.body.error).toBe('Not Found');
  });
});
