import React from 'react'
import { Link } from 'react-router-dom'
import './rooms-styles.css'

const roomsData = [
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    tagline: 'Elegant Comfort with Garden Views',
    price: { from: 120, currency: '$' },
    size: { value: 35, unit: 'sq.m' },
    occupancy: { adults: 2, children: 1 },
    bed: 'King Size Bed',
    view: 'Lush Garden & Pool Views',
    description: `Welcome to our Deluxe Room, where modern elegance meets comfort in a perfectly designed space. This meticulously appointed room offers a serene retreat with its warm, inviting color palette and thoughtfully selected furnishings that create an atmosphere of relaxed sophistication.`,
    features: {
      amenities: [
        '40-inch Smart LED TV with satellite channels',
        'High-speed WiFi (complimentary)',
        'Individual climate control (air conditioning)',
        'Mini refrigerator with complimentary beverages',
        'In-room safe (laptop-compatible)',
        'Coffee/tea maker with premium selections',
        'Iron and ironing board',
        'Daily housekeeping service',
        'Turndown service on request',
        '24-hour room service'
      ],
      bathroom: [
        'Private marble bathroom',
        'Rainfall shower head',
        'Premium toiletries collection',
        'Hair dryer and makeup mirror',
        'Plush bathrobes and slippers',
        'Towels changed daily'
      ],
      technology: [
        'Smart room control panel',
        'USB charging ports (dual)',
        'Bluetooth speaker system',
        'Digital alarm clock with wireless charging',
        'Voice-controlled assistant'
      ]
    },
    usp: 'Perfect for couples seeking a romantic getaway or business travelers who appreciate refined comfort',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80'
  },
  {
    id: 'premium-suite',
    name: 'Premium Suite',
    tagline: 'Spacious Luxury with Riverside Views',
    price: { from: 180, currency: '$' },
    size: { value: 55, unit: 'sq.m' },
    occupancy: { adults: 2, children: 2 },
    bed: 'King Size Bed + Sofa Bed',
    view: 'Panoromatic River & Jungle Views',
    description: `Experience the epitome of comfort in our Premium Suite, where space meets sophistication. This expansive suite features a separate living area perfect for relaxation or informal meetings, complemented by floor-to-ceiling windows that frame breathtaking views of the Rapti River and surrounding jungle landscape.`,
    features: {
      amenities: [
        '55-inch Smart LED TV in living area',
        '40-inch Smart LED TV in bedroom',
        'High-speed WiFi (complimentary)',
        'Separate living room with sofa set',
        'Individual climate control for each room',
        'Full-size refrigerator with minibar',
        'Espresso machine with premium coffee',
        'Dining table for two',
        'Work desk with ergonomic chair',
        'In-room safe and ironing facilities',
        'Daily housekeeping and turndown service',
        '24-hour dedicated butler service'
      ],
      bathroom: [
        'Master bathroom with soaking tub',
        'Separate rainfall shower enclosure',
        'Double vanity with illuminated mirrors',
        'Premium organic toiletries',
        'Heated towel racks',
        'Bathrobes, slippers, and robes',
        'Private toilet with bidet',
        'Foot massager in bathroom'
      ],
      technology: [
        'Smart home automation system',
        'Multiple USB and power outlets',
        'Bluetooth audio system',
        'Digital concierge tablet',
        '55-inch TV with streaming services',
        'Video on demand (complimentary)'
      ]
    },
    usp: 'Ideal for extended stays, small families, or those who desire extra space without compromising on luxury',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80'
  },
  {
    id: 'family-room',
    name: 'Family Room',
    tagline: 'Perfect Space for Quality Family Time',
    price: { from: 200, currency: '$' },
    size: { value: 70, unit: 'sq.m' },
    occupancy: { adults: 4, children: 3 },
    bed: '2 Queen Size Beds',
    view: 'Garden & Playground Views',
    description: `Our Family Room is thoughtfully designed to accommodate families while maintaining the highest standards of comfort and style. The spacious layout provides ample room for everyone to relax together, with a dedicated play area for children and comfortable seating for family gatherings.`,
    features: {
      amenities: [
        'Two 40-inch Smart LED TVs',
        'High-speed WiFi (complimentary)',
        'Large separate living area',
        'Connecting rooms option available',
        'Individual climate control',
        'Mini refrigerator and microwave',
        'Coffee/tea maker',
        'Dining area with seating for four',
        'Game console (on request)',
        'Children\'s welcome amenities',
        'Babysitting service coordination',
        'Daily housekeeping and turndown service',
        'Complimentary laundry service (1 load/day)'
      ],
      bathroom: [
        'Two private bathrooms',
        'Main bathroom with bathtub',
        'Second bathroom with shower',
        'Child-safe toiletries',
        'Hair dryer in each bathroom',
        'Step stool for children',
        'Privacy curtains between rooms',
        'Additional toilet for convenience'
      ],
      technology: [
        'Smart TV with kids\' channels',
        'Gaming console access',
        'USB charging stations',
        'Digital photo frame for memories',
        'Video streaming services',
        'WiFi extender for full coverage'
      ]
    },
    usp: 'Perfect for families with children, offering space, convenience, and thoughtful amenities for all ages',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80'
  },
  {
    id: 'honeymoon-suite',
    name: 'Honeymoon Suite',
    tagline: 'Romantic Escape with Private Paradise',
    price: { from: 250, currency: '$' },
    size: { value: 65, unit: 'sq.m' },
    occupancy: { adults: 2, children: 0 },
    bed: 'King Size Bed with Canopy',
    view: 'Private Balcony with River & Sunset Views',
    description: `Celebrate love in our exquisite Honeymoon Suite, a romantic sanctuary designed for couples seeking an unforgettable escape. Every detail has been carefully curated to create an atmosphere of intimacy and luxury, from the elegant canopy bed to the private balcony overlooking the stunning Rapti River.`,
    features: {
      amenities: [
        '55-inch Smart LED TV with home theater',
        'Complimentary high-speed WiFi',
        'Expansive separate living area',
        'Private balcony with lounge furniture',
        'Individual climate control',
        'Full wet bar with premium spirits',
        'Espresso machine and tea selections',
        'Romantic dining setup (on request)',
        'Fresh flower arrangements',
        'Champagne on arrival (complimentary)',
        'Chocolate-covered strawberries',
        'Special turndown with rose petals',
        'Private candlelit dinner arrangement',
        'Couple\'s massage voucher (complimentary)'
      ],
      bathroom: [
        'Luxurious marble bathroom',
        'Freestanding jacuzzi bathtub',
        'Rainfall shower with steam功能',
        'His and hers vanity areas',
        'Premium aromatherapy toiletries',
        'Heated floors in bathroom',
        'Silk bathrobes and slippers',
        'Full-length mirror and makeup station',
        'Vanity mirror with lighting'
      ],
      technology: [
        'Smart home lighting system',
        'Sound system with ambient music',
        'Bluetooth speaker for music',
        'Digital concierge service',
        'Smart TV with romance channels',
        'Privacy glass technology',
        'Wireless charging stations'
      ]
    },
    usp: 'The ultimate romantic retreat, perfect for honeymoons, anniversaries, or simply celebrating your love',
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80'
  },
  {
    id: 'executive-suite',
    name: 'Executive Suite',
    tagline: 'Business Luxury Meets Comfort',
    price: { from: 300, currency: '$' },
    size: { value: 80, unit: 'sq.m' },
    occupancy: { adults: 2, children: 1 },
    bed: 'King Size Bed + Day Bed',
    view: 'Panoramic River & Jungle Panorama',
    description: `Designed for the discerning business traveler, our Executive Suite seamlessly blends professional functionality with luxurious comfort. The dedicated workspace features ergonomic furniture and state-of-the-art technology, while the separate living area provides the perfect environment for relaxation or informal business discussions.`,
    features: {
      amenities: [
        '65-inch Smart LED TV in living area',
        '40-inch Smart LED TV in bedroom',
        'Blazing-fast fiber WiFi (complimentary)',
        'Executive desk with leather chair',
        'Ergonomic office chair',
        'Standing desk converter',
        'Separate living and dining area',
        'Meeting table for 4 persons',
        'Full kitchenette with appliances',
        'Individual climate control',
        'Premium espresso machine',
        'Mini bar with business snacks',
        'Daily newspaper delivery',
        'Express check-in/check-out',
        'Private meeting room access (2 hrs/day)',
        'Limo service coordination'
      ],
      bathroom: [
        'Grand marble bathroom suite',
        'Deep soaking tub with view',
        'Glass-enclosed rainfall shower',
        'Double vanity with premium fixtures',
        'His and hers toiletries',
        'Heated marble floors',
        'Premium bathrobes and slippers',
        'Electronic bidet toilet',
        'Full-length mirror with lighting',
        'Spa amenities with bath salts'
      ],
      technology: [
        'Dual high-speed internet lines',
        'Video conferencing setup',
        'Smart board for presentations',
        'Multiple power and USB stations',
        'Wireless printing capability',
        'Smart room control app',
        '55-inch 4K TV with soundbar',
        'Digital safe with laptop compartment',
        'Conference call equipment',
        'Smart blinds and lighting'
      ]
    },
    usp: 'Tailored for business executives who refuse to compromise on comfort or productivity',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80'
  },
  {
    id: 'royal-villa',
    name: 'Royal Villa',
    tagline: 'Ultimate Luxury with Private Paradise',
    price: { from: 500, currency: '$' },
    size: { value: 200, unit: 'sq.m' },
    occupancy: { adults: 6, children: 4 },
    bed: '2 King Size Beds + 2 Queen Beds',
    view: 'Private Garden, Pool & Jungle Views',
    description: `Welcome to the Royal Villa, the pinnacle of luxury accommodation at Royal Tulip Hotel. This magnificent standalone villa offers unparalleled privacy and opulence, featuring a private infinity pool, personal chef option, dedicated butler service, and breathtaking views of the jungle and river. Every moment here is a celebration of the extraordinary.`,
    features: {
      amenities: [
        'Private infinity swimming pool',
        'Dedicated butler (24/7)',
        'Private chef option (additional charge)',
        'Multiple Smart LED TVs throughout',
        'Ultra-fast WiFi throughout',
        'Four separate bedrooms with en-suite',
        'Expansive living and dining areas',
        'Full kitchen with premium appliances',
        'Private garden with outdoor lounge',
        'Barbecue facility',
        'Sound system throughout villa',
        'Individual climate control per room',
        'Private parking (2 vehicles)',
        'Helicopter landing pad (advance notice)',
        'Personal concierge service',
        'Complimentary spa treatments',
        'Guided jungle safari (complimentary)',
        'Airport pickup and drop-off'
      ],
      bathroom: [
        'Four private marble bathrooms',
        'Two jacuzzi bathtubs',
        'Two steam showers',
        'His and hers amenities in each',
        'Outdoor rain shower (en-suite)',
        'Heated floors throughout',
        'Premium spa toiletries',
        'Silk bathrobes and slippers',
        'Full-length mirrors in each room',
        'Vanity stations with lighting',
        'Bidets in all toilets',
        'Luxury bath products'
      ],
      technology: [
        'Complete smart home system',
        'Home theater with surround sound',
        'Security system with CCTV',
        'Smart locks and access control',
        'Multiple WiFi access points',
        'Voice-controlled automation',
        'Solar power backup system',
        'Water purification system',
        'Entertainment system in each room',
        'Digital concierge tablet'
      ]
    },
    usp: 'The ultimate luxury experience for families, VIPs, or those who desire nothing but the absolute best',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80'
  }
]

function RoomCard({ room, onSelectRoom }) {
  return (
    <div className="room-detailed-card">
      <div className="room-image-container">
        <img src={room.image} alt={room.name} className="room-image" />
        <div className="room-badge">{room.tagline}</div>
      </div>
      
      <div className="room-details">
        <div className="room-header">
          <h3 className="room-name">{room.name}</h3>
          <div className="room-price-tag">
            <span className="price-from">From</span>
            <span className="price-amount">{room.price.currency}{room.price.from}</span>
            <span className="price-period">/night</span>
          </div>
        </div>
        
        <div className="room-specs">
          <div className="spec-item">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            <span>{room.size.value} {room.size.unit}</span>
          </div>
          <div className="spec-item">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
            </svg>
            <span>{room.occupancy.adults} Adults, {room.occupancy.children} Children</span>
          </div>
          <div className="spec-item">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M7 5c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2H7zm0 2h10v10H7V7zm1 8V9h8v2h-2v2h-2v-2h-2v-2h-2v2H8v-2z"/>
            </svg>
            <span>{room.bed}</span>
          </div>
          <div className="spec-item">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
            </svg>
            <span>{room.view}</span>
          </div>
        </div>
        
        <p className="room-description">{room.description}</p>
        
        <div className="room-features">
          <div className="feature-section">
            <h4>
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
              Room Amenities
            </h4>
            <ul>
              {room.features.amenities.slice(0, 5).map((amenity, index) => (
                <li key={index}>{amenity}</li>
              ))}
              {room.features.amenities.length > 5 && (
                <li className="more-items">+{room.features.amenities.length - 5} more amenities</li>
              )}
            </ul>
          </div>
          
          <div className="feature-section">
            <h4>
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M7 7c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm3 8H6v-.67c0-1.32 1.07-2.4 2.4-2.4.36 0 .7.08 1 .22.24-.88.67-1.66 1.24-2.28l1.45-1.09c.57-.43 1.3-.67 2.11-.67.69 0 1.33.23 1.83.61.31-.63.91-1.16 1.66-1.38.22-.07.46-.11.71-.11 1.1 0 2 .9 2 2 0 .27-.06.53-.16.77.12.08.23.17.33.27l1.21.91c.73.55 1.18 1.4 1.18 2.35V17h-2v-1c0-1.1-.9-2-2-2h-2V9H8v2H6V7h5v.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5V9h1.5c.83 0 1.5.67 1.5 1.5v6h1.5V10c0-1.1-.9-2-2-2h-2V6h2V4h-2V2H6v2H4v4h2v2H4v4h2v2h10v-2h-2v-2h-2v2h-1v-2h2v-2h-1v2h-2v-2h-2v2h-2v-2h-2v2z"/>
              </svg>
              Bathroom Facilities
            </h4>
            <ul>
              {room.features.bathroom.slice(0, 4).map((item, index) => (
                <li key={index}>{item}</li>
              ))}
              {room.features.bathroom.length > 4 && (
                <li className="more-items">+{room.features.bathroom.length - 4} more features</li>
              )}
            </ul>
          </div>
          
          <div className="feature-section">
            <h4>
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M17 1H7c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-2-2-2zm0 18H7V5h10v14zM8 6h8v2H8V6zm0 4h8v2H8v-2zm0 4h5v2H8v-2z"/>
              </svg>
              Technology
            </h4>
            <ul>
              {room.features.technology.slice(0, 3).map((item, index) => (
                <li key={index}>{item}</li>
              ))}
              {room.features.technology.length > 3 && (
                <li className="more-items">+{room.features.technology.length - 3} more features</li>
              )}
            </ul>
          </div>
        </div>
        
        <div className="room-usp">
          <span className="usp-label">Perfect For:</span>
          <span className="usp-text">{room.usp}</span>
        </div>
        
        <div className="room-actions">
          <Link to="/booking" className="book-now-btn" onClick={() => onSelectRoom(room)}>
            Book Now
          </Link>
          <button className="inquire-btn" onClick={() => window.location.href = '/contact'}>
            Inquire Now
          </button>
        </div>
      </div>
    </div>
  )
}

function RoomsPage() {
  const handleSelectRoom = (room) => {
    console.log('Selected room:', room.name)
  }

  return (
    <>
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="navbar-content">
          <div className="logo-section">
            <div className="tulip-icon">
              <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                <path d="M12 2C12 2 10 5 10 8C10 10 11 11 12 11C13 11 14 10 14 8C14 5 12 2 12 2ZM8 12C8 12 4 14 4 18C4 20 6 21 8 21C10 21 12 20 12 20C12 20 14 21 16 21C18 21 20 20 20 18C20 14 16 12 16 12L12 14L8 12Z"/>
              </svg>
            </div>
            <Link to="/" className="logo-link">
              <span className="logo-text">Royal Tulip Hotel</span>
            </Link>
          </div>

          <div className="menu-items">
            <Link to="/#rooms" className="menu-item">Rooms & Suites</Link>
            <Link to="/#amenities" className="menu-item">Amenities</Link>
            <Link to="/#dining" className="menu-item">Dining</Link>
            <Link to="/contact" className="menu-item">Contact Us</Link>
          </div>

          <Link to="/booking" className="cta-button">
            Book Now
          </Link>
        </div>
      </nav>

      {/* Page Header */}
      <div className="rooms-page-header">
        <div className="header-content">
          <h1 className="page-title">Rooms & Suites</h1>
          <p className="page-subtitle">Discover Your Perfect Sanctuary</p>
          <p className="page-description">
            Experience unparalleled luxury and comfort in our meticulously designed rooms and suites. 
            Each accommodation is crafted to provide an unforgettable stay, blending modern amenities 
            with timeless elegance in the heart of Nepal's stunning Chitwan region.
          </p>
        </div>
      </div>

      {/* Quick Navigation */}
      <div className="rooms-quick-nav">
        <div className="quick-nav-container">
          {roomsData.map((room) => (
            <a key={room.id} href={`#${room.id}`} className="quick-nav-item">
              <span className="quick-nav-name">{room.name}</span>
              <span className="quick-nav-price">From {room.price.currency}{room.price.from}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Rooms List */}
      <section className="rooms-list-section">
        {roomsData.map((room, index) => (
          <div key={room.id} id={room.id} className={`room-section ${index % 2 === 1 ? 'reverse' : ''}`}>
            <RoomCard room={room} onSelectRoom={handleSelectRoom} />
          </div>
        ))}
      </section>

      {/* Comparison Section */}
      <section className="rooms-comparison">
        <h2 className="comparison-title">Room Comparison</h2>
        <div className="comparison-table-container">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Feature</th>
                {roomsData.map(room => (
                  <th key={room.id}>{room.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Size</td>
                {roomsData.map(room => (
                  <td key={room.id}>{room.size.value} {room.size.unit}</td>
                ))}
              </tr>
              <tr>
                <td>Occupancy</td>
                {roomsData.map(room => (
                  <td key={room.id}>{room.occupancy.adults} Adults, {room.occupancy.children} Children</td>
                ))}
              </tr>
              <tr>
                <td>Bed</td>
                {roomsData.map(room => (
                  <td key={room.id}>{room.bed}</td>
                ))}
              </tr>
              <tr>
                <td>View</td>
                {roomsData.map(room => (
                  <td key={room.id}>{room.view}</td>
                ))}
              </tr>
              <tr>
                <td>Price/night</td>
                {roomsData.map(room => (
                  <td key={room.id} className="price-cell">{room.price.currency}{room.price.from}</td>
                ))}
              </tr>
              <tr>
                <td></td>
                {roomsData.map(room => (
                  <td key={room.id}>
                    <Link to="/booking" className="book-table-btn">Book</Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA Section */}
      <section className="rooms-cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Can't Decide?</h2>
          <p className="cta-description">
            Our travel experts are here to help you choose the perfect room for your stay. 
            Contact us for personalized recommendations based on your preferences and budget.
          </p>
          <div className="cta-buttons">
            <Link to="/contact" className="cta-primary-btn">Contact Us</Link>
            <a href="tel:+97756580123" className="cta-secondary-btn">Call Now</a>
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
              <li><a href="#dining">Dining</a></li>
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

export default RoomsPage
