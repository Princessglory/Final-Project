const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

// Get current user
router.get('/me', auth, async (req, res) => {
  res.json(req.user);
});

// Update user
router.put('/me', auth, async (req, res) => {
  const updates = req.body;
  delete updates.password; // don't allow password update here
  try {
    const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;