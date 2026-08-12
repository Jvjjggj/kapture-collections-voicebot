const express = require('express');
const app = express();

// Middleware to parse incoming JSON bodies
app.use(express.json());

// Logger middleware to inspect every incoming request
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} request to ${req.url}`);
  next();
});

// 1. Verify Customer Endpoint
app.post('/api/verify_customer', (req, res) => {
  try {
    console.log('[Verify Customer Payload]:', req.body);
    const code = String(req.body.verification_code || '').trim();

    if (code === '1234' || code === '1995') {
      return res.json({ verified: true, message: "Identity verified successfully." });
    } else {
      return res.json({ verified: false, message: "Verification failed. Incorrect code." });
    }
  } catch (error) {
    console.error('Error in /api/verify_customer:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 2. Log Promise to Pay Endpoint
app.post('/api/log_promise_to_pay', (req, res) => {
  try {
    console.log('[Log PTP Payload]:', req.body);
    return res.json({
      success: true,
      ptp_id: `PTP-${Math.floor(1000 + Math.random() * 9000)}`,
      confirmed_date: req.body.ptp_date,
      amount: req.body.amount
    });
  } catch (error) {
    console.error('Error in /api/log_promise_to_pay:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 3. Send Payment Link Endpoint
app.post('/api/send_payment_link', (req, res) => {
  try {
    console.log('[Send Payment Link Payload]:', req.body);
    return res.json({
      success: true,
      message: `Payment link sent successfully via ${req.body.channel || 'SMS'}`
    });
  } catch (error) {
    console.error('Error in /api/send_payment_link:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 4. Mark Disposition Endpoint
app.post('/api/mark_disposition', (req, res) => {
  try {
    console.log('[Mark Disposition Payload]:', req.body);
    return res.json({
      success: true,
      disposition_logged: req.body.status,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error in /api/mark_disposition:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Catch-all route for legacy /webhook requests
app.post('/webhook', (req, res) => {
  console.log('[Legacy Webhook Payload]:', req.body);
  return res.json({ status: "acknowledged" });
});

// Global error handlers to prevent crash
process.on('uncaughtException', (err) => {
  console.error('[Uncaught Exception]:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('[Unhandled Rejection]:', reason);
});

const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => {
  console.log(`Kapture Mock Collections Webhook Server running on port ${PORT}`);
});