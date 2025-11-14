const express = require('express');
const auth = require('../middleware/auth');
const Request = require('../models/Request');

const router = express.Router();

// Create request
router.post('/', auth, async (req, res) => {
  const { wasteType, quantity, description, location, address } = req.body;
  try {
    const request = new Request({
      user: req.user.id,
      wasteType,
      quantity,
      description,
      location,
      address
    });
    await request.save();
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's requests
router.get('/my', auth, async (req, res) => {
  try {
    const requests = await Request.find({ user: req.user.id }).populate('assignedCollector', 'name email');
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all requests (for admin/collector)
router.get('/', auth, async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'collector') return res.status(403).json({ message: 'Access denied' });
  try {
    const requests = await Request.find().populate('user', 'name email').populate('assignedCollector', 'name email');
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;