import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

function Booking() {
  const { user, addBooking } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    checkIn: '',
    checkOut: '',
    adults: '2',
    children: '0',
    roomType: '',
    specialRequests: ''
  });

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const roomTypes = [
    { id: 'deluxe', name: 'Deluxe Room', price: 120, description: 'Elegant comfort with modern amenities and garden views' },
    { id: 'premium', name: 'Premium Suite', price: 180, description: 'Spacious luxury with separate living area and river view' },
    { id: 'family', name: 'Family Room', price: 200, description: 'Perfect for families with extra space and connecting rooms' },
    { id: 'honeymoon', name: 'Honeymoon Suite', price: 250, description: 'Romantic getaway with private balcony and jacuzzi' },
    { id: 'executive', name: 'Executive Suite', price: 300, description: 'Business luxury with workspace and panoramic views' },
    { id: 'royal', name: 'Royal Villa', price: 500, description: 'Ultimate luxury with private pool and butler service' }
  ];

  useEffect(() => {
    // Pre-fill form with user data if logged in
    if (user) {
      setFormData(prev => ({
        ...prev,
        firstName: user.firstName || prev.firstName,
        lastName: user.lastName || prev.lastName,
        email: user.email || prev.email,
        phone: user.phone || prev.phone
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const guests = parseInt(formData.adults) + parseInt(formData.children);
      const bookingData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        guests: guests,
        adults: parseInt(formData.adults),
        children: parseInt(formData.children),
        roomType: formData.roomType,
        specialRequests: formData.specialRequests
      };

      if (user) {
        // Logged in user - save to their account
        await addBooking(bookingData);
        setMessage({ type: 'success', text: 'Booking confirmed! Redirecting to your dashboard...' });
        setTimeout(() => navigate('/dashboard'), 2000);
      } else {
        // Guest user - try to save via API
        const response = await fetch('http://localhost:3001/api/booking', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(bookingData),
        });

        const data = await response.json();
        
        if (data.success) {
          setMessage({ type: 'success', text: 'Thank you for your booking! Check your email for confirmation.' });
        } else {
          setMessage({ type: 'error', text: data.message || 'Failed to submit booking. Please try again.' });
        }
      }

      // Reset form only for guest users
      if (!user) {
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          checkIn: '',
          checkOut: '',
          adults: '2',
          children: '0',
          roomType: '',
          specialRequests: ''
        });
      }
    } catch (error) {
      console.error('Error submitting booking:', error);
      setMessage({ type: 'error', text: 'Failed to submit booking. Please try again later.' });
    } finally {
      setLoading(false);
    }
  };

  const calculateNights = () => {
    if (formData.checkIn && formData.checkOut) {
      const start = new Date(formData.checkIn);
      const end = new Date(formData.checkOut);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays > 0 ? diffDays : 0;
    }
    return 0;
  };

  const nights = calculateNights();
  const selectedRoom = roomTypes.find(r => r.id === formData.roomType);
  const totalPrice = selectedRoom ? selectedRoom.price * nights : 0;

  return (
    <div className="booking-page">
      {/* Navigation Bar */}
      <nav className="navbar navbar-static">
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
            <Link to="/" className="menu-item">Home</Link>
            <Link to="/rooms" className="menu-item">Rooms & Suites</Link>
            <Link to="/dining" className="menu-item">Dining</Link>
            <Link to="/contact" className="menu-item">Contact Us</Link>
          </div>

          {/* Auth Buttons */}
          <div className="auth-nav-buttons">
            {!user ? (
              <>
                <Link to="/login" className="auth-nav-btn login-btn">Sign In</Link>
                <Link to="/signup" className="auth-nav-btn signup-btn">Create Account</Link>
              </>
            ) : (
              <Link to="/dashboard" className="auth-nav-btn dashboard-btn">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
                </svg>
                Dashboard
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Back to Home Banner */}
      <div className="back-home-banner">
        <Link to="/" className="back-home-link">
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Hero Section */}
      <div className="booking-hero">
        <h1>Book Your Stay</h1>
        <p>Reserve your luxury experience at Royal Tulip Hotel</p>
        {user && (
          <div className="logged-in-badge">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z"/>
            </svg>
            Booking as {user.firstName} {user.lastName}
          </div>
        )}
      </div>

      <div className="booking-container">
        {message && (
          <div className={`booking-message ${message.type}`}>
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              {message.type === 'success' ? (
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              ) : (
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
              )}
            </svg>
            {message.text}
          </div>
        )}

        <form className="booking-form" onSubmit={handleSubmit}>
          {/* Guest Information */}
          <div className="booking-section">
            <h2>Guest Information</h2>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First Name *</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  placeholder="John"
                />
              </div>
              <div className="form-group">
                <label htmlFor="lastName">Last Name *</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  placeholder="Doe"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="+977-98xxxxxxxx"
                />
              </div>
            </div>
          </div>

          {/* Stay Details */}
          <div className="booking-section">
            <h2>Stay Details</h2>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="checkIn">Check-In Date *</label>
                <input
                  type="date"
                  id="checkIn"
                  name="checkIn"
                  value={formData.checkIn}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="checkOut">Check-Out Date *</label>
                <input
                  type="date"
                  id="checkOut"
                  name="checkOut"
                  value={formData.checkOut}
                  onChange={handleChange}
                  min={formData.checkIn || new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="adults">Adults *</label>
                <select
                  id="adults"
                  name="adults"
                  value={formData.adults}
                  onChange={handleChange}
                  required
                >
                  {[1, 2, 3, 4, 5, 6].map(num => (
                    <option key={num} value={num}>{num} Adult{num > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="children">Children</label>
                <select
                  id="children"
                  name="children"
                  value={formData.children}
                  onChange={handleChange}
                >
                  {[0, 1, 2, 3, 4].map(num => (
                    <option key={num} value={num}>{num} Child{num > 1 ? 'ren' : ''}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Room Selection */}
          <div className="booking-section">
            <h2>Select Your Room</h2>
            <div className="room-selection">
              {roomTypes.map(room => (
                <div 
                  key={room.id} 
                  className={`room-option ${formData.roomType === room.id ? 'selected' : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, roomType: room.id }))}
                >
                  <div className="room-option-header">
                    <h4>{room.name}</h4>
                    <span className="room-price">${room.price}/night</span>
                  </div>
                  <p>{room.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Special Requests */}
          <div className="booking-section">
            <h2>Special Requests</h2>
            <div className="form-group full-width">
              <label htmlFor="specialRequests">Additional Requests</label>
              <textarea
                id="specialRequests"
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                placeholder="Any special requests or requirements..."
                rows="4"
              ></textarea>
            </div>
          </div>

          {/* Price Summary */}
          {nights > 0 && selectedRoom && (
            <div className="price-summary">
              <h3>Booking Summary</h3>
              <div className="summary-row">
                <span>Room Type:</span>
                <span>{selectedRoom.name}</span>
              </div>
              <div className="summary-row">
                <span>Check-In:</span>
                <span>{formData.checkIn}</span>
              </div>
              <div className="summary-row">
                <span>Check-Out:</span>
                <span>{formData.checkOut}</span>
              </div>
              <div className="summary-row">
                <span>Number of Nights:</span>
                <span>{nights}</span>
              </div>
              <div className="summary-row">
                <span>Price per Night:</span>
                <span>${selectedRoom.price}</span>
              </div>
              <div className="summary-row total">
                <span>Total Price:</span>
                <span>${totalPrice}</span>
              </div>
              {user && (
                <p className="summary-note">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  This booking will be saved to your account
                </p>
              )}
            </div>
          )}

          {/* Submit Button */}
          <button 
            type="submit" 
            className="booking-submit-btn" 
            disabled={!selectedRoom || nights === 0 || loading}
          >
            {loading ? 'Processing...' : user ? 'Confirm & Save Booking' : 'Confirm Booking'}
          </button>

          {!user && (
            <p className="guest-notice">
              <Link to="/login">Sign in</Link> or <Link to="/signup">create an account</Link> to save your booking and manage it easily.
            </p>
          )}
        </form>
      </div>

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
          </div>

          <div className="footer-section footer-links">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/rooms">Rooms & Suites</Link></li>
              <li><Link to="/dining">Dining</Link></li>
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
    </div>
  );
}

export default Booking;
