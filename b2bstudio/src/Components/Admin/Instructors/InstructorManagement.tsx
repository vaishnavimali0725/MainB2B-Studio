// src/Components/Admin/InstructorManagement.tsx
import React, { useState } from 'react';
import './InstructorManagement.css';

const InstructorManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const instructors = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah@beattobeat.com',
      specialty: ['Hip Hop', 'Contemporary'],
      experience: '8 years',
      rating: 4.9,
      students: 245,
      status: 'active',
      avatar: '👩‍💃',
      joinDate: '2022-03-15',
      classes: 12
    },
    {
      id: 2,
      name: 'Marcus Chen',
      email: 'marcus@beattobeat.com',
      specialty: ['Ballet', 'Jazz'],
      experience: '12 years',
      rating: 4.8,
      students: 189,
      status: 'active',
      avatar: '👨‍🎓',
      joinDate: '2021-08-22',
      classes: 8
    },
    {
      id: 3,
      name: 'Elena Rodriguez',
      email: 'elena@beattobeat.com',
      specialty: ['Salsa', 'Bachata'],
      experience: '6 years',
      rating: 4.7,
      students: 167,
      status: 'active',
      avatar: '👩‍🦰',
      joinDate: '2023-01-10',
      classes: 6
    },
    {
      id: 4,
      name: 'David Kim',
      email: 'david@beattobeat.com',
      specialty: ['Breakdance', 'Urban'],
      experience: '5 years',
      rating: 4.6,
      students: 134,
      status: 'on-leave',
      avatar: '👨‍🦱',
      joinDate: '2022-11-05',
      classes: 4
    },
    {
      id: 5,
      name: 'Lisa Wang',
      email: 'lisa@beattobeat.com',
      specialty: ['K-Pop', 'Modern'],
      experience: '4 years',
      rating: 4.5,
      students: 98,
      status: 'active',
      avatar: '👩‍🎤',
      joinDate: '2023-03-20',
      classes: 5
    }
  ];

  const stats = {
    total: instructors.length,
    active: instructors.filter(i => i.status === 'active').length,
    onLeave: instructors.filter(i => i.status === 'on-leave').length,
    averageRating: 4.7
  };

  const filteredInstructors = instructors.filter(instructor => {
    const matchesSearch = instructor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         instructor.specialty.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesTab = activeTab === 'all' || instructor.status === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className="instructor-management">
      {/* Header Section */}
      <div className="admin-header">
        <div className="header-content">
          <h1 className="header-title">Instructor Management</h1>
          <p className="header-subtitle">Manage your studio instructors efficiently</p>
          
          {/* Stats Overview */}
          <div className="stats-overview">
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-content">
                <div className="stat-number">{stats.total}</div>
                <div className="stat-label">Total Instructors</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">✅</div>
              <div className="stat-content">
                <div className="stat-number">{stats.active}</div>
                <div className="stat-label">Active</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🌴</div>
              <div className="stat-content">
                <div className="stat-number">{stats.onLeave}</div>
                <div className="stat-label">On Leave</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">⭐</div>
              <div className="stat-content">
                <div className="stat-number">{stats.averageRating}</div>
                <div className="stat-label">Avg Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls Section */}
      <div className="controls-section">
        <div className="search-box">
          <div className="search-icon">🔍</div>
          <input
            type="text"
            placeholder="Search instructors by name or specialty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="controls-right">
          <button className="btn-primary">
            <span className="btn-icon">➕</span>
            Add New Instructor
          </button>
          <button className="btn-secondary">
            <span className="btn-icon">📊</span>
            Generate Report
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        <button 
          className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          All Instructors
          <span className="tab-count">{instructors.length}</span>
        </button>
        <button 
          className={`tab-btn ${activeTab === 'active' ? 'active' : ''}`}
          onClick={() => setActiveTab('active')}
        >
          Active
          <span className="tab-count">{stats.active}</span>
        </button>
        <button 
          className={`tab-btn ${activeTab === 'on-leave' ? 'active' : ''}`}
          onClick={() => setActiveTab('on-leave')}
        >
          On Leave
          <span className="tab-count">{stats.onLeave}</span>
        </button>
      </div>

      {/* Instructors Grid */}
      <div className="instructors-grid">
        {filteredInstructors.map((instructor) => (
          <div key={instructor.id} className="instructor-card">
            {/* Card Header */}
            <div className="card-header">
              <div className="instructor-avatar">
                {instructor.avatar}
              </div>
              <div className="instructor-info">
                <h3 className="instructor-name">{instructor.name}</h3>
                <p className="instructor-email">{instructor.email}</p>
                <div className="status-badge">
                  <span className={`status-dot status-${instructor.status}`}></span>
                  {instructor.status === 'active' ? 'Active' : 'On Leave'}
                </div>
              </div>
              <div className="rating">
                <span className="rating-star">⭐</span>
                <span className="rating-value">{instructor.rating}</span>
              </div>
            </div>

            {/* Specialties */}
            <div className="specialties-section">
              <h4>Specialties</h4>
              <div className="specialties-list">
                {instructor.specialty.map((spec, index) => (
                  <span key={index} className="specialty-tag">{spec}</span>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="instructor-stats">
              <div className="stat-item">
                <div className="stat-value">{instructor.experience}</div>
                <div className="stat-label">Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{instructor.students}</div>
                <div className="stat-label">Students</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{instructor.classes}</div>
                <div className="stat-label">Classes/Week</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button className="btn-outline">
                <span className="btn-icon">👁️</span>
                View Profile
              </button>
              <button className="btn-outline">
                <span className="btn-icon">✏️</span>
                Edit
              </button>
              <button className="btn-outline">
                <span className="btn-icon">📅</span>
                Schedule
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredInstructors.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">👨‍🏫</div>
          <h3>No instructors found</h3>
          <p>Try adjusting your search or filters</p>
          <button className="btn-primary">
            <span className="btn-icon">➕</span>
            Add New Instructor
          </button>
        </div>
      )}
    </div>
  );
};

export default InstructorManagement;