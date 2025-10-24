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
  const res = await request(app).post('/api/auth/signup').send({ username: 'act1', email: 'act1@test.com', password: 'p' });
  return res.body.token;
}

describe('Actions routes', () => {
  test('GET /repeatable and /onetime return arrays', async () => {
    const r1 = await request(app).get('/api/actions/repeatable');
    const r2 = await request(app).get('/api/actions/onetime');
    expect(r1.status).toBe(200);
    expect(r2.status).toBe(200);
    expect(Array.isArray(r1.body)).toBe(true);
    expect(Array.isArray(r2.body)).toBe(true);
  });

  test('POST /log adds a log, increments totalPoints, may award badge', async () => {
    const token = await signupAndToken();
    const actions = await request(app).get('/api/actions/repeatable');
    const action = actions.body[0];
    const res = await request(app)
      .post('/api/actions/log')
      .set('Authorization', 'Bearer ' + token)
      .send({ actionId: action._id, actionName: action.name, score: action.score, type: action.type });
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(res.body.totalPoints).toBeGreaterThanOrEqual(action.score);
    expect(Array.isArray(res.body.newBadges)).toBe(true);
  });
});
