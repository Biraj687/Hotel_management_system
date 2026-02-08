import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user data on mount
    const storedUser = localStorage.getItem('hotelUser');
    const storedBookings = localStorage.getItem('hotelBookings');
    
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedBookings) {
      setBookings(JSON.parse(storedBookings));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    // Persist user data
    if (user) {
      localStorage.setItem('hotelUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('hotelUser');
    }
  }, [user]);

  useEffect(() => {
    // Persist bookings
    localStorage.setItem('hotelBookings', JSON.stringify(bookings));
  }, [bookings]);

  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Get stored users
        const users = JSON.parse(localStorage.getItem('hotelUsers') || '[]');
        const foundUser = users.find(u => u.email === email && u.password === password);
        
        if (foundUser) {
          const { password: _, ...userWithoutPassword } = foundUser;
          setUser(userWithoutPassword);
          resolve(userWithoutPassword);
        } else {
          reject(new Error('Invalid email or password'));
        }
      }, 500);
    });
  };

  const signup = (userData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('hotelUsers') || '[]');
        
        // Check if email already exists
        if (users.find(u => u.email === userData.email)) {
          reject(new Error('Email already registered'));
          return;
        }

        // Create new user with default avatar
        const newUser = {
          id: Date.now().toString(),
          ...userData,
          profileImage: null,
          createdAt: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem('hotelUsers', JSON.stringify(users));

        const { password: _, ...userWithoutPassword } = newUser;
        setUser(userWithoutPassword);
        resolve(userWithoutPassword);
      }, 500);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hotelUser');
  };

  const updateUserProfile = (updates) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const updatedUser = { ...user, ...updates };
        setUser(updatedUser);
        
        // Update in users array
        const users = JSON.parse(localStorage.getItem('hotelUsers') || '[]');
        const userIndex = users.findIndex(u => u.id === user.id);
        if (userIndex !== -1) {
          users[userIndex] = { ...users[userIndex], ...updates };
          localStorage.setItem('hotelUsers', JSON.stringify(users));
        }
        
        resolve(updatedUser);
      }, 300);
    });
  };

  const uploadProfileImage = (imageFile) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Convert image to base64 for storage
        const reader = new FileReader();
        reader.onloadend = () => {
          const imageData = reader.result;
          updateUserProfile({ profileImage: imageData });
          resolve(imageData);
        };
        reader.readAsDataURL(imageFile);
      }, 300);
    });
  };

  const removeProfileImage = () => {
    return new Promise((resolve) => {
      updateUserProfile({ profileImage: null });
      resolve();
    });
  };

  const addBooking = (booking) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newBooking = {
          id: 'BK' + Date.now().toString().slice(-8),
          ...booking,
          userId: user.id,
          createdAt: new Date().toISOString(),
          status: 'confirmed',
          paymentStatus: 'paid'
        };
        
        setBookings(prev => [...prev, newBooking]);
        resolve(newBooking);
      }, 300);
    });
  };

  const updateBooking = (bookingId, updates) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const updatedBookings = bookings.map(b => 
          b.id === bookingId ? { ...b, ...updates, updatedAt: new Date().toISOString() } : b
        );
        setBookings(updatedBookings);
        resolve(updatedBookings.find(b => b.id === bookingId));
      }, 300);
    });
  };

  const cancelBooking = (bookingId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const booking = bookings.find(b => b.id === bookingId);
        
        if (!booking) {
          reject(new Error('Booking not found'));
          return;
        }

        // Check cancellation policy
        const checkInDate = new Date(booking.checkIn);
        const today = new Date();
        const daysUntilCheckIn = Math.ceil((checkInDate - today) / (1000 * 60 * 60 * 24));
        
        let refundPercentage = 100;
        let cancellationMessage = '';

        if (daysUntilCheckIn <= 1) {
          refundPercentage = 0;
          cancellationMessage = 'No refund - cancellation within 24 hours of check-in';
        } else if (daysUntilCheckIn <= 3) {
          refundPercentage = 50;
          cancellationMessage = '50% refund - cancellation within 3 days of check-in';
        } else if (daysUntilCheckIn <= 7) {
          refundPercentage = 75;
          cancellationMessage = '75% refund - cancellation within 7 days of check-in';
        } else {
          cancellationMessage = 'Full refund - cancellation more than 7 days before check-in';
        }

        const cancelledBookings = bookings.map(b => 
          b.id === bookingId ? { 
            ...b, 
            status: 'cancelled', 
            cancellationDate: new Date().toISOString(),
            refundPercentage,
            cancellationMessage
          } : b
        );
        
        setBookings(cancelledBookings);
        resolve({ 
          success: true, 
          refundPercentage, 
          cancellationMessage,
          booking: cancelledBookings.find(b => b.id === bookingId)
        });
      }, 500);
    });
  };

  const getUserBookings = () => {
    return bookings.filter(b => b.userId === user?.id);
  };

  const value = {
    user,
    bookings,
    loading,
    login,
    signup,
    logout,
    updateUserProfile,
    uploadProfileImage,
    removeProfileImage,
    addBooking,
    updateBooking,
    cancelBooking,
    getUserBookings
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
