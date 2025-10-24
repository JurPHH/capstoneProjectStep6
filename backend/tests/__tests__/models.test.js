const { connect, close, clear } = require('../setup/db');
const Action = require('../../models/Action');
const Badge = require('../../models/Badge');
const User = require('../../models/User');

beforeAll(async () => { await connect(); });
afterAll(async () => { await close(); });
afterEach(async () => { await clear(); });

test('Action model: required name and valid enum type', async () => {
  const a = new Action({ name: 'Test', category: 'C', score: 5, type: 'repeatable' });
  await expect(a.save()).resolves.toBeDefined();

  const bad = new Action({ category: 'C', score: 5, type: 'repeatable' });
  await expect(bad.save()).rejects.toThrow(); // missing name

  const badType = new Action({ name: 'X', type: 'invalid' });
  await expect(badType.save()).rejects.toThrow(); // enum
});

test('Badge model: unique id and mixed criteria', async () => {
  await expect(Badge.create({ id: 'B-1', name: 'First', description: 'd', criteria: { t: 1 }, category: 'Cat' })).resolves.toBeDefined();
  await expect(Badge.create({ id: 'B-1', name: 'Dup', description: 'd2' })).rejects.toThrow(); // unique id
});

test('User model: unique email/username, embeds action logs and badges', async () => {
  const u = await User.create({
    username: 'u1',
    email: 'u1@test.com',
    passwordHash: 'hash',
    totalPoints: 0,
    badges: ['B-1'],
    actions: [{ actionName: 'Recycle', score: 10, type: 'repeatable' }],
  });
  expect(u.actions.length).toBe(1);
  await expect(User.create({ username: 'u1', email: 'u2@test.com', passwordHash: 'x' })).rejects.toThrow();
  await expect(User.create({ username: 'u2', email: 'u1@test.com', passwordHash: 'x' })).rejects.toThrow();
});
