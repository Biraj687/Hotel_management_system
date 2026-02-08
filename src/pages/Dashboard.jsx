import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout, getUserBookings, updateBooking, cancelBooking, updateUserProfile, uploadProfileImage, removeProfileImage } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('bookings');
  const [editingBooking, setEditingBooking] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [cancellingBooking, setCancellingBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    phone: user?.phone || ''
  });
  const [uploadPreview, setUploadPreview] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    loadBookings();
  }, [user, navigate]);

  useEffect(() => {
    setProfileForm({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      phone: user?.phone || ''
    });
  }, [user]);

  const loadBookings = () => {
    if (user) {
      setBookings(getUserBookings());
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleEditBooking = (booking) => {
    setEditingBooking(booking.id);
    setEditForm({
      checkIn: booking.checkIn,
      checkOut: booking.checkOut,
      guests: booking.guests,
      roomType: booking.roomType,
      specialRequests: booking.specialRequests || ''
    });
    setMessage('');
  };

  const handleSaveEdit = async () => {
    setLoading(true);
    try {
      await updateBooking(editingBooking, editForm);
      setBookings(getUserBookings());
      setEditingBooking(null);
      setMessage('Booking updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to update booking');
    }
    setLoading(false);
  };

  const handleCancelClick = (booking) => {
    setCancellingBooking(booking);
  };

  const handleConfirmCancel = async () => {
    setLoading(true);
    try {
      const result = await cancelBooking(cancellingBooking.id);
      setBookings(getUserBookings());
      setCancellingBooking(null);
      setMessage(`Booking cancelled! ${result.cancellationMessage}`);
      setTimeout(() => setMessage(''), 5000);
    } catch (error) {
      setMessage('Failed to cancel booking');
    }
    setLoading(false);
  };

  const handleUpdateProfile = async () => {
    setLoading(true);
    try {
      await updateUserProfile(profileForm);
      setEditingProfile(false);
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to update profile');
    }
    setLoading(false);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadPreview(reader.result);
      };
      reader.readAsDataURL(file);
      
      // Upload and save
      await uploadProfileImage(file);
      setMessage('Profile image updated!');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleRemoveImage = async () => {
    setLoading(true);
    try {
      await removeProfileImage();
      setUploadPreview(null);
      setMessage('Profile image removed');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to remove image');
    }
    setLoading(false);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const roomTypes = [
    { id: 'deluxe', name: 'Deluxe Room', price: 120 },
    { id: 'premium', name: 'Premium Suite', price: 180 },
    { id: 'family', name: 'Family Room', price: 200 },
    { id: 'honeymoon', name: 'Honeymoon Suite', price: 250 },
    { id: 'executive', name: 'Executive Suite', price: 300 },
    { id: 'royal', name: 'Royal Villa', price: 500 }
  ];

  const getRoomPrice = (roomTypeId) => {
    const room = roomTypes.find(r => r.id === roomTypeId);
    return room ? room.price : 120;
  };

  const calculateNights = (checkIn, checkOut) => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusBadge = (status) => {
    const badges = {
      confirmed: { class: 'status-confirmed', text: 'Confirmed' },
      cancelled: { class: 'status-cancelled', text: 'Cancelled' },
      completed: { class: 'status-completed', text: 'Completed' }
    };
    return badges[status] || badges.confirmed;
  };

  return (
    <div className="dashboard-page">
      <nav className="dashboard-nav">
        <div className="dashboard-nav-content">
          <Link to="/" className="dashboard-logo">
            <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
              <path d="M12 2C12 2 10 5 10 8C10 10 11 11 12 11C13 11 14 10 14 8C14 5 12 2 12 2ZM8 12C8 12 4 14 4 18C4 20 6 21 8 21C10 21 12 20 12 20C12 20 14 21 16 21C18 21 20 20 20 18C20 14 16 12 16 12L12 14L8 12Z"/>
            </svg>
            <span>Royal Tulip</span>
          </Link>
          
          <div className="dashboard-nav-right">
            <Link to="/" className="home-btn">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
              </svg>
              Home
            </Link>
            <button onClick={handleLogout} className="logout-btn">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
              </svg>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="dashboard-container">
        <div className="dashboard-sidebar">
          <div className="sidebar-card">
            <div className="profile-image-container">
              <div className="profile-image-wrapper">
                {(user?.profileImage || uploadPreview) ? (
                  <img 
                    src={uploadPreview || user.profileImage} 
                    alt="Profile" 
                    className="profile-image"
                  />
                ) : (
                  <div className="profile-image-placeholder">
                    {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                  </div>
                )}
              </div>
              <button className="image-upload-btn" onClick={triggerFileInput} title="Upload Photo">
                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                  <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                </svg>
              </button>
              {(user?.profileImage || uploadPreview) && (
                <button className="image-remove-btn" onClick={handleRemoveImage} title="Remove Photo">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                  </svg>
                </button>
              )}
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                accept="image/*"
                className="hidden-input"
              />
            </div>
            <h3 className="profile-name">{user?.firstName} {user?.lastName}</h3>
            <p className="profile-email">{user?.email}</p>
          </div>
          
          <div className="sidebar-menu">
            <button 
              className={`menu-item ${activeTab === 'bookings' ? 'active' : ''}`}
              onClick={() => setActiveTab('bookings')}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M19 4H5C3.89 4 3 4.89 3 6V20C3 21.11 3.89 22 5 22H19C20.11 22 21 21.11 21 20V6C21 4.89 20.11 4 19 4ZM19 20H5V10H19V20ZM19 8H5V6H19V8ZM9 14H7V12H9V14ZM13 14H11V12H13V14ZM17 14H15V12H17V14ZM9 18H7V16H9V18ZM13 18H11V16H13V18ZM17 18H15V16H17V18Z"/>
              </svg>
              My Bookings
            </button>
            
            <button 
              className={`menu-item ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z"/>
              </svg>
              My Profile
            </button>
            
            <button 
              className={`menu-item ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M19.14 12.94c.04-.31.06-.63.06-.94 0-.31-.02-.63-.06-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
              </svg>
              Settings
            </button>
          </div>
        </div>

        <div className="dashboard-main">
          {message && (
            <div className="dashboard-message">
              {message}
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="bookings-section">
              <div className="section-header">
                <h2>My Bookings</h2>
                <Link to="/booking" className="new-booking-btn">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                  </svg>
                  Book New Stay
                </Link>
              </div>

              {bookings.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
                      <path d="M19 4H5C3.89 4 3 4.89 3 6V20C3 21.11 3.89 22 5 22H19C20.11 22 21 21.11 21 20V6C21 4.89 20.11 4 19 4ZM19 20H5V10H19V20ZM19 8H5V6H19V8ZM9 14H7V12H9V14ZM13 14H11V12H13V14ZM17 14H15V12H17V14ZM9 18H7V16H9V18ZM13 18H11V16H13V18ZM17 18H15V16H17V18Z"/>
                    </svg>
                  </div>
                  <h3>No bookings yet</h3>
                  <p>Start planning your luxury stay at Royal Tulip</p>
                  <Link to="/booking" className="cta-link">Make Your First Booking</Link>
                </div>
              ) : (
                <div className="bookings-grid">
                  {bookings.map(booking => {
                    const status = getStatusBadge(booking.status);
                    const nights = calculateNights(booking.checkIn, booking.checkOut);
                    const total = nights * getRoomPrice(booking.roomType);
                    
                    return (
                      <div key={booking.id} className="booking-card">
                        <div className="booking-status-bar">
                          <span className={`status-badge ${status.class}`}>{status.text}</span>
                          <span className="booking-ref">#{booking.id}</span>
                        </div>

                        {editingBooking === booking.id ? (
                          <div className="booking-edit-form">
                            <div className="edit-form-row">
                              <div className="form-group">
                                <label>Check-In</label>
                                <input
                                  type="date"
                                  value={editForm.checkIn}
                                  onChange={(e) => setEditForm({...editForm, checkIn: e.target.value})}
                                />
                              </div>
                              <div className="form-group">
                                <label>Check-Out</label>
                                <input
                                  type="date"
                                  value={editForm.checkOut}
                                  onChange={(e) => setEditForm({...editForm, checkOut: e.target.value})}
                                />
                              </div>
                            </div>
                            <div className="edit-form-row">
                              <div className="form-group">
                                <label>Guests</label>
                                <select
                                  value={editForm.guests}
                                  onChange={(e) => setEditForm({...editForm, guests: parseInt(e.target.value)})}
                                >
                                  {[1,2,3,4,5,6].map(n => (
                                    <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
                                  ))}
                                </select>
                              </div>
                              <div className="form-group">
                                <label>Room</label>
                                <select
                                  value={editForm.roomType}
                                  onChange={(e) => setEditForm({...editForm, roomType: e.target.value})}
                                >
                                  {roomTypes.map(room => (
                                    <option key={room.id} value={room.id}>{room.name}</option>
                                  ))}
                                </select>
                              </div>
                            </div>
                            <div className="edit-actions">
                              <button onClick={handleSaveEdit} className="save-btn" disabled={loading}>
                                Save Changes
                              </button>
                              <button onClick={() => setEditingBooking(null)} className="cancel-btn">Cancel</button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="booking-room-info">
                              <h4>{roomTypes.find(r => r.id === booking.roomType)?.name}</h4>
                              <div className="booking-dates">
                                <span>{formatDate(booking.checkIn)}</span>
                                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                                  <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/>
                                </svg>
                                <span>{formatDate(booking.checkOut)}</span>
                              </div>
                            </div>

                            <div className="booking-meta">
                              <div className="meta-item">
                                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                                  <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z"/>
                                </svg>
                                {booking.guests} Guest{booking.guests > 1 ? 's' : ''}
                              </div>
                              <div className="meta-item">
                                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                                  <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"/>
                                </svg>
                                ${total} total
                              </div>
                            </div>

                            {booking.status === 'confirmed' && (
                              <div className="booking-actions">
                                <button onClick={() => handleEditBooking(booking)} className="action-btn edit">
                                  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                                    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                                  </svg>
                                  Modify
                                </button>
                                <button onClick={() => handleCancelClick(booking)} className="action-btn cancel">
                                  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                                  </svg>
                                  Cancel
                                </button>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="profile-section">
              <div className="section-header">
                <h2>Personal Information</h2>
                {!editingProfile && (
                  <button onClick={() => setEditingProfile(true)} className="edit-profile-btn">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                    </svg>
                    Edit Profile
                  </button>
                )}
              </div>

              <div className="profile-card">
                {editingProfile ? (
                  <div className="profile-edit-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label>First Name</label>
                        <input
                          type="text"
                          value={profileForm.firstName}
                          onChange={(e) => setProfileForm({...profileForm, firstName: e.target.value})}
                        />
                      </div>
                      <div className="form-group">
                        <label>Last Name</label>
                        <input
                          type="text"
                          value={profileForm.lastName}
                          onChange={(e) => setProfileForm({...profileForm, lastName: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Email Address</label>
                      <input type="email" value={user?.email} disabled />
                      <span className="input-note">Email cannot be changed</span>
                    </div>
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input
                        type="tel"
                        value={profileForm.phone}
                        onChange={(e) => setProfileForm({...profileForm, phone: e.target.value})}
                        placeholder="Enter phone number"
                      />
                    </div>
                    <div className="edit-actions">
                      <button onClick={handleUpdateProfile} className="save-btn" disabled={loading}>
                        {loading ? 'Saving...' : 'Save Changes'}
                      </button>
                      <button onClick={() => setEditingProfile(false)} className="cancel-btn">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div className="profile-info-grid">
                    <div className="info-card">
                      <span className="info-label">First Name</span>
                      <span className="info-value">{user?.firstName}</span>
                    </div>
                    <div className="info-card">
                      <span className="info-label">Last Name</span>
                      <span className="info-value">{user?.lastName}</span>
                    </div>
                    <div className="info-card">
                      <span className="info-label">Email</span>
                      <span className="info-value">{user?.email}</span>
                    </div>
                    <div className="info-card">
                      <span className="info-label">Phone</span>
                      <span className="info-value">{user?.phone || 'Not provided'}</span>
                    </div>
                    <div className="info-card">
                      <span className="info-label">Member Since</span>
                      <span className="info-value">{new Date(user?.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="settings-section">
              <div className="section-header">
                <h2>Account Settings</h2>
              </div>

              <div className="settings-card">
                <h3 className="settings-title">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                    <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z"/>
                  </svg>
                  Notifications
                </h3>
                <div className="setting-item">
                  <div className="setting-info">
                    <span className="setting-label">Email Notifications</span>
                    <span className="setting-desc">Receive booking confirmations and updates</span>
                  </div>
                  <label className="toggle">
                    <input type="checkbox" defaultChecked />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
                <div className="setting-item">
                  <div className="setting-info">
                    <span className="setting-label">SMS Notifications</span>
                    <span className="setting-desc">Receive booking reminders via SMS</span>
                  </div>
                  <label className="toggle">
                    <input type="checkbox" />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>

              <div className="settings-card danger">
                <h3 className="settings-title">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
                  </svg>
                  Security
                </h3>
                <div className="setting-item">
                  <div className="setting-info">
                    <span className="setting-label">Two-Factor Authentication</span>
                    <span className="setting-desc">Add extra security to your account</span>
                  </div>
                  <label className="toggle">
                    <input type="checkbox" />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>

              <div className="settings-card danger-zone">
                <h3 className="settings-title danger-text">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                  </svg>
                  Danger Zone
                </h3>
                <div className="setting-item">
                  <div className="setting-info">
                    <span className="setting-label">Delete Account</span>
                    <span className="setting-desc">Permanently delete your account and all data</span>
                  </div>
                  <button className="delete-btn">Delete</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {cancellingBooking && (
        <div className="modal-overlay" onClick={() => setCancellingBooking(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Cancel Booking</h3>
              <button className="close-btn" onClick={() => setCancellingBooking(null)}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <div className="cancellation-details">
                <p><strong>Booking:</strong> {roomTypes.find(r => r.id === cancellingBooking.roomType)?.name}</p>
                <p><strong>Check-In:</strong> {formatDate(cancellingBooking.checkIn)}</p>
                <p><strong>Check-Out:</strong> {formatDate(cancellingBooking.checkOut)}</p>
              </div>

              <div className="policy-info">
                <h4>Cancellation Policy</h4>
                <ul>
                  <li>More than 7 days: <strong>100% refund</strong></li>
                  <li>3-7 days: <strong>75% refund</strong></li>
                  <li>Less than 3 days: <strong>50% refund</strong></li>
                  <li>Within 24 hours: <strong>No refund</strong></li>
                </ul>
              </div>

              <div className="modal-actions">
                <button 
                  onClick={handleConfirmCancel} 
                  className="confirm-btn"
                  disabled={loading}
                >
                  {loading ? 'Processing...' : 'Confirm Cancellation'}
                </button>
                <button 
                  onClick={() => setCancellingBooking(null)} 
                  className="keep-btn"
                >
                  Keep Booking
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
