// src/Components/Client/BookClass/BookClass.tsx
import React, { useState } from 'react';
import '../ClientPortal.css';

const BookClass: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedCategory, setSelectedCategory] = useState('all');

  const classCategories = [
    { id: 'all', name: 'All Classes' },
    { id: 'zumba', name: 'Zumba' },
    { id: 'yoga', name: 'Yoga' },
    { id: 'hiphop', name: 'Hip Hop' },
    { id: 'contemporary', name: 'Contemporary' }
  ];

  const availableClasses = [
    {
      id: 1,
      name: 'Zumba Fitness Party',
      instructor: 'Sarah Johnson',
      duration: '60 mins',
      difficulty: 'Beginner',
      category: 'zumba',
      date: '2024-12-15',
      time: '18:00',
      spotsAvailable: 5,
      price: 1,
      description: 'High-energy dance fitness party with Latin rhythms'
    },
    {
      id: 2,
      name: 'Vinyasa Flow Yoga',
      instructor: 'Priya Patel',
      duration: '75 mins',
      difficulty: 'Intermediate',
      category: 'yoga',
      date: '2024-12-15',
      time: '08:00',
      spotsAvailable: 8,
      price: 1,
      description: 'Fluid yoga sequence connecting breath with movement'
    },
    {
      id: 3,
      name: 'Hip Hop Fundamentals',
      instructor: 'Mike Chen',
      duration: '90 mins',
      difficulty: 'Beginner',
      category: 'hiphop',
      date: '2024-12-16',
      time: '19:30',
      spotsAvailable: 3,
      price: 1,
      description: 'Learn basic hip hop moves and choreography'
    }
  ];

  const filteredClasses = availableClasses.filter(cls => 
    selectedCategory === 'all' || cls.category === selectedCategory
  );

  return (
    <div className="book-class-page">
      <div className="page-header">
        <h1>Book a Class</h1>
        <p>Find and book your perfect dance session</p>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="category-filters">
          {classCategories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="date-filter">
          <label>Select Date:</label>
          <input
            type="date"
            value={selectedDate.toISOString().split('T')[0]}
            onChange={(e) => setSelectedDate(new Date(e.target.value))}
            className="date-input"
          />
        </div>
      </div>

      {/* Classes Grid */}
      <div className="classes-grid">
        {filteredClasses.map(cls => (
          <div key={cls.id} className="class-card-book">
            <div className="class-header">
              <h3>{cls.name}</h3>
              <span className="class-difficulty">{cls.difficulty}</span>
            </div>
            
            <div className="class-details">
              <div className="detail-item">
                <span className="detail-icon">👤</span>
                <span>{cls.instructor}</span>
              </div>
              <div className="detail-item">
                <span className="detail-icon">⏱️</span>
                <span>{cls.duration}</span>
              </div>
              <div className="detail-item">
                <span className="detail-icon">📅</span>
                <span>{new Date(cls.date).toLocaleDateString()} at {cls.time}</span>
              </div>
              <div className="detail-item">
                <span className="detail-icon">👥</span>
                <span>{cls.spotsAvailable} spots left</span>
              </div>
            </div>

            <p className="class-description">{cls.description}</p>

            <div className="class-footer">
              <div className="class-price">
                <span className="price-credits">{cls.price} credit</span>
              </div>
              <button 
                className={`book-btn ${cls.spotsAvailable === 0 ? 'disabled' : ''}`}
                disabled={cls.spotsAvailable === 0}
              >
                {cls.spotsAvailable === 0 ? 'Full' : 'Book Now'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredClasses.length === 0 && (
        <div className="no-classes">
          <h3>No classes available</h3>
          <p>Try selecting a different date or category</p>
        </div>
      )}
    </div>
  );
};

export default BookClass;