import React, { useEffect, useMemo, useState } from 'react';
import api from '../services/api';

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [expenseRes, budgetRes] = await Promise.all([
          api.get('/expenses'),
          api.get('/budgets')
        ]);
        setExpenses(expenseRes.data);
        setBudgets(budgetRes.data);
      } catch (err) {
        setError('Could not load dashboard data.');
      }
    };
    load();
  }, []);

  const stats = useMemo(() => {
    const totalExpense = expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
    const totalBudget = budgets.reduce((sum, item) => sum + Number(item.limit || 0), 0);
    return {
      totalExpense,
      totalBudget,
      remaining: totalBudget - totalExpense,
      count: expenses.length
    };
  }, [expenses, budgets]);

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">A live overview of expenses and budgets.</p>
        </div>
      </div>
      {error && <div className="error">{error}</div>}
      <div className="stats-grid">
        <div className="stat-card"><span>Total Expenses</span><strong>${stats.totalExpense.toFixed(2)}</strong></div>
        <div className="stat-card"><span>Expense Records</span><strong>{stats.count}</strong></div>
        <div className="stat-card"><span>Total Budget</span><strong>${stats.totalBudget.toFixed(2)}</strong></div>
        <div className="stat-card"><span>Remaining</span><strong>${stats.remaining.toFixed(2)}</strong></div>
      </div>
      <div className="panel">
        <h2>Recent Expenses</h2>
        <table>
          <thead><tr><th>Title</th><th>Category</th><th>Amount</th><th>Date</th></tr></thead>
          <tbody>
            {expenses.slice(0, 5).map((item) => (
              <tr key={item._id}>
                <td>{item.title}</td>
                <td>{item.category}</td>
                <td>${Number(item.amount).toFixed(2)}</td>
                <td>{new Date(item.date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
