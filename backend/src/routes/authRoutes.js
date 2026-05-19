const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');
const logActivity = require('../utils/activityLogger');

const router = express.Router();

const createToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password || password.length < 6) {
      return res.status(400).json({ message: 'Name, valid email and password of at least 6 characters are required.' });
    }

    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: 'Email is already registered.' });

    const user = await User.create({ name, email, password });
    await logActivity({ req, user, action: 'REGISTER', entity: 'User', entityId: user._id, details: 'New account created' });

    res.status(201).json({
      user: user.toSafeObject(),
      token: createToken(user._id)
    });
  } catch (error) {
    res.status(500).json({ message: 'Registration failed.', error: error.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    if (user.status !== 'active') {
      return res.status(403).json({ message: 'Account has been disabled.' });
    }

    await logActivity({ req, user, action: 'LOGIN', entity: 'User', entityId: user._id, details: 'User logged in' });

    res.json({
      user: user.toSafeObject(),
      token: createToken(user._id)
    });
  } catch (error) {
    res.status(500).json({ message: 'Login failed.', error: error.message });
  }
});

router.post('/logout', protect, async (req, res) => {
  await logActivity({ req, user: req.user, action: 'LOGOUT', entity: 'User', entityId: req.user._id, details: 'User logged out' });
  res.json({ message: 'Logged out.' });
});

router.get('/me', protect, async (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;
