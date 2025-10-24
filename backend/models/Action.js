const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ActionSchema = new Schema({
  name: { type: String, required: true },
  category: String,
  score: Number,
  type: { type: String, enum: ['repeatable','onetime'] }
});

module.exports = mongoose.model('Action', ActionSchema);
