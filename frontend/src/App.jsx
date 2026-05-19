import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Expenses from './pages/Expenses.jsx';
import Budgets from './pages/Budgets.jsx';
import Admin from './pages/Admin.jsx';

export default function App() {
  const storedUser = localStorage.getItem('user');
  const [user, setUser] = useState(storedUser ? JSON.parse(storedUser) : null);

  return (
    <>
      <Navbar user={user} setUser={setUser} />
      <main className="container">
        <Routes>
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register setUser={setUser} />} />
          <Route path="/" element={<ProtectedRoute user={user}><Dashboard /></ProtectedRoute>} />
          <Route path="/expenses" element={<ProtectedRoute user={user}><Expenses /></ProtectedRoute>} />
          <Route path="/budgets" element={<ProtectedRoute user={user}><Budgets /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute user={user} adminOnly><Admin /></ProtectedRoute>} />
        </Routes>
      </main>
    </>
  );
}
