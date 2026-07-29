const mongoose = require('mongoose');

const sessionSchema = mongoose.Schema({
  sport: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Sport' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
  venue: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  neededPlayers: { type: Number, default: 0 },
  joinedPlayers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  status: { type: String, enum: ['scheduled', 'cancelled', 'completed'], default: 'scheduled' },
  cancellationReason: { type: String },
}, { timestamps: true });

const Session = mongoose.model('Session', sessionSchema);
module.exports = Session;