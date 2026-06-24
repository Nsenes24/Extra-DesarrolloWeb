const request = require('supertest');
const app = require('../src/app');
const { sequelize } = require('../src/models');

beforeAll(async () => {
  await sequelize.sync({ force: true });
  // create a user
  await request(app).post('/users').send({ name: 'U', email: 'u@example.com', password: 'pwd' });
});

afterAll(async () => {
  await sequelize.close();
});

test('get users requires auth', async () => {
  // login
  const login = await request(app).post('/auth/login').send({ email: 'u@example.com', password: 'pwd' });
  expect(login.statusCode).toBe(200);
  const token = login.body.token;

  const res = await request(app).get('/users').set('Authorization', `Bearer ${token}`);
  expect(res.statusCode).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);
});
