const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.get('/', async (req, res) => {
  const top = await User.find({}).sort({ totalPoints: -1 }).limit(50).select('username totalPoints badges');
  res.json(top);
});

module.exports = router;
