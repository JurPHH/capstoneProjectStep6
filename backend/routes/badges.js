const express = require('express');
const router = express.Router();
const Badge = require('../models/Badge');
const User = require('../models/User');
const auth = require('../middleware/auth');

router.get('/', async (req, res) => {
  const badges = await Badge.find({}).sort({ category: 1, name: 1 });
  res.json(badges);
});

router.post('/award', auth, async (req, res) => {
  const { badgeId, userId } = req.body;
  const targetId = userId || req.user._id;
  if(!badgeId) return res.status(400).json({ error: 'Missing badgeId' });
  const user = await User.findById(targetId);
  if(!user) return res.status(404).json({ error: 'User not found' });
  if(!user.badges.includes(badgeId)) {
    user.badges.push(badgeId);
    await user.save();
  }
  res.json({ ok: true, badges: user.badges });
});

module.exports = router;
