// src/Components/Client/Profile/Profile.tsx
import React, { useState } from 'react';
import '../ClientPortal.css';

const Profile: React.FC = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [isEditing, setIsEditing] = useState(false);

  const [profileData, setProfileData] = useState({
    personal: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@email.com',
      phone: '+1 (555) 123-4567',
      birthDate: '1990-05-15',
      emergencyContact: 'Jane Doe - +1 (555) 987-6543'
    },
    preferences: {
      classTypes: ['zumba', 'hiphop'],
      difficulty: 'intermediate',
      notifications: {
        email: true,
        sms: false,
        reminders: true
      }
    },
    membership: {
      plan: 'Premium Monthly',
      joinDate: '2024-01-15',
      renewalDate: '2024-02-15',
      status: 'active'
    }
  });

  const handleInputChange = (section: string, field: string, value: any) => {
    setProfileData(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value
      }
    }));
  };

  const handleSave = () => {
    setIsEditing(false);
    // In real app, save to API
    console.log('Saving profile:', profileData);
  };

  return (
    <div className="profile-page">
      <div className="page-header">
        <h1>My Profile</h1>
        <p>Manage your account information and preferences</p>
      </div>

      <div className="profile-layout">
        {/* Profile Sidebar */}
        <div className="profile-sidebar">
          <div className="profile-summary">
            <div className="avatar">
              {profileData.personal.firstName[0]}{profileData.personal.lastName[0]}
            </div>
            <h2>{profileData.personal.firstName} {profileData.personal.lastName}</h2>
            <p className="membership-tier">{profileData.membership.plan}</p>
            <p className="member-since">Member since {new Date(profileData.membership.joinDate).getFullYear()}</p>
          </div>

          <nav className="profile-nav">
            <button 
              className={`nav-item ${activeTab === 'personal' ? 'active' : ''}`}
              onClick={() => setActiveTab('personal')}
            >
              <span className="nav-icon">👤</span>
              <span className="nav-text">Personal Info</span>
            </button>
            <button 
              className={`nav-item ${activeTab === 'preferences' ? 'active' : ''}`}
              onClick={() => setActiveTab('preferences')}
            >
              <span className="nav-icon">⚙️</span>
              <span className="nav-text">Preferences</span>
            </button>
            <button 
              className={`nav-item ${activeTab === 'membership' ? 'active' : ''}`}
              onClick={() => setActiveTab('membership')}
            >
              <span className="nav-icon">💳</span>
              <span className="nav-text">Membership</span>
            </button>
            <button 
              className={`nav-item ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              <span className="nav-icon">🔒</span>
              <span className="nav-text">Security</span>
            </button>
          </nav>
        </div>

        {/* Profile Content */}
        <div className="profile-content">
          {activeTab === 'personal' && (
            <div className="profile-section">
              <div className="section-header">
                <div className="section-title">
                  <h2>Personal Information</h2>
                  <p>Update your personal details and contact information</p>
                </div>
                <button 
                  className={`edit-btn ${isEditing ? 'save' : 'edit'}`}
                  onClick={isEditing ? handleSave : () => setIsEditing(true)}
                >
                  {isEditing ? 'Save Changes' : 'Edit Profile'}
                </button>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label>First Name</label>
                  <input
                    type="text"
                    value={profileData.personal.firstName}
                    onChange={(e) => handleInputChange('personal', 'firstName', e.target.value)}
                    disabled={!isEditing}
                    className={!isEditing ? 'disabled' : ''}
                  />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input
                    type="text"
                    value={profileData.personal.lastName}
                    onChange={(e) => handleInputChange('personal', 'lastName', e.target.value)}
                    disabled={!isEditing}
                    className={!isEditing ? 'disabled' : ''}
                  />
                </div>
                <div className="form-group full-width">
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={profileData.personal.email}
                    onChange={(e) => handleInputChange('personal', 'email', e.target.value)}
                    disabled={!isEditing}
                    className={!isEditing ? 'disabled' : ''}
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={profileData.personal.phone}
                    onChange={(e) => handleInputChange('personal', 'phone', e.target.value)}
                    disabled={!isEditing}
                    className={!isEditing ? 'disabled' : ''}
                  />
                </div>
                <div className="form-group">
                  <label>Date of Birth</label>
                  <input
                    type="date"
                    value={profileData.personal.birthDate}
                    onChange={(e) => handleInputChange('personal', 'birthDate', e.target.value)}
                    disabled={!isEditing}
                    className={!isEditing ? 'disabled' : ''}
                  />
                </div>
                <div className="form-group full-width">
                  <label>Emergency Contact</label>
                  <input
                    type="text"
                    value={profileData.personal.emergencyContact}
                    onChange={(e) => handleInputChange('personal', 'emergencyContact', e.target.value)}
                    disabled={!isEditing}
                    className={!isEditing ? 'disabled' : ''}
                    placeholder="Name - Phone Number"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div className="profile-section">
              <div className="section-header">
                <div className="section-title">
                  <h2>Class Preferences</h2>
                  <p>Customize your dance class experience</p>
                </div>
              </div>
              
              <div className="preferences-grid">
                <div className="preference-category">
                  <h3>Preferred Class Types</h3>
                  <div className="checkbox-group">
                    {['zumba', 'yoga', 'hiphop', 'contemporary', 'ballet', 'salsa'].map(type => (
                      <label key={type} className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={profileData.preferences.classTypes.includes(type)}
                          onChange={(e) => {
                            const updatedTypes = e.target.checked
                              ? [...profileData.preferences.classTypes, type]
                              : profileData.preferences.classTypes.filter(t => t !== type);
                            handleInputChange('preferences', 'classTypes', updatedTypes);
                          }}
                        />
                        <span className="checkmark"></span>
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="preference-category">
                  <h3>Difficulty Level</h3>
                  <div className="radio-group">
                    {['beginner', 'intermediate', 'advanced'].map(level => (
                      <label key={level} className="radio-label">
                        <input
                          type="radio"
                          name="difficulty"
                          value={level}
                          checked={profileData.preferences.difficulty === level}
                          onChange={(e) => handleInputChange('preferences', 'difficulty', e.target.value)}
                        />
                        <span className="radiomark"></span>
                        {level.charAt(0).toUpperCase() + level.slice(1)}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'membership' && (
            <div className="profile-section">
              <div className="section-header">
                <div className="section-title">
                  <h2>Membership Details</h2>
                  <p>Manage your subscription and billing</p>
                </div>
                <span className={`status-badge status-${profileData.membership.status}`}>
                  {profileData.membership.status.charAt(0).toUpperCase() + profileData.membership.status.slice(1)}
                </span>
              </div>

              <div className="membership-info">
                <div className="info-card">
                  <div className="info-icon">🎯</div>
                  <h3>Current Plan</h3>
                  <p className="plan-name">{profileData.membership.plan}</p>
                  <p className="info-description">Active subscription</p>
                </div>
                <div className="info-card">
                  <div className="info-icon">📅</div>
                  <h3>Member Since</h3>
                  <p>{new Date(profileData.membership.joinDate).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</p>
                </div>
                <div className="info-card">
                  <div className="info-icon">🔄</div>
                  <h3>Next Renewal</h3>
                  <p>{new Date(profileData.membership.renewalDate).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</p>
                </div>
              </div>

              <div className="membership-actions">
                <button className="btn btn-primary">Upgrade Plan</button>
                <button className="btn btn-secondary">View Billing History</button>
                <button className="btn btn-outline">Cancel Membership</button>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="profile-section">
              <div className="section-header">
                <div className="section-title">
                  <h2>Security Settings</h2>
                  <p>Keep your account secure and protected</p>
                </div>
              </div>

              <div className="security-actions">
                <button className="security-btn">
                  <span className="btn-icon">🔑</span>
                  <div className="btn-content">
                    <span className="btn-title">Change Password</span>
                    <span className="btn-description">Update your password regularly</span>
                  </div>
                  <span className="btn-arrow">→</span>
                </button>
                <button className="security-btn">
                  <span className="btn-icon">📧</span>
                  <div className="btn-content">
                    <span className="btn-title">Update Email</span>
                    <span className="btn-description">Change your email address</span>
                  </div>
                  <span className="btn-arrow">→</span>
                </button>
                <button className="security-btn">
                  <span className="btn-icon">📱</span>
                  <div className="btn-content">
                    <span className="btn-title">Two-Factor Authentication</span>
                    <span className="btn-description">Add an extra layer of security</span>
                  </div>
                  <span className="btn-arrow">→</span>
                </button>
                <button className="security-btn">
                  <span className="btn-icon">👥</span>
                  <div className="btn-content">
                    <span className="btn-title">Connected Devices</span>
                    <span className="btn-description">Manage your logged-in devices</span>
                  </div>
                  <span className="btn-arrow">→</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;