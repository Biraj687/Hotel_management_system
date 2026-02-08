import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Email transporter configuration
// Note: For Gmail, you'll need to use App Password
// Configure with your email service credentials
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'pyakurelbiraj1@gmail.com',
    pass: process.env.EMAIL_PASS || 'your-app-password'
  }
});

// Contact form email template
const sendContactEmail = async (formData) => {
  const mailOptions = {
    from: process.env.EMAIL_USER || 'pyakurelbiraj1@gmail.com',
    to: 'pyakurelbiraj1@gmail.com',
    subject: `New Contact Form Submission - ${formData.subject}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #8B4513;">New Contact Form Submission</h2>
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px;">
          <p><strong>Name:</strong> ${formData.name}</p>
          <p><strong>Email:</strong> ${formData.email}</p>
          <p><strong>Phone:</strong> ${formData.phone || 'Not provided'}</p>
          <p><strong>Subject:</strong> ${formData.subject}</p>
          <p><strong>Message:</strong></p>
          <p style="background-color: white; padding: 15px; border-radius: 4px; margin-top: 10px;">${formData.message}</p>
        </div>
        <p style="color: #666; font-size: 12px; margin-top: 20px;">
          This email was sent from the Royal Tulip Hotel contact form.
        </p>
      </div>
    `
  };

  return transporter.sendMail(mailOptions);
};

// Booking confirmation email template
const sendBookingEmail = async (formData, roomDetails) => {
  const mailOptions = {
    from: process.env.EMAIL_USER || 'pyakurelbiraj1@gmail.com',
    to: 'pyakurelbiraj1@gmail.com',
    subject: `New Booking Request - ${formData.firstName} ${formData.lastName}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #8B4513;">New Booking Request</h2>
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px;">
          <h3 style="color: #8B4513;">Guest Information</h3>
          <p><strong>Name:</strong> ${formData.firstName} ${formData.lastName}</p>
          <p><strong>Email:</strong> ${formData.email}</p>
          <p><strong>Phone:</strong> ${formData.phone}</p>
          
          <h3 style="color: #8B4513; margin-top: 20px;">Stay Details</h3>
          <p><strong>Check-In:</strong> ${formData.checkIn}</p>
          <p><strong>Check-Out:</strong> ${formData.checkOut}</p>
          <p><strong>Adults:</strong> ${formData.adults}</p>
          <p><strong>Children:</strong> ${formData.children}</p>
          
          <h3 style="color: #8B4513; margin-top: 20px;">Room Selection</h3>
          <p><strong>Room Type:</strong> ${roomDetails.name}</p>
          <p><strong>Price per Night:</strong> $${roomDetails.price}</p>
          <p><strong>Total Price:</strong> $${roomDetails.totalPrice}</p>
          
          ${formData.specialRequests ? `
          <h3 style="color: #8B4513; margin-top: 20px;">Special Requests</h3>
          <p>${formData.specialRequests}</p>
          ` : ''}
        </div>
        <p style="color: #666; font-size: 12px; margin-top: 20px;">
          This email was sent from the Royal Tulip Hotel booking system.
        </p>
      </div>
    `
  };

  return transporter.sendMail(mailOptions);
};

// API Routes
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide all required fields' 
      });
    }

    await sendContactEmail({ name, email, phone, subject, message });
    
    res.json({ 
      success: true, 
      message: 'Contact form submitted successfully. We will get back to you soon!' 
    });
  } catch (error) {
    console.error('Contact email error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to send contact form. Please try again later.' 
    });
  }
});

app.post('/api/booking', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, checkIn, checkOut, adults, children, roomType, specialRequests } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !checkIn || !checkOut || !roomType) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide all required fields' 
      });
    }

    const roomTypes = {
      deluxe: { name: 'Deluxe Room', price: 120 },
      premium: { name: 'Premium Suite', price: 180 },
      family: { name: 'Family Room', price: 200 },
      honeymoon: { name: 'Honeymoon Suite', price: 250 },
      executive: { name: 'Executive Suite', price: 300 },
      royal: { name: 'Royal Villa', price: 500 }
    };

    const selectedRoom = roomTypes[roomType];
    
    // Calculate nights and total price
    const startDate = new Date(checkIn);
    const endDate = new Date(checkOut);
    const nights = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
    const totalPrice = selectedRoom.price * nights;

    await sendBookingEmail(req.body, { 
      ...selectedRoom, 
      totalPrice,
      nights 
    });
    
    res.json({ 
      success: true, 
      message: 'Booking submitted successfully! We will confirm your reservation via email shortly.' 
    });
  } catch (error) {
    console.error('Booking email error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to submit booking. Please try again later.' 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Email notifications will be sent to: pyakurelbiraj1@gmail.com`);
});

