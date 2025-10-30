// src/Components/Client/Packages/Packages.tsx
import React, { useState, useEffect } from 'react';
import '../ClientPortal.css';

const Packages: React.FC = () => {
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const packages = [
    {
      id: 1,
      name: 'Single Class',
      credits: 1,
      price: 20,
      originalPrice: 20,
      description: 'Perfect for trying out a new class',
      features: ['One class credit', 'Valid for 30 days', 'All class types', 'No commitment'],
      popular: false,
      type: 'single',
      icon: '🎯',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      id: 2,
      name: '5-Class Pack',
      credits: 5,
      price: 90,
      originalPrice: 100,
      description: 'Great for regular dancers',
      features: ['5 class credits', 'Save $10', 'Valid for 3 months', 'All class types', 'Flexible scheduling'],
      popular: false,
      type: 'pack',
      icon: '💃',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      id: 3,
      name: '10-Class Pack',
      credits: 10,
      price: 160,
      originalPrice: 200,
      description: 'Best value for frequent visitors',
      features: ['10 class credits', 'Save $40', 'Valid for 6 months', 'All class types', 'Priority booking', '1 free workshop'],
      popular: true,
      type: 'pack',
      icon: '⭐',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      id: 4,
      name: 'Unlimited Monthly',
      credits: 'Unlimited',
      price: 120,
      originalPrice: null,
      description: 'Unlimited access for dedicated dancers',
      features: ['Unlimited classes', 'All class types', 'Priority booking', '2 free guest passes', 'Discounts on workshops', 'Early access to events'],
      popular: false,
      type: 'subscription',
      icon: '🚀',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    },
    {
      id: 5,
      name: 'Premium Quarterly',
      credits: 'Unlimited',
      price: 300,
      originalPrice: 360,
      description: 'Maximum savings and benefits',
      features: ['Unlimited classes for 3 months', 'All premium classes', '4 free guest passes', '50% off workshops', 'Personal locker', 'VIP events access'],
      popular: false,
      type: 'subscription',
      icon: '👑',
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    }
  ];

  const filters = [
    { key: 'all', label: 'All Packages', icon: '🎁' },
    { key: 'pack', label: 'Class Packs', icon: '📦' },
    { key: 'subscription', label: 'Subscriptions', icon: '🔄' },
    { key: 'single', label: 'Single Classes', icon: '🎯' }
  ];

  const filteredPackages = activeFilter === 'all' 
    ? packages 
    : packages.filter(pkg => pkg.type === activeFilter);

  const handlePurchase = (pkg: any) => {
    setSelectedPackage(pkg.id);
    // Simulate payment processing
    setTimeout(() => {
      setSelectedPackage(null);
      // In real app, this would show success message
      console.log('Purchased package:', pkg);
    }, 2000);
  };

  const calculateSavings = (pkg: any) => {
    if (!pkg.originalPrice || pkg.originalPrice === pkg.price) return 0;
    const percent = ((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100;
    return Math.round(percent);
  };

  const calculatePricePerClass = (pkg: any) => {
    if (typeof pkg.credits === 'number' && pkg.credits > 0) {
      return (pkg.price / pkg.credits).toFixed(0);
    }
    return null;
  };

  return (
    <div className={`packages-page ${isVisible ? 'visible' : ''}`}>
      {/* Animated Background Elements */}
      <div className="floating-elements">
        <div className="floating-element element-1">💃</div>
        <div className="floating-element element-2">🕺</div>
        <div className="floating-element element-3">⭐</div>
        <div className="floating-element element-4">🎯</div>
      </div>

      <div className="page-header">
        <div className="header-content">
          <h1 className="header-title">
            <span className="title-text">Dance Packages</span>
            <span className="title-sparkle">✨</span>
          </h1>
          <p className="header-subtitle">Find your rhythm with packages designed for every dancer's journey</p>
          <div className="header-stats">
            <div className="stat">
              <span className="stat-number">500+</span>
              <span className="stat-label">Happy Dancers</span>
            </div>
            <div className="stat">
              <span className="stat-number">98%</span>
              <span className="stat-label">Satisfaction</span>
            </div>
            <div className="stat">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Current Credits Summary */}
      <div className="credits-summary">
        <div className="summary-card premium">
          <div className="card-sparkle">✨</div>
          <div className="summary-icon">🎫</div>
          <div className="summary-content">
            <h3>Available Credits</h3>
            <div className="credits-amount">8</div>
            <p>Expires in 45 days • <span className="highlight">Use them soon!</span></p>
          </div>
          <div className="progress-ring">
            <div className="progress-circle" style={{ '--progress': '60%' } as React.CSSProperties}></div>
          </div>
        </div>
        <div className="summary-card">
          <div className="summary-icon">📊</div>
          <div className="summary-content">
            <h3>Monthly Usage</h3>
            <div className="usage-amount">12 classes</div>
            <p>This month • <span className="trend-up">+3 from last month</span></p>
          </div>
        </div>
        <div className="summary-card">
          <div className="summary-icon">💰</div>
          <div className="summary-content">
            <h3>Total Savings</h3>
            <div className="savings-amount">$85</div>
            <p>With package deals • <span className="savings-badge">Smart saver! 🏆</span></p>
          </div>
        </div>
      </div>

      {/* Package Filters */}
      <div className="package-filters-container">
        <div className="filters-header">
          <h3>Find Your Perfect Fit</h3>
          <p>Filter by package type</p>
        </div>
        <div className="package-filters">
          {filters.map((filter, index) => (
            <button
              key={filter.key}
              className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.key)}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <span className="filter-icon">{filter.icon}</span>
              <span className="filter-text">{filter.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Packages Grid */}
      <div className="packages-grid">
        {filteredPackages.map((pkg, index) => {
          const savings = calculateSavings(pkg);
          const pricePerClass = calculatePricePerClass(pkg);
          
          return (
            <div 
              key={pkg.id} 
              className={`package-card ${pkg.popular ? 'popular' : ''} ${selectedPackage === pkg.id ? 'selected' : ''}`}
              style={{ 
                animationDelay: `${index * 150}ms`,
                '--package-gradient': pkg.gradient
              } as React.CSSProperties}
            >
              {/* Card Background Glow */}
              <div className="card-glow"></div>
              
              {pkg.popular && (
                <div className="popular-badge">
                  <span className="badge-sparkle">✨</span>
                  <span className="badge-text">Most Popular</span>
                  <span className="badge-sparkle">✨</span>
                </div>
              )}

              {savings > 0 && (
                <div className="savings-badge">
                  <span className="savings-icon">💰</span>
                  Save {savings}%
                </div>
              )}

              <div className="package-header">
                <div className="package-icon">{pkg.icon}</div>
                <div className="package-type">{pkg.type === 'subscription' ? 'Subscription' : 'Credit Pack'}</div>
                <h3>{pkg.name}</h3>
                <div className="package-price">
                  <span className="price">${pkg.price}</span>
                  {pkg.originalPrice && pkg.originalPrice > pkg.price && (
                    <span className="original-price">${pkg.originalPrice}</span>
                  )}
                  {pkg.type === 'subscription' && <span className="billing-cycle">/month</span>}
                </div>
              </div>

              <div className="package-credits">
                <span className="credits-count">
                  {typeof pkg.credits === 'number' ? `${pkg.credits} Credits` : 'Unlimited Credits'}
                </span>
                {pricePerClass && (
                  <span className="price-per-class">
                    ${pricePerClass}/class
                  </span>
                )}
              </div>

              <p className="package-description">{pkg.description}</p>

              <div className="package-features">
                {pkg.features.map((feature, featureIndex) => (
                  <div 
                    key={featureIndex} 
                    className="feature-item"
                    style={{ animationDelay: `${featureIndex * 100}ms` }}
                  >
                    <span className="feature-icon">✓</span>
                    <span className="feature-text">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="package-footer">
                <button 
                  className={`purchase-btn ${pkg.popular ? 'btn-popular' : ''} ${selectedPackage === pkg.id ? 'processing' : ''}`}
                  onClick={() => handlePurchase(pkg)}
                  disabled={selectedPackage !== null}
                >
                  {selectedPackage === pkg.id ? (
                    <>
                      <span className="spinner"></span>
                      Processing...
                    </>
                  ) : (
                    <>
                      <span className="btn-icon">🎯</span>
                      Get Started
                      <span className="btn-arrow">→</span>
                    </>
                  )}
                </button>
                {pkg.type === 'subscription' && (
                  <p className="billing-note">
                    <span className="note-icon">🔄</span>
                    Auto-renews monthly • Cancel anytime
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Trust Section */}
      <div className="trust-section">
        <div className="trust-content">
          <h3>🎯 Why Dancers Choose Us</h3>
          <div className="trust-features">
            <div className="trust-feature">
              <div className="trust-icon">🔒</div>
              <div className="trust-text">
                <h4>Secure Payment</h4>
                <p>Bank-level encryption</p>
              </div>
            </div>
            <div className="trust-feature">
              <div className="trust-icon">💸</div>
              <div className="trust-text">
                <h4>Money Back Guarantee</h4>
                <p>30-day satisfaction guarantee</p>
              </div>
            </div>
            <div className="trust-feature">
              <div className="trust-icon">🔄</div>
              <div className="trust-text">
                <h4>Flexible Changes</h4>
                <p>Upgrade or pause anytime</p>
              </div>
            </div>
            <div className="trust-feature">
              <div className="trust-icon">👥</div>
              <div className="trust-text">
                <h4>Community</h4>
                <p>Join 500+ dancers</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="cta-section">
        <div className="cta-content">
          <h3>Ready to Start Your Dance Journey?</h3>
          <p>Join hundreds of dancers who found their rhythm with us</p>
          <div className="cta-buttons">
            <button className="cta-btn primary">🎯 Browse All Classes</button>
            <button className="cta-btn secondary">💬 Get Personal Advice</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Packages;