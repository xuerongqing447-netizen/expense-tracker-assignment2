require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const ExpenseItem = require('./models/ExpenseItem');
const Budget = require('./models/Budget');
const UserActivity = require('./models/UserActivity');

const seed = async () => {
  await connectDB();
  await User.deleteMany();
  await ExpenseItem.deleteMany();
  await Budget.deleteMany();
  await UserActivity.deleteMany();

  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'Admin123!',
    role: 'admin'
  });

  const user = await User.create({
    name: 'Demo User',
    email: 'user@example.com',
    password: 'User123!',
    role: 'user'
  });

  await ExpenseItem.create([
    { user: user._id, title: 'Groceries', category: 'Food', amount: 85.5, date: new Date(), note: 'Weekly supermarket shopping' },
    { user: user._id, title: 'Train ticket', category: 'Transport', amount: 18, date: new Date(), note: 'Trip to campus' },
    { user: user._id, title: 'Textbook', category: 'Study', amount: 45, date: new Date(), note: 'Course reading material' }
  ]);

  await Budget.create([
    { user: user._id, month: '2026-05', category: 'Food', limit: 450 },
    { user: user._id, month: '2026-05', category: 'Transport', limit: 180 }
  ]);

  await UserActivity.create([
    { user: admin._id, action: 'SEED', entity: 'System', details: 'Seed data created' },
    { user: user._id, action: 'CREATE', entity: 'ExpenseItem', details: 'Demo expenses created' }
  ]);

  console.log('Seed data inserted');
  console.log('Admin: admin@example.com / Admin123!');
  console.log('User: user@example.com / User123!');
  await mongoose.disconnect();
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
