const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const Action = require('./models/Action');
const Badge = require('./models/Badge');
const User = require('./models/User');
require('dotenv').config();

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/ecoecho';

async function main() {
  await mongoose.connect(MONGO);
  console.log('Connected to', MONGO);

  // Load actions file
  const actionsFile = path.join(__dirname, 'data', 'sustainableActionsRated.js');
  const content = fs.readFileSync(actionsFile, 'utf-8');
  eval(content + '\n module.exports = { repeatableSustainableActions, oneTimeSustainableActions };');
  const { repeatableSustainableActions, oneTimeSustainableActions } = module.exports;

  await Action.deleteMany({});
  const toInsert = [];
  for(const [cat, actions] of Object.entries(repeatableSustainableActions)) {
    for(const [name, score] of Object.entries(actions)) {
      toInsert.push({ name, category: cat, score, type: 'repeatable' });
    }
  }
  for(const [cat, actions] of Object.entries(oneTimeSustainableActions)) {
    for(const [name, score] of Object.entries(actions)) {
      toInsert.push({ name, category: cat, score, type: 'onetime' });
    }
  }
  await Action.insertMany(toInsert);
  console.log('Inserted', toInsert.length, 'actions');

  // Load badges JSON
  const badgesFile = path.join(__dirname, 'data', 'badges.json');
  const raw = fs.readFileSync(badgesFile, 'utf-8');
  const obj = JSON.parse(raw);
  await Badge.deleteMany({});
  const badgesToInsert = [];
  for(const group of obj.badges) {
    for(const b of group.items) {
      badgesToInsert.push({ id: b.id, name: b.name, description: b.description, criteria: b.criteria, category: group.category });
    }
  }
  await Badge.insertMany(badgesToInsert);
  console.log('Inserted', badgesToInsert.length, 'badges');

  // Create demo user
  await User.deleteMany({});
  const salt = await bcrypt.genSalt(10);
  const pass = await bcrypt.hash('password', salt);
  const demo = new User({ username: 'demo', email: 'demo@example.com', passwordHash: pass, totalPoints: 0 });
  await demo.save();
  console.log('Created demo user (email: demo@example.com, password: password)');
  process.exit(0);
}

main().catch(err => { console.error(err); process.exit(1); });
