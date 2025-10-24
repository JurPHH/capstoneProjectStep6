const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const BadgeSchema = new Schema({
  id: { type: String, required: true, unique: true },
  name: String,
  description: String,
  criteria: Schema.Types.Mixed,
  category: String
});

module.exports = mongoose.model('Badge', BadgeSchema);
