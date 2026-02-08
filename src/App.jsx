import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import ContactUs from './ContactUs'
import Booking from './Booking'
import Rooms from './Rooms'
import Dining from './Dining'
import Amenities from './Amenities'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import './rooms-hover-styles.css'

const heroImages = [
  { url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1920&q=80' },
  { url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80' },
  { url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1920&q=80' },
  { url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80' }
];

function HomePage() {
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const { user } = useAuth();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <>
      {/* Hero Section */}
      <div className="hero-container">
        {/* Auto-Sliding Hero Banner */}
        <div className="hero-slider">
          <div className="hero-slides">
            {heroImages.map((image, index) => (
              <div 
                key={index} 
                className={`hero-slide ${index === currentHeroSlide ? 'active' : ''}`}
                style={{ backgroundImage: `url(${image.url})` }}
              >
                <div className="hero-slide-overlay"></div>
              </div>
            ))}
          </div>
          <div className="hero-dots">
            {heroImages.map((_, index) => (
              <span 
                key={index} 
                className={`dot ${index === currentHeroSlide ? 'active' : ''}`}
                onClick={() => setCurrentHeroSlide(index)}
              ></span>
            ))}
          </div>
        </div>

        {/* Navigation Bar */}
        <nav className="navbar">
          <div className="navbar-content">
            {/* Logo Section */}
            <div className="logo-section">
              <div className="tulip-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                  <path d="M12 2C12 2 10 5 10 8C10 10 11 11 12 11C13 11 14 10 14 8C14 5 12 2 12 2ZM8 12C8 12 4 14 4 18C4 20 6 21 8 21C10 21 12 20 12 20C12 20 14 21 16 21C18 21 20 20 20 18C20 14 16 12 16 12L12 14L8 12Z"/>
                </svg>
              </div>
              <span className="logo-text">Royal Tulip Hotel</span>
            </div>

            {/* Menu Items */}
            <div className="menu-items">
              <Link to="/rooms" className="menu-item">Rooms & Suites</Link>
              <Link to="/amenities" className="menu-item">Amenities</Link>
              <Link to="/dining" className="menu-item">Dining</Link>
              <Link to="/contact" className="menu-item">Contact Us</Link>
            </div>

            {/* Auth Button */}
            <div className="auth-nav-buttons">
              {!user ? (
                <Link to="/login" className="auth-nav-btn login-btn">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                    <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z"/>
                  </svg>
                  Login / Register
                </Link>
              ) : (
                <Link to="/dashboard" className="auth-nav-btn dashboard-btn">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                    <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
                  </svg>
                  Dashboard
                </Link>
              )}
            </div>

            {/* CTA Button */}
            <Link to="/booking" className="cta-button">
              Book Now
            </Link>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Royal Tulip Hotel</h1>
          <p className="hero-subtitle">Experience Premium Comfort in the Heart of Sauraha, Chitwan</p>
          <p className="hero-description">
            "Discover refined hospitality surrounded by nature. Enjoy elegant rooms, jungle safari adventures, riverside views, and world-class service — all designed for a relaxing and memorable stay."
          </p>
          <div className="hero-buttons">
            <Link to="/booking" className="btn-primary">Book Your Stay</Link>
            <button className="btn-secondary" onClick={() => window.location.href = '/rooms'}>Explore Rooms</button>
          </div>
        </div>
      </div>

      {/* Booking Bar */}
      <div className="booking-bar">
        <div className="booking-content">
          {/* Left Section - Text */}
          <div className="booking-text">
            <h3 className="booking-title">Book Online</h3>
            <p className="booking-subtitle">Guaranteed Accommodation</p>
          </div>

          {/* Right Section - Booking Controls */}
          <div className="booking-controls">
            {/* Check-In Field */}
            <div className="booking-field">
              <label className="field-label">Check-In</label>
              <div className="field-input">
                <span className="field-value">2025/11/1</span>
                <span className="calendar-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                    <path d="M19 4H5C3.89 4 3 4.89 3 6V20C3 21.11 3.89 22 5 22H19C20.11 22 21 21.11 21 20V6C21 4.89 20.11 4 19 4ZM19 20H5V10H19V20ZM19 8H5V6H19V8ZM9 14H7V12H9V14ZM13 14H11V12H13V14ZM17 14H15V12H17V14ZM9 18H7V16H9V18ZM13 18H11V16H13V18ZM17 18H15V16H17V18Z"/>
                  </svg>
                </span>
              </div>
            </div>

            {/* Check-Out Field */}
            <div className="booking-field">
              <label className="field-label">Check-Out</label>
              <div className="field-input">
                <span className="field-value">2025/11/5</span>
                <span className="calendar-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                    <path d="M19 4H5C3.89 4 3 4.89 3 6V20C3 21.11 3.89 22 5 22H19C20.11 22 21 21.11 21 20V6C21 4.89 20.11 4 19 4ZM19 20H5V10H19V20ZM19 8H5V6H19V8ZM9 14H7V12H9V14ZM13 14H11V12H13V14ZM17 14H15V12H17V14ZM9 18H7V16H9V18ZM13 18H11V16H13V18ZM17 18H15V16H17V18Z"/>
                  </svg>
                </span>
              </div>
            </div>

            {/* Guests Field */}
            <div className="booking-field">
              <label className="field-label">Guests</label>
              <div className="field-input">
                <span className="field-value">2 Adults, 0 Child</span>
                <span className="user-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                    <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z"/>
                  </svg>
                </span>
              </div>
            </div>

            {/* CTA Button */}
            <Link to="/booking" className="find-room-btn">
              Find Room
            </Link>
          </div>
        </div>
      </div>

      {/* Rooms Section */}
      <section className="rooms-section">
        <div className="rooms-header">
          <h2 className="rooms-title">Luxury Experience</h2>
          <p className="rooms-subtitle">Discover our exquisite rooms and suites</p>
        </div>

        <div className="rooms-grid">
          {/* Room 1 */}
          <div className="room-card">
            <div className="room-image">
              <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80" alt="Deluxe Room" />
              <div className="room-overlay"></div>
              <div className="room-hover-content">
                <div className="room-price">Starting from $120/night</div>
                <h3 className="room-name">Deluxe Room</h3>
                <p className="room-description">Elegant comfort with modern amenities and garden views. Perfect for couples seeking a romantic getaway.</p>
                <Link to="/rooms" className="room-btn">Read More</Link>
              </div>
            </div>
          </div>

          {/* Room 2 */}
          <div className="room-card">
            <div className="room-image">
              <img src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80" alt="Premium Suite" />
              <div className="room-overlay"></div>
              <div className="room-hover-content">
                <div className="room-price">Starting from $180/night</div>
                <h3 className="room-name">Premium Suite</h3>
                <p className="room-description">Spacious luxury with separate living area and river view. Ideal for extended stays and small families.</p>
                <Link to="/rooms" className="room-btn">Read More</Link>
              </div>
            </div>
          </div>

          {/* Room 3 */}
          <div className="room-card">
            <div className="room-image">
              <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80" alt="Family Room" />
              <div className="room-overlay"></div>
              <div className="room-hover-content">
                <div className="room-price">Starting from $200/night</div>
                <h3 className="room-name">Family Room</h3>
                <p className="room-description">Perfect for families with extra space and connecting rooms. Quality time for the whole family.</p>
                <Link to="/rooms" className="room-btn">Read More</Link>
              </div>
            </div>
          </div>

          {/* Room 4 */}
          <div className="room-card">
            <div className="room-image">
              <img src="https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&q=80" alt="Honeymoon Suite" />
              <div className="room-overlay"></div>
              <div className="room-hover-content">
                <div className="room-price">Starting from $250/night</div>
                <h3 className="room-name">Honeymoon Suite</h3>
                <p className="room-description">Romantic getaway with private balcony and jacuzzi. Celebrate love in paradise.</p>
                <Link to="/rooms" className="room-btn">Read More</Link>
              </div>
            </div>
          </div>

          {/* Room 5 */}
          <div className="room-card">
            <div className="room-image">
              <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80" alt="Executive Suite" />
              <div className="room-overlay"></div>
              <div className="room-hover-content">
                <div className="room-price">Starting from $300/night</div>
                <h3 className="room-name">Executive Suite</h3>
                <p className="room-description">Business luxury with workspace and panoramic views. Perfect for business travelers.</p>
                <Link to="/rooms" className="room-btn">Read More</Link>
              </div>
            </div>
          </div>

          {/* Room 6 */}
          <div className="room-card">
            <div className="room-image">
              <img src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80" alt="Royal Villa" />
              <div className="room-overlay"></div>
              <div className="room-hover-content">
                <div className="room-price">Starting from $500/night</div>
                <h3 className="room-name">Royal Villa</h3>
                <p className="room-description">Ultimate luxury with private pool and butler service. The pinnacle of indulgence.</p>
                <Link to="/rooms" className="room-btn">Read More</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section className="activities-section">
        <div className="activities-header">
          <h2 className="activities-title">Our Services & Activities</h2>
          <p className="activities-subtitle">Experience luxury and comfort with our world-class amenities</p>
        </div>

        <div className="activities-list">
          {/* Activity 1: Meeting and Events - Left Image Right Text */}
          <div className="activity-item">
            <div className="activity-image">
              <img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80" alt="Meeting and Events" />
            </div>
            <div className="activity-content">
              <h3 className="activity-name">Meeting & Events</h3>
              <p className="activity-description">Host your corporate meetings, weddings, and special occasions in our state-of-the-art event spaces. Our dedicated team ensures every detail is perfect for your memorable events.</p>
              <button className="activity-btn">Explore More</button>
            </div>
          </div>

          {/* Activity 2: Swimming Pool - Right Image Left Text */}
          <div className="activity-item activity-reverse">
            <div className="activity-image">
              <img src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80" alt="Swimming Pool" />
            </div>
            <div className="activity-content">
              <h3 className="activity-name">Swimming Pool</h3>
              <p className="activity-description">Dive into relaxation at our stunning infinity pool overlooking the jungle landscape. Enjoy refreshing swims, poolside cocktails, and ultimate tranquility in a serene environment.</p>
              <button className="activity-btn">Explore More</button>
            </div>
          </div>

          {/* Activity 3: Culinary Experience - Left Image Right Text */}
          <div className="culinary-section">
            <div className="culinary-header">
              <h3 className="culinary-title">Culinary Experience</h3>
              <p className="culinary-subtitle">A journey of flavors and tastes</p>
            </div>
            
            <div className="culinary-grid">
              <div className="culinary-item">
                <div className="culinary-image">
                  <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80" alt="Fine Dining" />
                </div>
                <div className="culinary-content">
                  <h4>Fine Dining Restaurant</h4>
                  <p>Experience gourmet cuisine with a blend of local and international flavors in an elegant setting.</p>
                </div>
              </div>
              
              <div className="culinary-item">
                <div className="culinary-image">
                  <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80" alt="Casual Dining" />
                </div>
                <div className="culinary-content">
                  <h4>Casual Cafe</h4>
                  <p>Relax and unwind with light snacks, fresh beverages, and specialty coffees.</p>
                </div>
              </div>
              
              <div className="culinary-item">
                <div className="culinary-image">
                  <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80" alt="Poolside Bar" />
                </div>
                <div className="culinary-content">
                  <h4>Poolside Bar</h4>
                  <p>Enjoy refreshing cocktails and light bites while soaking in the tropical ambiance.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Activity 4: Spa & Wellness - Right Image Left Text */}
          <div className="activity-item activity-reverse">
            <div className="activity-image">
              <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80" alt="Spa and Wellness" />
            </div>
            <div className="activity-content">
              <h3 className="activity-name">Spa & Wellness</h3>
              <p className="activity-description">Rejuvenate your body and mind at our luxury spa. Experience traditional therapies, modern treatments, and holistic wellness programs designed to restore your inner balance.</p>
              <button className="activity-btn">Explore More</button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="testimonials-overlay">
          <div className="testimonials-container">
            <h2 className="testimonials-title">What Our Clients Say</h2>
            
            <div className="testimonial-card">
              <div className="client-info">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80" alt="Client" className="client-image" />
                <div className="client-details">
                  <h4 className="client-name">John Smith</h4>
                  <p className="client-location">New York, USA</p>
                </div>
              </div>
              <div className="star-rating">
                <span className="star">★</span>
                <span className="star">★</span>
                <span className="star">★</span>
                <span className="star">★</span>
                <span className="star">★</span>
              </div>
              <p className="testimonial-text">
                "Our stay at Royal Tulip Hotel was absolutely magnificent! The staff went above and beyond to make our anniversary special. The room was luxurious, the food was exquisite, and the jungle safari experience was unforgettable. We can't wait to return!"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section footer-brand">
            <div className="footer-logo">
              <div className="tulip-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32">
                  <path d="M12 2C12 2 10 5 10 8C10 10 11 11 12 11C13 11 14 10 14 8C14 5 12 2 12 2ZM8 12C8 12 4 14 4 18C4 20 6 21 8 21C10 21 12 20 12 20C12 20 14 21 16 21C18 21 20 20 20 18C20 14 16 12 16 12L12 14L8 12Z"/>
                </svg>
              </div>
              <span className="footer-logo-text">Royal Tulip Hotel</span>
            </div>
            <p className="footer-description">Experience luxury in the heart of Sauraha, Chitwan. Where nature meets comfort.</p>
            <div className="social-icons">
              <a href="#" className="social-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M22 12C22 6.48 17.52 2 12 2S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/>
                </svg>
              </a>
              <a href="#" className="social-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25 1.25 1.25 0 0 1-2.5 0 1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>
                </svg>
              </a>
              <a href="#" className="social-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M22.46 6c-.85.38-1.78.64-2.75.76 1-.6 1.76-1.55 2.12-2.68-.93.55-1.96.95-3.06 1.17-.88-.94-2.13-1.53-3.51-1.53-2.66 0-4.81 2.16-4.81 4.81 0 .38.04.75.13 1.1-4-.2-7.58-2.11-9.96-5.02-.42.72-.66 1.56-.66 2.46 0 1.68.85 3.16 2.14 4.02-.79-.02-1.53-.24-2.18-.6v.06c0 2.35 1.67 4.31 3.88 4.76-.4.1-.83.16-1.27.16-.31 0-.62-.03-.92-.08.63 1.96 2.45 3.39 4.61 3.43-1.69 1.32-3.83 2.1-6.15 2.1-.4 0-.8-.02-1.19-.07 2.19 1.4 4.78 2.22 7.57 2.22 9.07 0 14.02-7.52 14.02-14.02 0-.21 0-.43-.01-.64.96-.69 1.79-1.56 2.45-2.55z"/>
                </svg>
              </a>
              <a href="#" className="social-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-section footer-links">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-list">
              <li><a href="#about">About Us</a></li>
              <li><Link to="/rooms">Rooms & Suites</Link></li>
              <li><Link to="/dining">Dining</Link></li>
              <li><a href="#amenities">Amenities</a></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-section footer-contact">
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="footer-list">
              <li>
                <span className="contact-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </span>
                Sauraha, Chitwan, Nepal
              </li>
              <li>
                <span className="contact-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                </span>
                +977-56-580123
              </li>
              <li>
                <span className="contact-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                </span>
                info@royaltuliphotel.com
              </li>
            </ul>
          </div>

          <div className="footer-section footer-map">
            <h4 className="footer-map-title">Our Location</h4>
            <div className="map-container">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.5399999999997!2d84.495!3d27.575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3994000000000001%3A0x1234567890abcdef!2sSauraha%2C%20Chitwan%2C%20Nepal!5e0!3m2!1sen!2snp!4v1700000000000!5m2!1sen!2snp"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Royal Tulip Hotel Location"
              ></iframe>
            </div>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Royal+Tulip+Hotel+Sauraha+Chitwan+Nepal" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-map-link"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              View on Google Maps
            </a>
          </div>

          <div className="footer-section footer-newsletter">
            <h4 className="footer-heading">Newsletter</h4>
            <p className="newsletter-text">Subscribe for exclusive offers</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your email" className="newsletter-input" />
              <button className="newsletter-btn">Subscribe</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">© 2025 Royal Tulip Hotel. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/amenities" element={<Amenities />} />
          <Route path="/dining" element={<Dining />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
