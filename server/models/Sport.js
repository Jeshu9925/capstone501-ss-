const mongoose = require('mongoose');

const sportSchema = mongoose.Schema({
  name: { type: String, required: true, unique: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
}, { timestamps: true });

const Sport = mongoose.model('Sport', sportSchema);
module.exports = Sport;