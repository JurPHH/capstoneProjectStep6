const express = require('express');
const cors = require('cors');

function safeRequire(p) {
  try { return require(p); } catch { return null; }
}

function buildApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  // Try common route locations; edit these lines if your structure differs.
  const authRoutes = safeRequire('../../routes/auth') || safeRequire('../../auth');
  const actionsRoutes = safeRequire('../../routes/actions') || safeRequire('../../actions');
  const badgesRoutes = safeRequire('../../routes/badges') || safeRequire('../../badges');
  const leaderboardRoutes = safeRequire('../../routes/leaderboard') || safeRequire('../../leaderboard');
  const usersRoutes = safeRequire('../../routes/users') || safeRequire('../../users');

  if (!authRoutes || !actionsRoutes || !badgesRoutes || !leaderboardRoutes || !usersRoutes) {
    throw new Error('Could not load one or more route modules. Adjust require paths in tests/setup/testApp.js');
  }

  app.use('/api/auth', authRoutes);
  app.use('/api/actions', actionsRoutes);
  app.use('/api/badges', badgesRoutes);
  app.use('/api/leaderboard', leaderboardRoutes);
  app.use('/api/users', usersRoutes);

  app.get('/health', (_req, res) => res.json({ ok: true }));
  return app;
}

module.exports = { buildApp };
