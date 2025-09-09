const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', [
  auth,
  body('username').optional().isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
  body('email').optional().isEmail().withMessage('Please provide a valid email')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, email, favoriteGenres, profilePicture } = req.body;
    const updateData = {};

    if (username) updateData.username = username;
    if (email) updateData.email = email;
    if (favoriteGenres) updateData.favoriteGenres = favoriteGenres;
    if (profilePicture !== undefined) updateData.profilePicture = profilePicture;

    const user = await User.findByIdAndUpdate(
      req.userId,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    res.json(user);
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/stats
// @desc    Get user statistics
// @access  Private
router.get('/stats', auth, async (req, res) => {
  try {
    const Music = require('../models/Music');
    
    const totalTracks = await Music.countDocuments({ user: req.userId });
    const favoriteTracks = await Music.countDocuments({ user: req.userId, isFavorite: true });
    
    const genreCount = await Music.distinct('genre', { user: req.userId });
    const artistCount = await Music.distinct('artist', { user: req.userId });
    
    const totalPlayTime = await Music.aggregate([
      { $match: { user: req.userId } },
      { $group: { _id: null, total: { $sum: { $multiply: ['$duration', '$playCount'] } } } }
    ]);

    res.json({
      totalTracks,
      favoriteTracks,
      uniqueGenres: genreCount.length,
      uniqueArtists: artistCount.length,
      totalPlayTime: totalPlayTime[0]?.total || 0
    });
  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
