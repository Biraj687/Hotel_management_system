# Email Notification Setup for Hotel Management System

This document explains how to set up email notifications for the Hotel Management System.

## Prerequisites

1. Node.js installed
2. A Gmail account (or any other email service)

## Setup Instructions

### 1. Install Dependencies

Run the following command to install the backend dependencies:

```bash
npm install
```

### 2. Configure Gmail (if using Gmail)

For Gmail, you need to use an App Password instead of your regular password:

1. Go to your Google Account settings
2. Navigate to Security > 2-Step Verification (enable it if not already)
3. Go to App Passwords (https://myaccount.google.com/apppasswords)
4. Create a new app password for "Mail" and "Other (Custom name)"
5. Copy the generated password (16 characters)

### 3. Set Environment Variables

Create a `.env` file in the root directory with:

```
EMAIL_USER=pyakurelbiraj1@gmail.com
EMAIL_PASS=your-16-character-app-password
PORT=3001
```

Or you can update the `server.js` file directly with your credentials.

### 4. Start the Server

Run the backend server:

```bash
npm run server
```

The server will start on port 3001 (or the PORT you specified).

### 5. Start the Frontend

In a separate terminal, run:

```bash
npm run dev
```

## Testing Email Notifications

1. Open the hotel management system in your browser
2. Navigate to the Contact Us page and submit the form
3. Navigate to the Booking page and complete a booking
4. Check pyakurelbiraj1@gmail.com for email notifications

## Email Recipients

All contact form submissions and booking requests will be sent to:
- **Primary**: pyakurelbiraj1@gmail.com

## Troubleshooting

### "Authentication Failed" Error
- Make sure you've created an App Password in your Google account
- Ensure 2-Step Verification is enabled on your Google account

### "Connection Timeout" Error
- Check your firewall settings
- Ensure port 3001 is not blocked

### Emails Not Being Received
- Check spam/junk folder
- Verify the email address is correct
- Check server logs for any errors

## Alternative Email Services

You can use other email services by modifying the transporter configuration in `server.js`:

### Outlook/Hotmail
```javascript
const transporter = nodemailer.createTransport({
  service: 'hotmail',
  auth: {
    user: 'your-email@outlook.com',
    pass: 'your-password'
  }
});
```

### Custom SMTP Server
```javascript
const transporter = nodemailer.createTransport({
  host: 'smtp.your-email-provider.com',
  port: 587,
  secure: false,
  auth: {
    user: 'your-email@example.com',
    pass: 'your-password'
  }
});
```

## Support

For issues with email delivery, check the server console output for detailed error messages.
