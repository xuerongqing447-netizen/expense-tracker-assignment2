import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.warn('Logout activity could not be recorded.');
    }
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link className="brand" to="/">Expense Tracker Pro</Link>
      <div className="nav-links">
        {user ? (
          <>
            <Link to="/">Dashboard</Link>
            <Link to="/expenses">Expenses</Link>
            <Link to="/budgets">Budgets</Link>
            {user.role === 'admin' && <Link to="/admin">Admin</Link>}
            <span className="user-chip">{user.name} ({user.role})</span>
            <button onClick={logout} className="secondary-btn">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
