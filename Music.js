const mongoose = require('mongoose');

const musicSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  artist: {
    type: String,
    required: true,
    trim: true
  },
  album: {
    type: String,
    trim: true
  },
  genre: {
    type: String,
    required: true,
    trim: true
  },
  year: {
    type: Number,
    min: 1900,
    max: new Date().getFullYear() + 1
  },
  duration: {
    type: Number, // in seconds
    min: 0
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 0
  },
  playCount: {
    type: Number,
    default: 0,
    min: 0
  },
  lastPlayed: {
    type: Date
  },
  isFavorite: {
    type: Boolean,
    default: false
  },
  tags: [{
    type: String,
    trim: true
  }],
  notes: {
    type: String,
    trim: true
  },
  coverArt: {
    type: String,
    default: ''
  },
  audioFile: {
    type: String,
    default: ''
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
musicSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for better search performance
musicSchema.index({ title: 'text', artist: 'text', album: 'text' });
musicSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Music', musicSchema);
