const request = require('supertest');
const { connect, close, clear } = require('../setup/db');
const { buildApp } = require('../setup/testApp');

let app;
beforeAll(async () => {
  await connect();
  app = buildApp();
});
afterAll(async () => { await close(); });
afterEach(async () => { await clear(); });

async function signupAndToken() {
  const res = await request(app).post('/api/auth/signup').send({ username: 'u1', email: 'u1@test.com', password: 'p' });
  return res.body.token;
}

describe('Users routes', () => {
  test('/api/users/me requires auth and returns profile', async () => {
    const token = await signupAndToken();
    const res = await request(app).get('/api/users/me').set('Authorization', 'Bearer ' + token);
    expect(res.status).toBe(200);
    expect(res.body.email).toBe('u1@test.com');
    expect(res.body).toHaveProperty('actions');
  });

  test('/api/users/:id returns public profile (no passwordHash)', async () => {
    const signup = await request(app).post('/api/auth/signup').send({ username: 'u2', email: 'u2@test.com', password: 'p' });
    const id = signup.body.user.id || signup.body.user._id;
    const res = await request(app).get('/api/users/' + id);
    expect(res.status).toBe(200);
    expect(res.body).not.toHaveProperty('passwordHash');
    expect(res.body.username).toBe('u2');
  });
});
