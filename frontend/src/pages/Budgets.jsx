import React from 'react';
import { useEffect, useState } from 'react';
import api from '../services/api';

const emptyForm = { month: new Date().toISOString().slice(0, 7), category: 'Food', limit: '' };

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const { data } = await api.get('/budgets');
      setBudgets(data);
    } catch {
      setError('Could not load budgets.');
    }
  };

  useEffect(() => { load(); }, []);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const reset = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError('');
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingId) {
        const { data } = await api.put(`/budgets/${editingId}`, form);
        setBudgets(budgets.map((b) => b._id === editingId ? data : b));
      } else {
        const { data } = await api.post('/budgets', form);
        setBudgets([data, ...budgets]);
      }
      reset();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save budget.');
    }
  };

  const edit = (budget) => {
    setEditingId(budget._id);
    setForm({ month: budget.month, category: budget.category, limit: budget.limit });
  };

  const remove = async (id) => {
    if (!confirm('Delete this budget?')) return;
    await api.delete(`/budgets/${id}`);
    setBudgets(budgets.filter((b) => b._id !== id));
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Budgets</h1>
          <p className="muted">Plan monthly spending limits by category.</p>
        </div>
      </div>

      <div className="panel">
        <h2>{editingId ? 'Update Budget' : 'Add Budget'}</h2>
        {error && <div className="error">{error}</div>}
        <form onSubmit={submit} className="grid-form">
          <label>Month<input type="month" name="month" value={form.month} onChange={update} required /></label>
          <label>Category
            <select name="category" value={form.category} onChange={update}>
              <option>Food</option><option>Transport</option><option>Study</option><option>Rent</option><option>Entertainment</option><option>Other</option>
            </select>
          </label>
          <label>Limit<input type="number" min="0" step="0.01" name="limit" value={form.limit} onChange={update} required /></label>
          <div className="form-actions">
            <button className="primary-btn">{editingId ? 'Save Changes' : 'Add Budget'}</button>
            {editingId && <button type="button" onClick={reset} className="secondary-btn">Cancel</button>}
          </div>
        </form>
      </div>

      <div className="panel">
        <h2>Budget List</h2>
        <table>
          <thead><tr><th>Month</th><th>Category</th><th>Limit</th><th>Actions</th></tr></thead>
          <tbody>
            {budgets.map((budget) => (
              <tr key={budget._id}>
                <td>{budget.month}</td>
                <td>{budget.category}</td>
                <td>${Number(budget.limit).toFixed(2)}</td>
                <td className="actions">
                  <button onClick={() => edit(budget)} className="secondary-btn">Edit</button>
                  <button onClick={() => remove(budget._id)} className="danger-btn">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
