const express = require('express');
const { body, validationResult } = require('express-validator');
const Music = require('../models/Music');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/music
// @desc    Get all music for authenticated user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { page = 1, limit = 10, search, genre, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;
    
    const query = { user: req.userId };
    
    // Add search filter
    if (search) {
      query.$text = { $search: search };
    }
    
    // Add genre filter
    if (genre) {
      query.genre = genre;
    }
    
    // Sort options
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
    const music = await Music.find(query)
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('user', 'username');
    
    const total = await Music.countDocuments(query);
    
    res.json({
      music,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get music error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/music/:id
// @desc    Get single music track
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const music = await Music.findOne({ _id: req.params.id, user: req.userId });
    
    if (!music) {
      return res.status(404).json({ message: 'Music track not found' });
    }
    
    res.json(music);
  } catch (error) {
    console.error('Get music error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/music
// @desc    Add new music track
// @access  Private
router.post('/', [
  auth,
  body('title').notEmpty().withMessage('Title is required'),
  body('artist').notEmpty().withMessage('Artist is required'),
  body('genre').notEmpty().withMessage('Genre is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const musicData = {
      ...req.body,
      user: req.userId
    };

    const music = new Music(musicData);
    await music.save();

    res.status(201).json(music);
  } catch (error) {
    console.error('Add music error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/music/:id
// @desc    Update music track
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const music = await Music.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      req.body,
      { new: true, runValidators: true }
    );

    if (!music) {
      return res.status(404).json({ message: 'Music track not found' });
    }

    res.json(music);
  } catch (error) {
    console.error('Update music error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/music/:id
// @desc    Delete music track
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const music = await Music.findOneAndDelete({ _id: req.params.id, user: req.userId });

    if (!music) {
      return res.status(404).json({ message: 'Music track not found' });
    }

    res.json({ message: 'Music track deleted successfully' });
  } catch (error) {
    console.error('Delete music error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/music/:id/play
// @desc    Increment play count and update last played
// @access  Private
router.put('/:id/play', auth, async (req, res) => {
  try {
    const music = await Music.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { 
        $inc: { playCount: 1 },
        lastPlayed: new Date()
      },
      { new: true }
    );

    if (!music) {
      return res.status(404).json({ message: 'Music track not found' });
    }

    res.json(music);
  } catch (error) {
    console.error('Play music error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/music/stats/overview
// @desc    Get music statistics
// @access  Private
router.get('/stats/overview', auth, async (req, res) => {
  try {
    const totalTracks = await Music.countDocuments({ user: req.userId });
    const totalPlayTime = await Music.aggregate([
      { $match: { user: req.userId } },
      { $group: { _id: null, total: { $sum: { $multiply: ['$duration', '$playCount'] } } } }
    ]);
    
    const genreStats = await Music.aggregate([
      { $match: { user: req.userId } },
      { $group: { _id: '$genre', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    const recentTracks = await Music.find({ user: req.userId })
      .sort({ lastPlayed: -1 })
      .limit(5)
      .select('title artist lastPlayed');

    res.json({
      totalTracks,
      totalPlayTime: totalPlayTime[0]?.total || 0,
      genreStats,
      recentTracks
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
