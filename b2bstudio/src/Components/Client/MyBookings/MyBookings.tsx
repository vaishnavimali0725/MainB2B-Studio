// src/Components/Client/MyBookings/MyBookings.tsx
import React, { useState } from 'react';
import '../ClientPortal.css';

const MyBookings: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('upcoming');

  const bookings = [
    {
      id: 1,
      className: 'Zumba Fitness Party',
      instructor: 'Sarah Johnson',
      date: '2024-12-15',
      time: '18:00 - 19:00',
      duration: '60 mins',
      status: 'confirmed',
      type: 'upcoming',
      image: '💃',
      color: 'linear-gradient(135deg, #ec4899, #8b5cf6)'
    },
    {
      id: 2,
      className: 'Hip Hop Fundamentals',
      instructor: 'Mike Chen',
      date: '2024-12-16',
      time: '19:30 - 21:00',
      duration: '90 mins',
      status: 'confirmed',
      type: 'upcoming',
      image: '🕺',
      color: 'linear-gradient(135deg, #3b82f6, #1d4ed8)'
    },
    {
      id: 3,
      className: 'Vinyasa Flow Yoga',
      instructor: 'Priya Patel',
      date: '2024-12-10',
      time: '08:00 - 09:15',
      duration: '75 mins',
      status: 'completed',
      type: 'past',
      image: '🧘',
      color: 'linear-gradient(135deg, #10b981, #059669)'
    },
    {
      id: 4,
      className: 'Contemporary Dance',
      instructor: 'Alex Rodriguez',
      date: '2024-12-08',
      time: '17:00 - 18:30',
      duration: '90 mins',
      status: 'cancelled',
      type: 'past',
      image: '💫',
      color: 'linear-gradient(135deg, #6b7280, #4b5563)'
    },
    {
      id: 5,
      className: 'Bollywood Dance',
      instructor: 'Riya Sharma',
      date: '2024-12-20',
      time: '19:00 - 20:30',
      duration: '90 mins',
      status: 'confirmed',
      type: 'upcoming',
      image: '🎭',
      color: 'linear-gradient(135deg, #f59e0b, #d97706)'
    }
  ];

  const filteredBookings = bookings.filter(booking => 
    activeFilter === 'all' || booking.type === activeFilter
  );

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      confirmed: { class: 'status-confirmed', text: 'Confirmed', icon: '✅' },
      completed: { class: 'status-completed', text: 'Completed', icon: '🎉' },
      cancelled: { class: 'status-cancelled', text: 'Cancelled', icon: '❌' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig];
    return (
      <span className={`status-badge ${config.class}`}>
        <span className="status-icon">{config.icon}</span>
        {config.text}
      </span>
    );
  };

  const getTimeRemaining = (date: string, time: string) => {
    const classDateTime = new Date(`${date}T${time.split(' - ')[0]}`);
    const now = new Date();
    const diffMs = classDateTime.getTime() - now.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 0) return null;
    if (diffHours < 24) return `In ${diffHours}h`;
    if (diffHours < 168) return `In ${Math.floor(diffHours / 24)}d`;
    return 'Upcoming';
  };

  return (
    <div className="bookings-page">
      {/* Header with Stats */}
      <div className="bookings-header">
        <div className="header-content">
          <div className="header-text">
            <h1>My Bookings</h1>
            <p>Manage your class schedule and track your dance journey</p>
          </div>
          <div className="header-stats">
            <div className="stat-item-large">
              <div className="stat-number">{bookings.filter(b => b.type === 'upcoming').length}</div>
              <div className="stat-label">Upcoming</div>
            </div>
            <div className="stat-item-large">
              <div className="stat-number">{bookings.filter(b => b.status === 'completed').length}</div>
              <div className="stat-label">Completed</div>
            </div>
            <div className="stat-item-large">
              <div className="stat-number">{bookings.length}</div>
              <div className="stat-label">Total</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="filter-section">
        <div className="filter-tabs">
          <button 
            className={`filter-tab ${activeFilter === 'upcoming' ? 'active' : ''}`}
            onClick={() => setActiveFilter('upcoming')}
          >
            <span className="tab-icon">📅</span>
            Upcoming Classes
            <span className="tab-count">{bookings.filter(b => b.type === 'upcoming').length}</span>
          </button>
          <button 
            className={`filter-tab ${activeFilter === 'past' ? 'active' : ''}`}
            onClick={() => setActiveFilter('past')}
          >
            <span className="tab-icon">📝</span>
            Past Classes
            <span className="tab-count">{bookings.filter(b => b.type === 'past').length}</span>
          </button>
          <button 
            className={`filter-tab ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            <span className="tab-icon">📋</span>
            All Bookings
            <span className="tab-count">{bookings.length}</span>
          </button>
        </div>
      </div>

      {/* Bookings Grid */}
      <div className="bookings-container">
        {filteredBookings.length > 0 ? (
          <div className="bookings-grid">
            {filteredBookings.map(booking => {
              const timeRemaining = getTimeRemaining(booking.date, booking.time);
              
              return (
                <div key={booking.id} className="booking-card-enhanced">
                  {/* Card Header */}
                  <div 
                    className="booking-card-header"
                    style={{ background: booking.color }}
                  >
                    <div className="class-image">{booking.image}</div>
                    <div className="header-content">
                      <h3 className="class-title">{booking.className}</h3>
                      <div className="instructor-info">
                        <span className="instructor-icon">👤</span>
                        <span className="instructor-name">{booking.instructor}</span>
                      </div>
                    </div>
                    {getStatusBadge(booking.status)}
                  </div>

                  {/* Card Body */}
                  <div className="booking-card-body">
                    <div className="booking-details-grid">
                      <div className="detail-item">
                        <span className="detail-icon">📅</span>
                        <div className="detail-content">
                          <span className="detail-label">Date</span>
                          <span className="detail-value">
                            {new Date(booking.date).toLocaleDateString('en-US', { 
                              weekday: 'short', 
                              month: 'short', 
                              day: 'numeric' 
                            })}
                          </span>
                        </div>
                      </div>
                      
                      <div className="detail-item">
                        <span className="detail-icon">⏰</span>
                        <div className="detail-content">
                          <span className="detail-label">Time</span>
                          <span className="detail-value">{booking.time}</span>
                        </div>
                      </div>
                      
                      <div className="detail-item">
                        <span className="detail-icon">⏱️</span>
                        <div className="detail-content">
                          <span className="detail-label">Duration</span>
                          <span className="detail-value">{booking.duration}</span>
                        </div>
                      </div>
                    </div>

                    {/* Time Remaining / Status Message */}
                    {timeRemaining && booking.status === 'confirmed' && (
                      <div className="time-remaining">
                        <span className="time-icon">⏳</span>
                        <span className="time-text">{timeRemaining}</span>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="booking-actions-enhanced">
                      {booking.status === 'confirmed' && (
                        <>
                          <button className="btn-primary-action">
                            <span className="btn-icon">🎵</span>
                            Join Class
                          </button>
                          <button className="btn-secondary-action">
                            <span className="btn-icon">🔄</span>
                            Reschedule
                          </button>
                          <button className="btn-danger-action">
                            <span className="btn-icon">❌</span>
                            Cancel
                          </button>
                        </>
                      )}
                      {booking.status === 'completed' && (
                        <>
                          <button className="btn-primary-action">
                            <span className="btn-icon">⭐</span>
                            Leave Review
                          </button>
                          <button className="btn-secondary-action">
                            <span className="btn-icon">📥</span>
                            Download Certificate
                          </button>
                        </>
                      )}
                      {booking.status === 'cancelled' && (
                        <button className="btn-secondary-action">
                          <span className="btn-icon">📅</span>
                          Book Again
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="empty-bookings-state">
            <div className="empty-state-content">
              <div className="empty-icon">📋</div>
              <h3>No {activeFilter === 'upcoming' ? 'upcoming' : activeFilter === 'past' ? 'past' : ''} bookings</h3>
              <p>
                {activeFilter === 'upcoming' 
                  ? "You don't have any upcoming classes booked. Ready to dance?" 
                  : activeFilter === 'past'
                  ? "No past classes found. Your dance history will appear here."
                  : "No bookings found in your account."
                }
              </p>
              {activeFilter === 'upcoming' && (
                <button className="btn-primary-large">
                  <span className="btn-icon">➕</span>
                  Book Your First Class
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Quick Stats Footer */}
      <div className="bookings-footer-stats">
        <div className="footer-stat">
          <span className="footer-stat-number">{bookings.filter(b => b.status === 'completed').length}</span>
          <span className="footer-stat-label">Classes Completed</span>
        </div>
        <div className="footer-stat">
          <span className="footer-stat-number">
            {Math.round((bookings.filter(b => b.status === 'completed').length / bookings.length) * 100)}%
          </span>
          <span className="footer-stat-label">Attendance Rate</span>
        </div>
        <div className="footer-stat">
          <span className="footer-stat-number">
            {bookings.reduce((total, booking) => {
              const duration = parseInt(booking.duration);
              return total + (isNaN(duration) ? 0 : duration);
            }, 0)}
          </span>
          <span className="footer-stat-label">Minutes Danced</span>
        </div>
      </div>
    </div>
  );
};

export default MyBookings;