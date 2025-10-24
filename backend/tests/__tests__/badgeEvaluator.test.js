const { connect, close, clear } = require('../setup/db');
const Badge = require('../../models/Badge');
const Action = require('../../models/Action');
const User = require('../../models/User');
const { evaluateBadgesForUser } = require('../../utils/badgeEvaluator');

beforeAll(async () => { await connect(); });
afterAll(async () => { await close(); });
afterEach(async () => { await clear(); });

test('evaluateBadgesForUser awards action_count_total and unique_action_types', async () => {
  await Action.insertMany([
    { name: 'Recycle plastic', category: 'Recycling', score: 10, type: 'repeatable' },
    { name: 'Bike to work', category: 'Transport', score: 30, type: 'repeatable' }
  ]);

  await Badge.insertMany([
    { id: 'B-COUNT-1', name: 'First Steps', description: '', category: 'Special Achievements', criteria: { type: 'action_count_total', threshold: 1 } },
    { id: 'B-UNIQUE-2', name: 'Variety', description: '', category: 'Special Achievements', criteria: { type: 'unique_action_types', threshold: 2 } },
  ]);

  const user = new User({ username: 'eva', email: 'e@t.com', passwordHash: 'x', totalPoints: 0, actions: [], badges: [] });
  user.actions.push({ actionName: 'Recycle plastic', score: 10, date: new Date() });
  user.actions.push({ actionName: 'Bike to work', score: 30, date: new Date() });
  await user.save();

  const toAward = await evaluateBadgesForUser(user);
  const ids = toAward.map(b => b.id);
  expect(ids).toContain('B-COUNT-1');
  expect(ids).toContain('B-UNIQUE-2');
});
