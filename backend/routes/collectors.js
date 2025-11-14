const express = require('express');
const auth = require('../middleware/auth');
const Collector = require('../models/Collector');

const router = express.Router();

// Get available collectors
router.get('/available', auth, async (req, res) => {
  try {
    const collectors = await Collector.find({ availability: true }).populate('user', 'name email phone location');
    res.json(collectors);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;