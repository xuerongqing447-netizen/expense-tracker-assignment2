import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Register({ setUser }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/register', form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    }
  };

  return (
    <section className="auth-card">
      <h1>Create Account</h1>
      <p className="muted">Register to start tracking spending.</p>
      {error && <div className="error">{error}</div>}
      <form onSubmit={submit} className="form">
        <label>Name<input name="name" value={form.name} onChange={update} required /></label>
        <label>Email<input name="email" value={form.email} onChange={update} type="email" required /></label>
        <label>Password<input name="password" value={form.password} onChange={update} type="password" minLength="6" required /></label>
        <button className="primary-btn">Register</button>
      </form>
      <p className="muted">Already have an account? <Link to="/login">Login</Link>.</p>
    </section>
  );
}
