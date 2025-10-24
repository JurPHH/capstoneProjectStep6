const express = require('express');
const router = express.Router();
const Action = require('../models/Action');
const User = require('../models/User');
const mongoose = require('mongoose');
const auth = require('../middleware/auth');

// List repeatable actions
router.get('/repeatable', async (req, res) => {
  const actions = await Action.find({ type: 'repeatable' }).sort({ category: 1, name: 1 });
  res.json(actions);
});

// List one-time actions
router.get('/onetime', async (req, res) => {
  const actions = await Action.find({ type: 'onetime' }).sort({ category: 1, name: 1 });
  res.json(actions);
});

// Log an action (authenticated) and evaluate badges
router.post('/log', auth, async (req, res) => {
  try {
    const { actionId, actionName, score, type } = req.body;
    const user = req.user;
    if(!actionId && !actionName) return res.status(400).json({ error: 'Missing action info' });

    const log = { actionId: actionId ? new mongoose.Types.ObjectId(actionId) : null, actionName: actionName || '', score: Number(score) || 0, date: new Date(), type };
    user.actions.push(log);
    user.totalPoints = (user.totalPoints || 0) + Number(score || 0);
    await user.save();

    // evaluate badges
    const { evaluateBadgesForUser } = require('../utils/badgeEvaluator');
    const toAward = await evaluateBadgesForUser(user);
    const newBadges = [];
    for(const b of toAward) {
      if(!user.badges.includes(b.id)) {
        user.badges.push(b.id);
        newBadges.push({ id: b.id, name: b.name, description: b.description, category: b.category });
      }
    }
    if(newBadges.length > 0) await user.save();

    res.json({ ok: true, totalPoints: user.totalPoints, log, newBadges });
  } catch(err) {
    console.error(err); res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
