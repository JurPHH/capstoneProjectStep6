const Badge = require('../models/Badge');
const Action = require('../models/Action');

async function computeUserStats(user) {
  const stats = {};
  stats.totalActions = (user.actions || []).length;
  stats.actionCounts = {};
  for(const a of user.actions) {
    const name = (a.actionName || '').toLowerCase();
    stats.actionCounts[name] = (stats.actionCounts[name] || 0) + 1;
  }
  stats.uniqueActionNames = new Set(Object.keys(stats.actionCounts));
  const dates = new Set((user.actions || []).map(a => {
    const d = new Date(a.date);
    return d.toISOString().slice(0,10);
  }));
  let streak = 0;
  const today = new Date();
  let cursor = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
  while(true) {
    const key = cursor.toISOString().slice(0,10);
    if(dates.has(key)) {
      streak += 1;
      cursor.setUTCDate(cursor.getUTCDate() - 1);
    } else break;
  }
  stats.streakDays = streak;
  const actions = await Action.find({}).select('name');
  stats.availableActionNames = actions.map(a => a.name.toLowerCase());
  return stats;
}

async function evaluateBadgesForUser(user) {
  const allBadges = await Badge.find({});
  const stats = await computeUserStats(user);
  const toAward = [];
  for(const badge of allBadges) {
    const c = badge.criteria || {};
    const alreadyHas = (user.badges || []).includes(badge.id);
    if(alreadyHas) continue;
    try {
      if(c.type === 'action_count_total') {
        const th = Number(c.threshold || 0);
        if(stats.totalActions >= th) toAward.push(badge);
      } else if(c.type === 'streak_days') {
        const th = Number(c.threshold || 0);
        if(stats.streakDays >= th) toAward.push(badge);
      } else if(c.type === 'action_type_count') {
        const key = (c.action || '').toLowerCase();
        let userCount = 0;
        for(const nameLower of Object.keys(stats.actionCounts)) {
          if(nameLower.includes(key)) userCount += stats.actionCounts[nameLower];
        }
        const th = Number(c.threshold || 0);
        if(userCount >= th) toAward.push(badge);
      } else if(c.type === 'unique_action_types') {
        if(c.threshold === 'all') {
          const missing = stats.availableActionNames.filter(an => !stats.uniqueActionNames.has(an));
          if(missing.length === 0) toAward.push(badge);
        } else {
          const th = Number(c.threshold || 0);
          if(stats.uniqueActionNames.size >= th) toAward.push(badge);
        }
      }
    } catch(err) {
      console.error('Badge eval error for', badge.id, err);
    }
  }
  return toAward;
}

module.exports = { evaluateBadgesForUser };
