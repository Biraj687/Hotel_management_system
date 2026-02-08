import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Dining() {
  const diningOptions = [
    {
      id: 'fine-dining',
      name: 'Fine Dining Restaurant',
      tagline: 'A Journey of Exquisite Flavors',
      description: 'Experience gourmet cuisine in an elegant setting with panoramic views of the jungle landscape. Our fine dining restaurant offers a perfect blend of local and international flavors, crafted by our award-winning chefs using the freshest ingredients.',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
      cuisine: 'International & Local',
      hours: 'Breakfast: 6:30 AM - 10:30 AM | Dinner: 6:00 PM - 10:30 PM',
      capacity: '120 guests',
      features: ['Live Cooking Stations', 'Extensive Wine Collection', 'Private Dining Rooms', 'Chef\'s Table Experience']
    },
    {
      id: 'casual-cafe',
      name: 'Casual Cafe',
      tagline: 'Relaxed Dining with Fresh Flavors',
      description: 'A cozy café offering light snacks, fresh beverages, and specialty coffees in a relaxed atmosphere. Perfect for a quick bite between activities or a leisurely afternoon tea.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
      cuisine: 'Cafe & Light Fare',
      hours: '7:00 AM - 10:00 PM',
      capacity: '60 guests',
      features: ['Specialty Coffee', 'Fresh Pastries', 'Light Meals', 'Artisan Teas']
    },
    {
      id: 'poolside-bar',
      name: 'Poolside Bar & Grill',
      tagline: 'Tropical Cocktails by the Pool',
      description: 'Enjoy refreshing cocktails and delicious grilled specialties while soaking in the tropical ambiance. Our poolside bar offers the perfect spot to unwind with a drink in hand.',
      image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
      cuisine: 'Bar & Grill',
      hours: '10:00 AM - 7:00 PM',
      capacity: '80 guests',
      features: ['Signature Cocktails', 'Grilled Specialties', 'Poolside Service', 'Sunset Happy Hour']
    },
    {
      id: 'lobby-lounge',
      name: 'Lobby Lounge',
      tagline: 'Elegant Setting for Conversations',
      description: 'The perfect venue for informal meetings, casual conversations, or simply relaxing with a drink. Our lobby lounge offers a sophisticated atmosphere with comfortable seating.',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      cuisine: 'Beverages & Light Snacks',
      hours: '8:00 AM - 12:00 AM',
      capacity: '50 guests',
      features: ['Premium Spirits', 'Live Music', 'Afternoon Tea', 'Business Services']
    }
  ];

  const heroImages = [
    {
      url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80',
      title: 'Fine Dining'
    },
    {
      url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80',
      title: 'Casual Cafe'
    },
    {
      url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920&q=80',
      title: 'Poolside Bar'
    },
    {
      url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1920&q=80',
      title: 'Lobby Lounge'
    }
  ];

  const specialExperiences = [
    {
      title: 'Riverside Dining',
      description: 'Romantic dinner setup along the banks of the Rapti River with candlelit ambiance and personalized service.',
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
      icon: '🌅'
    },
    {
      title: 'Jungle Safari Picnic',
      description: 'Curated picnic experience in the heart of the jungle with traditional Nepalese cuisine.',
      image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&q=80',
      icon: '🏕️'
    },
    {
      title: 'Cooking Class',
      description: 'Learn to cook authentic Nepalese and international dishes with our expert chefs.',
      image: 'https://images.unsplash.com/photo-1556910103-1c02745a30bf?w=800&q=80',
      icon: '👨‍🍳'
    },
    {
      title: 'Wine Tasting',
      description: 'Explore our curated collection of international wines with guided tasting sessions.',
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80',
      icon: '🍷'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <div className="dining-page">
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
            <a href="#dining" className="menu-item active">Dining</a>
            <Link to="/contact" className="menu-item">Contact Us</Link>
          </div>

          {/* CTA Button */}
          <Link to="/booking" className="cta-button">
            Book Now
          </Link>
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

      {/* Hero Section with Auto-Sliding Banner */}
      <div className="dining-hero-slider">
        <div className="hero-slides">
          {heroImages.map((image, index) => (
            <div 
              key={index} 
              className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url(${image.url})` }}
            >
              <div className="hero-slide-overlay"></div>
              <div className="hero-slide-content">
                <h1>Dining Experiences</h1>
                <p>Culinary Journeys at Royal Tulip Hotel</p>
                <span className="hero-slide-title">{image.title}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="hero-dots">
          {heroImages.map((_, index) => (
            <span 
              key={index} 
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            ></span>
          ))}
        </div>
      </div>

      {/* Intro Section */}
      <section className="dining-intro">
        <div className="intro-content">
          <h2>A Feast for the Senses</h2>
          <p>
            At Royal Tulip Hotel, dining is more than just a meal – it's an experience. 
            From fine international cuisine to casual poolside refreshments, our restaurants 
            and bars offer a diverse range of culinary delights to satisfy every palate.
          </p>
          <p>
            Our talented chefs use the freshest local ingredients to create memorable dishes 
            that celebrate both traditional Nepalese flavors and international cuisine.
          </p>
        </div>
      </section>

      {/* Dining Options */}
      <section className="dining-options">
        <h2 className="section-title">Our Restaurants & Bars</h2>
        
        {diningOptions.map((option, index) => (
          <div 
            key={option.id} 
            id={option.id}
            className={`dining-item ${index % 2 === 1 ? 'reverse' : ''}`}
          >
            <div className="dining-image">
              <img src={option.image} alt={option.name} />
            </div>
            <div className="dining-content">
              <span className="dining-tag">{option.cuisine}</span>
              <h3>{option.name}</h3>
              <p className="dining-tagline">{option.tagline}</p>
              <p className="dining-description">{option.description}</p>
              
              <div className="dining-details">
                <div className="detail-item">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                  </svg>
                  <span>{option.hours}</span>
                </div>
                <div className="detail-item">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                  </svg>
                  <span>Capacity: {option.capacity}</span>
                </div>
              </div>

              <div className="dining-features">
                {option.features.map((feature, i) => (
                  <span key={i} className="feature-tag">{feature}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Special Experiences */}
      <section className="special-experiences">
        <h2 className="section-title">Special Dining Experiences</h2>
        <div className="experiences-grid">
          {specialExperiences.map((exp, index) => (
            <div key={index} className="experience-card">
              <div className="experience-icon">{exp.icon}</div>
              <div className="experience-image">
                <img src={exp.image} alt={exp.title} />
              </div>
              <h3>{exp.title}</h3>
              <p>{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="dining-cta">
        <div className="cta-content">
          <h2>Reserve Your Table</h2>
          <p>
            For special dietary requirements, private dining arrangements, or group reservations, 
            please contact our concierge team.
          </p>
          <div className="cta-buttons">
            <Link to="/booking" className="btn-primary">Make a Reservation</Link>
            <Link to="/contact" className="btn-secondary">Contact Concierge</Link>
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
              <li><Link to="/">Home</Link></li>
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
    </div>
  );
}

export default Dining;
