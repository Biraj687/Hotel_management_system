import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const amenitiesData = [
  {
    id: 1,
    name: 'Infinity Pool',
    description: 'Dive into our stunning infinity pool overlooking the jungle landscape. Enjoy refreshing swims, poolside cocktails, and ultimate tranquility in a serene environment.',
    icon: '🏊',
    image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80',
    features: ['Temperature Controlled', 'Poolside Bar', 'Lounge Chairs', 'Towel Service']
  },
  {
    id: 2,
    name: 'Luxury Spa',
    description: 'Rejuvenate your body and mind at our luxury spa. Experience traditional therapies, modern treatments, and holistic wellness programs designed to restore your inner balance.',
    icon: '💆',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80',
    features: ['Massage Therapy', 'Facial Treatments', 'Sauna', 'Steam Room']
  },
  {
    id: 3,
    name: 'Fitness Center',
    description: 'Stay fit during your vacation at our state-of-the-art fitness center. Equipped with modern equipment and stunning views to keep you motivated.',
    icon: '💪',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    features: ['Cardio Equipment', 'Free Weights', 'Personal Training', 'Yoga Classes']
  },
  {
    id: 4,
    name: 'Jungle Safari',
    description: 'Experience the thrill of wildlife exploration with our guided jungle safari tours. Discover exotic animals and lush vegetation of Chitwan National Park.',
    icon: '🦏',
    image: 'https://images.unsplash.com/photo-1516934024742-b461fba47600?w=800&q=80',
    features: ['Elephant Ride', 'Jeep Safari', 'Bird Watching', 'Nature Walks']
  },
  {
    id: 5,
    name: 'Business Center',
    description: 'Stay connected and productive with our fully equipped business center. Perfect for corporate travelers who need to work during their stay.',
    icon: '💼',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    features: ['Meeting Rooms', 'High-Speed WiFi', 'Printing Services', 'Video Conferencing']
  },
  {
    id: 6,
    name: 'Kids Club',
    description: 'Keep your little ones entertained at our supervised kids club. Fun activities and games designed for children of all ages.',
    icon: '🎨',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80',
    features: ['Indoor Games', 'Outdoor Activities', 'Art & Craft', 'Movie Nights']
  },
  {
    id: 7,
    name: 'Concierge Service',
    description: 'Our dedicated concierge team is here to make your stay seamless. From airport transfers to local recommendations, we\'ve got you covered.',
    icon: '🎫',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    features: ['24/7 Assistance', 'Tour Booking', 'Transportation', 'Restaurant Reservations']
  },
  {
    id: 8,
    name: 'Laundry Service',
    description: 'Enjoy the convenience of our professional laundry and dry cleaning services. Keep your clothes fresh and clean throughout your stay.',
    icon: '👔',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&q=80',
    features: ['Same-Day Service', 'Dry Cleaning', 'Ironing', 'Valet Service']
  }
];

function AmenitiesPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Amenities' },
    { id: 'relaxation', name: 'Relaxation' },
    { id: 'activities', name: 'Activities' },
    { id: 'services', name: 'Services' }
  ];

  const filteredAmenities = activeCategory === 'all' 
    ? amenitiesData 
    : amenitiesData.filter(a => {
        if (activeCategory === 'relaxation') return [1, 2, 3].includes(a.id);
        if (activeCategory === 'activities') return [4, 6].includes(a.id);
        if (activeCategory === 'services') return [5, 7, 8].includes(a.id);
        return true;
      });

  return (
    <div className="amenities-page">
      {/* Hero Section */}
      <div className="amenities-hero">
        <div className="amenities-hero-overlay"></div>
        <div className="amenities-hero-content">
          <h1 className="amenities-hero-title">Our Amenities</h1>
          <p className="amenities-hero-subtitle">
            Experience world-class facilities designed for your comfort and relaxation
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="amenities-filter">
        <div className="filter-container">
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Amenities Grid */}
      <section className="amenities-section">
        <div className="amenities-grid">
          {filteredAmenities.map(amenity => (
            <div key={amenity.id} className="amenity-card">
              <div className="amenity-image">
                <img src={amenity.image} alt={amenity.name} />
                <div className="amenity-icon">{amenity.icon}</div>
              </div>
              <div className="amenity-content">
                <h3 className="amenity-name">{amenity.name}</h3>
                <p className="amenity-description">{amenity.description}</p>
                <ul className="amenity-features">
                  {amenity.features.map((feature, index) => (
                    <li key={index}>
                      <span className="feature-check">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="amenities-cta">
        <div className="amenities-cta-content">
          <h2>Experience Luxury at Royal Tulip Hotel</h2>
          <p>Book your stay now and enjoy all our world-class amenities</p>
          <div className="amenities-cta-buttons">
            <Link to="/booking" className="amenities-btn-primary">Book Now</Link>
            <Link to="/contact" className="amenities-btn-secondary">Contact Us</Link>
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
            <p className="footer-description">
              Experience luxury in the heart of Sauraha, Chitwan. Where nature meets comfort.
            </p>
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
                  <path d="M22.46 6c-.85.38-1.78.64-2.75.76 1-.6 1.76-1.55 2.12-2.68-.93.55-1.96.95-3.06 1.17-.88-.94-2.13-1.53-3.51-1.53-2.66 0-4.81 2.16-4.81 4.81 0 .38.04.75.13 1.1-4-.2-7.58-2.11-9.96-5.02-.42.72-.66 1.56-.66 2.46 0 1.68.85 3.16 2.14 4.02-.79-.02-1.53-.24-2.18-.6v.06c0 2.35 1.67 4.31 3.88 4.76-.4.1-.83.16-1.27.16-.31 0-.62-.03-.92-.08.63 1.96 2.45 3.39 4.43-1.69 1.61 3.32-3.83 2.1-6.15 2.1-.4 0-.8-.02-1.19-.07 2.19 1.4 4.78 2.22 7.57 2.22 9.07 0 14.02-7.52 14.02-14.02 0-.21 0-.43-.01-.64.96-.69 1.79-1.56 2.45-2.55z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-section footer-links">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/rooms">Rooms & Suites</Link></li>
              <li><Link to="/amenities">Amenities</Link></li>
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
        </div>

        <div className="footer-bottom">
          <p className="copyright">© 2025 Royal Tulip Hotel. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default AmenitiesPage;
