// src/Components/Client/ClientDashboard.tsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './ClientPortal.css';
import BookClass from './BookClass/BookClass';
import MyBookings from './MyBookings/MyBookings';
import Packages from './Packages/Packages';
import Profile from './Profile/Profile';

const ClientDashboard: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');

  // Sync active tab with URL
  useEffect(() => {
    const path = location.pathname;
    if (path.includes('book-class')) setActiveTab('book-class');
    else if (path.includes('my-bookings')) setActiveTab('my-bookings');
    else if (path.includes('packages')) setActiveTab('packages');
    else if (path.includes('profile')) setActiveTab('profile');
    else setActiveTab('dashboard');
  }, [location.pathname]);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'dashboard') {
      navigate('/client/dashboard');
    } else {
      navigate(`/client/${tab}`);
    }
  };

  // Mock user data
  const userData = {
    name: 'John Doe',
    email: 'john.doe@email.com',
    membership: 'Premium Monthly',
    nextClass: 'Zumba - Today 6:00 PM',
    classesBooked: 12,
    creditsRemaining: 8,
    memberSince: 'Jan 2024'
  };

  const upcomingClasses = [
    { 
      id: 1, 
      name: 'Zumba Fitness', 
      date: 'Today', 
      time: '6:00 PM - 7:00 PM', 
      instructor: 'Sarah Johnson',
      status: 'confirmed'
    },
    { 
      id: 2, 
      name: 'Hip Hop Basics', 
      date: 'Tomorrow', 
      time: '7:30 PM - 8:30 PM', 
      instructor: 'Mike Chen',
      status: 'confirmed'
    },
    { 
      id: 3, 
      name: 'Yoga Flow', 
      date: 'Dec 15, 2024', 
      time: '8:00 AM - 9:00 AM', 
      instructor: 'Priya Patel',
      status: 'confirmed'
    }
  ];

  const recentActivities = [
    { id: 1, action: 'Class booked', details: 'Zumba Fitness', time: '2 hours ago' },
    { id: 2, action: 'Package purchased', details: '10-Class Pack', time: '1 day ago' },
    { id: 3, action: 'Class attended', details: 'Hip Hop Basics', time: '2 days ago' }
  ];

  return (
    <div className="client-portal">
      {/* Header */}
      <header className="client-header">
        <div className="header-content">
          <div className="brand-section">
            <Link to="/" className="brand-logo">
              <div className="logo-icon">B2B</div>
              <div className="brand-text">
                <h1>BeatToBeat Studio</h1>
                <p>Client Portal</p>
              </div>
            </Link>
          </div>
          <div className="user-section">
            <div className="user-info">
              <span className="welcome-text">Welcome, {userData.name}</span>
              <span className="membership-badge">{userData.membership}</span>
            </div>
            <div className="header-actions">
              <button className="notification-btn">
                <span className="notification-icon">🔔</span>
                <span className="notification-badge">3</span>
              </button>
              <button className="profile-btn">👤</button>
              <button className="logout-btn" onClick={() => navigate('/')}>Logout</button>
            </div>
          </div>
        </div>
      </header>

      <div className="client-layout">
        {/* Sidebar Navigation */}
        <nav className="client-sidebar">
          <div className="sidebar-menu">
            <button 
              className={`menu-item ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => handleTabChange('dashboard')}
            >
              <span className="menu-icon">📊</span>
              Dashboard
            </button>
            <button 
              className={`menu-item ${activeTab === 'book-class' ? 'active' : ''}`}
              onClick={() => handleTabChange('book-class')}
            >
              <span className="menu-icon">🗓️</span>
              Book Class
            </button>
            <button 
              className={`menu-item ${activeTab === 'my-bookings' ? 'active' : ''}`}
              onClick={() => handleTabChange('my-bookings')}
            >
              <span className="menu-icon">📋</span>
              My Bookings
            </button>
            <button 
              className={`menu-item ${activeTab === 'packages' ? 'active' : ''}`}
              onClick={() => handleTabChange('packages')}
            >
              <span className="menu-icon">💳</span>
              Packages
            </button>
            <button 
              className={`menu-item ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => handleTabChange('profile')}
            >
              <span className="menu-icon">👤</span>
              Profile
            </button>
          </div>

          {/* Quick Stats */}
          <div className="sidebar-stats">
            <div className="stat-item">
              <span className="stat-label">Credits</span>
              <span className="stat-value">{userData.creditsRemaining}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Booked</span>
              <span className="stat-value">{userData.classesBooked}</span>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="client-main">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div className="dashboard-content">
              <div className="welcome-banner">
                <h2>Welcome back, {userData.name}! 🎉</h2>
                <p>Ready for your next dance session? You have {userData.creditsRemaining} credits remaining.</p>
              </div>

              {/* Quick Actions */}
              <div className="quick-actions">
                <h3>Quick Actions</h3>
                <div className="actions-grid">
                  <button className="action-card" onClick={() => handleTabChange('book-class')}>
                    <span className="action-icon">➕</span>
                    <span className="action-text">Book Class</span>
                  </button>
                  <button className="action-card" onClick={() => handleTabChange('packages')}>
                    <span className="action-icon">💳</span>
                    <span className="action-text">Buy Credits</span>
                  </button>
                  <button className="action-card">
                    <span className="action-icon">👥</span>
                    <span className="action-text">Invite Friends</span>
                  </button>
                  <button className="action-card">
                    <span className="action-icon">📞</span>
                    <span className="action-text">Get Help</span>
                  </button>
                </div>
              </div>

              <div className="dashboard-grid">
                {/* Upcoming Classes */}
                <div className="dashboard-section">
                  <div className="section-header">
                    <h3>Upcoming Classes</h3>
                    <button className="view-all" onClick={() => handleTabChange('my-bookings')}>View All</button>
                  </div>
                  <div className="classes-list">
                    {upcomingClasses.map((classItem) => (
                      <div key={classItem.id} className="class-card">
                        <div className="class-badge">{classItem.status}</div>
                        <div className="class-info">
                          <h4>{classItem.name}</h4>
                          <p className="class-instructor">with {classItem.instructor}</p>
                          <p className="class-time">{classItem.date} • {classItem.time}</p>
                        </div>
                        <div className="class-actions">
                          <button className="btn-primary">Join Class</button>
                          <button className="btn-secondary">Cancel</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="dashboard-section">
                  <div className="section-header">
                    <h3>Recent Activity</h3>
                  </div>
                  <div className="activity-list">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="activity-item">
                        <div className="activity-icon">●</div>
                        <div className="activity-details">
                          <p className="activity-action">{activity.action}</p>
                          <p className="activity-desc">{activity.details}</p>
                        </div>
                        <span className="activity-time">{activity.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Use actual components for other tabs */}
          {activeTab === 'book-class' && <BookClass />}
          {activeTab === 'my-bookings' && <MyBookings />}
          {activeTab === 'packages' && <Packages />}
          {activeTab === 'profile' && <Profile />}
        </main>
      </div>
    </div>
  );
};

export default ClientDashboard;