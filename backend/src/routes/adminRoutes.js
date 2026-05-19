const express = require('express');
const User = require('../models/User');
const UserActivity = require('../models/UserActivity');
const logActivity = require('../utils/activityLogger');

const router = express.Router();

router.get('/users', async (req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  res.json(users);
});

router.put('/users/:id', async (req, res) => {
  try {
    const { name, role, status } = req.body;
    const update = {};
    if (name) update.name = name;
    if (role && ['user', 'admin'].includes(role)) update.role = role;
    if (status && ['active', 'disabled'].includes(status)) update.status = status;

    const user = await User.findByIdAndUpdate(req.params.id, update, { new: true }).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found.' });

    await logActivity({ req, user: req.user, action: 'ADMIN_UPDATE', entity: 'User', entityId: user._id, details: `Updated ${user.email}` });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Could not update user.', error: error.message });
  }
});

router.delete('/users/:id', async (req, res) => {
  try {
    if (String(req.params.id) === String(req.user._id)) {
      return res.status(400).json({ message: 'Admin cannot delete their own account.' });
    }

    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found.' });

    await logActivity({ req, user: req.user, action: 'ADMIN_DELETE', entity: 'User', entityId: user._id, details: `Deleted ${user.email}` });
    res.json({ message: 'User deleted.' });
  } catch (error) {
    res.status(500).json({ message: 'Could not delete user.', error: error.message });
  }
});

router.get('/activities', async (req, res) => {
  const activities = await UserActivity.find().populate('user', 'name email role').sort({ createdAt: -1 }).limit(100);
  res.json(activities);
});

router.delete('/activities/:id', async (req, res) => {
  const activity = await UserActivity.findByIdAndDelete(req.params.id);
  if (!activity) return res.status(404).json({ message: 'Activity not found.' });

  await logActivity({ req, user: req.user, action: 'ADMIN_DELETE', entity: 'UserActivity', entityId: req.params.id, details: 'Deleted activity log' });
  res.json({ message: 'Activity deleted.' });
});

module.exports = router;
