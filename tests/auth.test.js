const request = require('supertest');
const app = require('../src/app');
const { sequelize } = require('../src/models');

beforeAll(async () => {
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

test('register and login flow', async () => {
  const userData = { name: 'Test', email: 'test@example.com', password: 'pass123' };
  const reg = await request(app).post('/users').send(userData);
  expect(reg.statusCode).toBe(201);

  const login = await request(app).post('/auth/login').send({ email: userData.email, password: userData.password });
  expect(login.statusCode).toBe(200);
  expect(login.body.token).toBeDefined();
});
