const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

router.get('/me', auth, async (req, res) => {
  const user = req.user;
  res.json({ id: user._id, username: user.username, email: user.email, totalPoints: user.totalPoints, badges: user.badges, actions: user.actions });
});

router.get('/:id', async (req, res) => {
  const user = await require('../models/User').findById(req.params.id).select('-passwordHash');
  if(!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

module.exports = router;
