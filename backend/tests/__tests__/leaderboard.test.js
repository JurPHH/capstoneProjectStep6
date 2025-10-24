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

async function signup(email) {
  return request(app).post('/api/auth/signup').send({ username: email.split('@')[0], email, password: 'p' });
}

describe('Leaderboard route', () => {
  test('returns users sorted by totalPoints desc', async () => {
    const a = await signup('a@test.com');
    const b = await signup('b@test.com');

    const tokenA = a.body.token;
    const tokenB = b.body.token;

    const [repeatable] = (await request(app).get('/api/actions/repeatable')).body;

    await request(app).post('/api/actions/log').set('Authorization', 'Bearer ' + tokenA)
      .send({ actionId: repeatable._id, actionName: repeatable.name, score: repeatable.score, type: repeatable.type });

    await request(app).post('/api/actions/log').set('Authorization', 'Bearer ' + tokenB)
      .send({ actionId: repeatable._id, actionName: repeatable.name, score: repeatable.score, type: repeatable.type });
    await request(app).post('/api/actions/log').set('Authorization', 'Bearer ' + tokenB)
      .send({ actionId: repeatable._id, actionName: repeatable.name, score: repeatable.score, type: repeatable.type });

    const res = await request(app).get('/api/leaderboard');
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0].totalPoints).toBeGreaterThanOrEqual(res.body[1].totalPoints);
  });
});
