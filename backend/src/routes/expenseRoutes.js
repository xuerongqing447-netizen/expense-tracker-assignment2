const express = require('express');
const ExpenseItem = require('../models/ExpenseItem');
const logActivity = require('../utils/activityLogger');

const router = express.Router();

router.get('/', async (req, res) => {
  const expenses = await ExpenseItem.find({ user: req.user._id }).sort({ date: -1, createdAt: -1 });
  res.json(expenses);
});

router.post('/', async (req, res) => {
  try {
    const { title, category, amount, date, note } = req.body;
    if (!title || !category || amount === undefined || !date) {
      return res.status(400).json({ message: 'Title, category, amount and date are required.' });
    }
    if (Number(amount) < 0) {
      return res.status(400).json({ message: 'Amount cannot be negative.' });
    }

    const expense = await ExpenseItem.create({
      user: req.user._id,
      title,
      category,
      amount,
      date,
      note
    });

    await logActivity({ req, user: req.user, action: 'CREATE', entity: 'ExpenseItem', entityId: expense._id, details: title });
    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: 'Could not create expense.', error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const expense = await ExpenseItem.findOne({ _id: req.params.id, user: req.user._id });
    if (!expense) return res.status(404).json({ message: 'Expense not found.' });

    const fields = ['title', 'category', 'amount', 'date', 'note'];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) expense[field] = req.body[field];
    });

    if (expense.amount < 0) return res.status(400).json({ message: 'Amount cannot be negative.' });

    await expense.save();
    await logActivity({ req, user: req.user, action: 'UPDATE', entity: 'ExpenseItem', entityId: expense._id, details: expense.title });
    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: 'Could not update expense.', error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const expense = await ExpenseItem.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!expense) return res.status(404).json({ message: 'Expense not found.' });

    await logActivity({ req, user: req.user, action: 'DELETE', entity: 'ExpenseItem', entityId: expense._id, details: expense.title });
    res.json({ message: 'Expense deleted.' });
  } catch (error) {
    res.status(500).json({ message: 'Could not delete expense.', error: error.message });
  }
});

module.exports = router;
