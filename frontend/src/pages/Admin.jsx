import React from 'react';
import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [activities, setActivities] = useState([]);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const [userRes, activityRes] = await Promise.all([
        api.get('/admin/users'),
        api.get('/admin/activities')
      ]);
      setUsers(userRes.data);
      setActivities(activityRes.data);
    } catch {
      setError('Could not load admin data.');
    }
  };

  useEffect(() => { load(); }, []);

  const updateUser = async (user, field, value) => {
    const { data } = await api.put(`/admin/users/${user._id}`, { [field]: value });
    setUsers(users.map((u) => u._id === user._id ? data : u));
  };

  const deleteUser = async (id) => {
    if (!confirm('Delete this user?')) return;
    await api.delete(`/admin/users/${id}`);
    setUsers(users.filter((u) => u._id !== id));
  };

  const deleteActivity = async (id) => {
    await api.delete(`/admin/activities/${id}`);
    setActivities(activities.filter((a) => a._id !== id));
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Admin Panel</h1>
          <p className="muted">Manage users and review activity logs.</p>
        </div>
      </div>
      {error && <div className="error">{error}</div>}

      <div className="panel">
        <h2>User Management</h2>
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <select value={user.role} onChange={(e) => updateUser(user, 'role', e.target.value)}>
                    <option value="user">user</option>
                    <option value="admin">admin</option>
                  </select>
                </td>
                <td>
                  <select value={user.status} onChange={(e) => updateUser(user, 'status', e.target.value)}>
                    <option value="active">active</option>
                    <option value="disabled">disabled</option>
                  </select>
                </td>
                <td><button onClick={() => deleteUser(user._id)} className="danger-btn">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="panel">
        <h2>User Activities</h2>
        <table>
          <thead><tr><th>User</th><th>Action</th><th>Entity</th><th>Details</th><th>Time</th><th></th></tr></thead>
          <tbody>
            {activities.map((activity) => (
              <tr key={activity._id}>
                <td>{activity.user?.email || 'Unknown'}</td>
                <td>{activity.action}</td>
                <td>{activity.entity}</td>
                <td>{activity.details}</td>
                <td>{new Date(activity.createdAt).toLocaleString()}</td>
                <td><button onClick={() => deleteActivity(activity._id)} className="danger-btn">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
