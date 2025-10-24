const request = require('supertest');
const { connect, close, clear } = require('../setup/db');
const { buildApp } = require('../setup/testApp');

let app;

beforeAll(async () => {
  await connect();
  app = buildApp();
});

afterAll(async () => {
  await close();
});

afterEach(async () => {
  await clear();
});

describe('Auth routes', () => {
  test('signup -> token, user payload', async () => {
    const res = await request(app).post('/api/auth/signup').send({
      username: 'alice', email: 'alice@test.com', password: 'secret'
    });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
    expect(res.body.user).toMatchObject({ username: 'alice', email: 'alice@test.com' });
  });

  test('signup duplicate blocked', async () => {
    await request(app).post('/api/auth/signup').send({ username: 'bob', email: 'bob@test.com', password: 'x' });
    const res = await request(app).post('/api/auth/signup').send({ username: 'bob', email: 'bob@test.com', password: 'x' });
    expect(res.status).toBe(400);
  });

  test('signin works and rejects bad creds', async () => {
    await request(app).post('/api/auth/signup').send({ username: 'carol', email: 'carol@test.com', password: 'p' });
    const ok = await request(app).post('/api/auth/signin').send({ email: 'carol@test.com', password: 'p' });
    expect(ok.status).toBe(200);
    expect(ok.body.token).toBeDefined();

    const bad = await request(app).post('/api/auth/signin').send({ email: 'carol@test.com', password: 'wrong' });
    expect(bad.status).toBe(400);
  });
});
