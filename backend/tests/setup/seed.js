const Action = require('../../models/Action');
const Badge = require('../../models/Badge');
const User = require('../../models/User');

async function seedBasic() {
  await Action.insertMany([
    { name: 'Recycle plastic', category: 'Recycling', score: 10, type: 'repeatable' },
    { name: 'Plant a tree', category: 'Nature', score: 100, type: 'onetime' },
    { name: 'Bike to work', category: 'Transport', score: 30, type: 'repeatable' },
  ]);

  await Badge.insertMany([
    { id: 'B-1', name: 'First Steps', description: 'Log your first action', category: 'Special Achievements', criteria: { type: 'action_count_total', threshold: 1 } },
    { id: 'B-2', name: 'Three Actions', description: 'Log 3 actions', category: 'Daily Habit Badges', criteria: { type: 'action_count_total', threshold: 3 } },
  ]);

  const bcrypt = require('bcryptjs');
  const salt = await bcrypt.genSalt(10);
  const pass = await bcrypt.hash('password', salt);
  const user = new User({ username: 'demo', email: 'demo@example.com', passwordHash: pass, totalPoints: 0, actions: [], badges: [] });
  await user.save();
  return { user };
}

module.exports = { seedBasic };
