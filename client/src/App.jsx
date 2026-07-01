import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [serverOnline, setServerOnline] = useState(false);
  const [serverChecking, setServerChecking] = useState(true);

  // Auth states
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const [usersList, setUsersList] = useState([]);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user'
  });

  // Notifications
  const [alert, setAlert] = useState(null);

  // // Ping backend health
  // const checkServerStatus = async () => {
  //   try {
  //     const res = await fetch(`${API_BASE_URL}/health`);
  //     if (res.ok) {
  //       setServerOnline(true);
  //     } else {
  //       setServerOnline(false);
  //     }
  //   } catch (err) {
  //     setServerOnline(false);
  //   } finally {
  //     setServerChecking(false);
  //   }
  // };

  // useEffect(() => {
  //   checkServerStatus();
  //   const interval = setInterval(checkServerStatus, 8000);
  //   return () => clearInterval(interval);
  // }, []);

  // Fetch admin user list
  const fetchAllUsers = async (authToken) => {
    try {
      const res = await fetch(`${API_BASE_URL}/users`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      const data = await res.json();
      if (data.success) {
        setUsersList(data.data);
      } else {
        showAlert('error', data.message || 'Failed to fetch user list');
      }
    } catch (err) {
      showAlert('error', 'Could not load users list. Ensure database is running.');
    }
  };

  useEffect(() => {
    if (user && user.role === 'admin' && token) {
      fetchAllUsers(token);
    }
  }, [user, token]);

  const showAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 5000);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // if (!serverOnline) {
    //   showAlert('error', 'Backend Server is offline. Please start Node Server first.');
    //   return;
    // }

    const endpoint = isLogin ? '/users/login' : '/users/register';
    const payload = isLogin
      ? { email: formData.email, password: formData.password }
      : { name: formData.name, email: formData.email, password: formData.password, role: formData.role };

    try {
      const res = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (data.success) {
        showAlert('success', data.message);
        if (isLogin) {
          const userToken = data.token;
          const userData = data.data;

          setToken(userToken);
          setUser(userData);
          localStorage.setItem('token', userToken);
          localStorage.setItem('user', JSON.stringify(userData));
        } else {
          setIsLogin(true);
          setFormData({ name: '', email: '', password: '', role: 'user' });
        }
      } else {
        showAlert('error', data.message || 'Authentication failed');
      }
    } catch (err) {
      showAlert('error', 'Connection lost or Mongo connection error on server.');
    }
  };

  const handleLogout = () => {
    setToken('');
    setUser(null);
    setUsersList([]);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    showAlert('success', 'Logged out successfully');
  };

  return (
    <div className="app-container">
      {/* Dynamic Glowing Background Orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>

      <header>
        <div className="logo">
          <span>🛡️</span> AuthPortal
        </div>
        {/* <div className="server-status">
          <span className={`status-dot ${serverOnline ? 'online' : 'offline'}`}></span>
          <span>
            {serverChecking
              ? 'Checking Server...'
              : serverOnline
                ? 'Server Online'
                : 'Server Offline'}
          </span>
        </div> */}
      </header>

      {alert && (
        <div className={`alert alert-${alert.type}`}>
          {alert.type === 'success' ? '✨ ' : '⚠️ '}
          {alert.message}
        </div>
      )}

      <main className="auth-wrapper">
        {!user ? (
          /* Authentication Screen (Login / Register) */
          <div className="glass-card">
            <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
            <p className="subtitle">
              {isLogin
                ? 'Sign in to access your secure developer dashboard'
                : 'Register a new developer account with node backend'}
            </p>

            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <div className="input-container">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      required
                    />
                  </div>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <div className="input-container">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <div className="input-container">
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              {!isLogin && (
                <div className="form-group">
                  <label htmlFor="role">User Role</label>
                  <div className="input-container">
                    <select
                      id="role"
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                    >
                      <option value="user">Standard User</option>
                      <option value="admin">Administrator</option>
                    </select>
                  </div>
                </div>
              )}

              <button type="submit" className="btn">
                {isLogin ? 'Sign In' : 'Sign Up'}
              </button>
            </form>

            <p className="toggle-text">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <span onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? 'Create one here' : 'Sign in here'}
              </span>
            </p>
          </div>
        ) : (
          /* Logged In Dashboard Screen */
          <div className="glass-card dashboard-card">
            <h2>Developer Console</h2>
            <p className="subtitle">Full-stack state monitoring and user database</p>

            <div className="dashboard-grid">
              {/* User Profile Card */}
              <div className="user-profile-section">
                <div className="user-profile-summary">
                  <div className="avatar">
                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <h3>{user.name}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>{user.email}</p>
                  <span className="role-badge">{user.role}</span>
                </div>

                <div className="dashboard-stats">
                  <div className="stat-box">
                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Status</span>
                    <div className="stat-value" style={{ color: 'var(--success)' }}>Active</div>
                  </div>
                  <div className="stat-box">
                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Secure Token</span>
                    <div className="stat-value" style={{ fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      Bearer...
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="btn btn-secondary btn-danger"
                  style={{ marginTop: '25px', width: '100%' }}
                >
                  Logout Session
                </button>
              </div>

              {/* Data & Users Area */}
              <div className="dashboard-data-section">
                <h3 style={{ marginBottom: '15px', fontWeight: '600' }}>
                  {user.role === 'admin' ? 'Registered User Database' : 'Authorized Content'}
                </h3>

                {user.role === 'admin' ? (
                  usersList.length > 0 ? (
                    <div className="users-table-container">
                      <table>
                        <thead>
                          <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                          </tr>
                        </thead>
                        <tbody>
                          {usersList.map((usr) => (
                            <tr key={usr._id}>
                              <td>{usr.name}</td>
                              <td>{usr.email}</td>
                              <td>
                                <span className={`badge badge-${usr.role}`}>
                                  {usr.role}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div style={{ padding: '30px', textAlign: 'center', background: 'rgba(255,255,255,0.01)', border: '1px dashed var(--glass-border)', borderRadius: '12px', color: 'var(--text-secondary)' }}>
                      No other registered users found in MongoDB database.
                    </div>
                  )
                ) : (
                  <div style={{ padding: '30px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--glass-border)', borderRadius: '16px' }}>
                    <p style={{ lineHeight: '1.6', fontSize: '15px' }}>
                      Welcome! You are currently logged in as a <strong>Standard User</strong>.
                      To view the full user list database, log out and create/register an account with the role set to <strong>Administrator</strong>.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
