const express = require('express');
const Budget = require('../models/Budget');
const logActivity = require('../utils/activityLogger');

const router = express.Router();

router.get('/', async (req, res) => {
  const budgets = await Budget.find({ user: req.user._id }).sort({ month: -1, category: 1 });
  res.json(budgets);
});

router.post('/', async (req, res) => {
  try {
    const { month, category, limit } = req.body;
    if (!month || !category || limit === undefined) {
      return res.status(400).json({ message: 'Month, category and limit are required.' });
    }

    const budget = await Budget.create({ user: req.user._id, month, category, limit });
    await logActivity({ req, user: req.user, action: 'CREATE', entity: 'Budget', entityId: budget._id, details: `${month} ${category}` });
    res.status(201).json(budget);
  } catch (error) {
    res.status(500).json({ message: 'Could not create budget. Avoid duplicate month/category budgets.', error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const budget = await Budget.findOne({ _id: req.params.id, user: req.user._id });
    if (!budget) return res.status(404).json({ message: 'Budget not found.' });

    ['month', 'category', 'limit'].forEach((field) => {
      if (req.body[field] !== undefined) budget[field] = req.body[field];
    });

    await budget.save();
    await logActivity({ req, user: req.user, action: 'UPDATE', entity: 'Budget', entityId: budget._id, details: `${budget.month} ${budget.category}` });
    res.json(budget);
  } catch (error) {
    res.status(500).json({ message: 'Could not update budget.', error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const budget = await Budget.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!budget) return res.status(404).json({ message: 'Budget not found.' });

    await logActivity({ req, user: req.user, action: 'DELETE', entity: 'Budget', entityId: budget._id, details: `${budget.month} ${budget.category}` });
    res.json({ message: 'Budget deleted.' });
  } catch (error) {
    res.status(500).json({ message: 'Could not delete budget.', error: error.message });
  }
});

module.exports = router;
