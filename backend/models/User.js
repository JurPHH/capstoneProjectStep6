const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ActionLogSchema = new Schema({
  actionId: { type: Schema.Types.ObjectId, ref: 'Action', default: null },
  actionName: String,
  score: Number,
  date: { type: Date, default: Date.now },
  type: { type: String, enum: ['repeatable','onetime'] }
});

const UserSchema = new Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  totalPoints: { type: Number, default: 0 },
  badges: [{ type: String }],
  actions: [ActionLogSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
