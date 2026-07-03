const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  category: { type: String, enum: ['Tech', 'Cultural', 'Sports', 'Workshop', 'Fest'], default: 'Tech' },
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  venue: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  capacity: { type: Number, required: true, default: 100 },
  bannerColor: { type: String, default: () => ['#FF6B9D','#6C5CE7','#00D9C0','#FFB800','#FF8C42','#4ECDC4'][Math.floor(Math.random()*6)] },
  status: { type: String, enum: ['upcoming', 'live', 'completed', 'cancelled'], default: 'upcoming' }
}, { timestamps: true });

module.exports = mongoose.model('Event', EventSchema);
