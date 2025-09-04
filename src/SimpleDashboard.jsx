// src/SimpleDashboard.js
import React, { useState, useEffect } from 'react';
import './Dashboard.css';

const SimpleDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000); // Update every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, usersRes] = await Promise.all([
        fetch('http://localhost:3001/api/stats'),
        fetch('http://localhost:3001/api/users')
      ]);
      
      setStats(await statsRes.json());
      setUsers(await usersRes.json());
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="dashboard">
      <header className="header">
        <h1>🚀 Simple Dashboard</h1>
        <span className="live-indicator">● LIVE</span>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>👥 Users</h3>
          <div className="stat-value">{stats?.users}</div>
        </div>
        <div className="stat-card">
          <h3>💬 Messages</h3>
          <div className="stat-value">{stats?.messages}</div>
        </div>
        <div className="stat-card">
          <h3>🖥️ Servers</h3>
          <div className="stat-value">{stats?.servers}</div>
        </div>
        <div className="stat-card">
          <h3>⏱️ Uptime</h3>
          <div className="stat-value">{stats?.uptime}</div>
        </div>
      </div>

      <div className="users-section">
        <h2>Recent Users</h2>
        <div className="users-list">
          {users.map(user => (
            <div key={user.id} className="user-item">
              <span className={`status ${user.status}`}></span>
              <span className="name">{user.name}</span>
              <span className="messages">{user.messages} msgs</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SimpleDashboard;
