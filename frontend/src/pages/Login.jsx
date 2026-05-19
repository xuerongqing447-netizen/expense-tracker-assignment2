import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Login({ setUser }) {
  const [form, setForm] = useState({ email: 'user@example.com', password: 'User123!' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/login', form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed.');
    }
  };

  return (
    <section className="auth-card">
      <h1>Login</h1>
      <p className="muted">Access your expense dashboard.</p>
      {error && <div className="error">{error}</div>}
      <form onSubmit={submit} className="form">
        <label>Email<input name="email" value={form.email} onChange={update} type="email" required /></label>
        <label>Password<input name="password" value={form.password} onChange={update} type="password" required /></label>
        <button className="primary-btn">Login</button>
      </form>
      <p className="muted">No account? <Link to="/register">Register here</Link>.</p>
      <p className="hint">Admin demo: admin@example.com / Admin123!</p>
    </section>
  );
}
