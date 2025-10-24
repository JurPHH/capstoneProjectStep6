const request = require('supertest');
const { connect, close, clear } = require('../setup/db');
const { buildApp } = require('../setup/testApp');
const { seedBasic } = require('../setup/seed');

let app;
beforeAll(async () => {
  await connect();
  app = buildApp();
  await seedBasic();
});
afterAll(async () => { await close(); });
afterEach(async () => { await clear(); await seedBasic(); });

async function signupAndToken() {
  const res = await request(app).post('/api/auth/signup').send({ username: 'b1', email: 'b1@test.com', password: 'p' });
  return { token: res.body.token, user: res.body.user };
}

describe('Badges routes', () => {
  test('GET /api/badges returns list', async () => {
    const res = await request(app).get('/api/badges');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('POST /api/badges/award awards a badge to self', async () => {
    const { token } = await signupAndToken();
    const all = await request(app).get('/api/badges');
    const badgeId = all.body[0].id;
    const res = await request(app).post('/api/badges/award').set('Authorization', 'Bearer ' + token).send({ badgeId });
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(Array.isArray(res.body.badges)).toBe(true);
    expect(res.body.badges).toContain(badgeId);
  });
});
