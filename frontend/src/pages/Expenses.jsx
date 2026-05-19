import React, { useEffect, useMemo, useState } from 'react';
import api from '../services/api';

const emptyForm = { title: '', category: 'Food', amount: '', date: new Date().toISOString().slice(0, 10), note: '' };

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const { data } = await api.get('/expenses');
      setExpenses(data);
    } catch {
      setError('Could not load expenses.');
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return expenses.filter((item) =>
      [item.title, item.category, item.note, String(item.amount), new Date(item.date).toLocaleDateString()]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [expenses, search]);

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
        const { data } = await api.put(`/expenses/${editingId}`, form);
        setExpenses(expenses.map((item) => item._id === editingId ? data : item));
      } else {
        const { data } = await api.post('/expenses', form);
        setExpenses([data, ...expenses]);
      }
      reset();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save expense.');
    }
  };

  const edit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title,
      category: item.category,
      amount: item.amount,
      date: item.date.slice(0, 10),
      note: item.note || ''
    });
  };

  const remove = async (id) => {
    if (!confirm('Delete this expense?')) return;
    await api.delete(`/expenses/${id}`);
    setExpenses(expenses.filter((item) => item._id !== id));
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Expenses</h1>
          <p className="muted">Create, search, update and delete expense items.</p>
        </div>
      </div>

      <div className="panel">
        <h2>{editingId ? 'Update Expense' : 'Add Expense'}</h2>
        {error && <div className="error">{error}</div>}
        <form onSubmit={submit} className="grid-form">
          <label>Title<input name="title" value={form.title} onChange={update} required /></label>
          <label>Category
            <select name="category" value={form.category} onChange={update}>
              <option>Food</option><option>Transport</option><option>Study</option><option>Rent</option><option>Entertainment</option><option>Other</option>
            </select>
          </label>
          <label>Amount<input name="amount" value={form.amount} onChange={update} type="number" min="0" step="0.01" required /></label>
          <label>Date<input name="date" value={form.date} onChange={update} type="date" required /></label>
          <label className="wide">Note<input name="note" value={form.note} onChange={update} /></label>
          <div className="form-actions">
            <button className="primary-btn">{editingId ? 'Save Changes' : 'Add Expense'}</button>
            {editingId && <button type="button" onClick={reset} className="secondary-btn">Cancel</button>}
          </div>
        </form>
      </div>

      <div className="panel">
        <div className="toolbar">
          <h2>Expense List</h2>
          <input className="search" placeholder="Live search expenses..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <table>
          <thead><tr><th>Title</th><th>Category</th><th>Amount</th><th>Date</th><th>Note</th><th>Actions</th></tr></thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item._id}>
                <td>{item.title}</td>
                <td>{item.category}</td>
                <td>${Number(item.amount).toFixed(2)}</td>
                <td>{new Date(item.date).toLocaleDateString()}</td>
                <td>{item.note}</td>
                <td className="actions">
                  <button onClick={() => edit(item)} className="secondary-btn">Edit</button>
                  <button onClick={() => remove(item._id)} className="danger-btn">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="muted">No matching expenses.</p>}
      </div>
    </section>
  );
}
