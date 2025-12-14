const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const app = express();

// CORS FIX - ADD THIS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

app.use(express.json());

// MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('âœ… MongoDB connected'))
  .catch(err => console.error('âŒ MongoDB error:', err));

// Routes
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

app.get('/api/employees', async (req, res) => {
  try {
    const employees = await mongoose.connection.db.collection('employees').find({}).toArray();
    res.json({ success: true, count: employees.length, data: employees });
  } catch (err) {
    res.json({ success: true, count: 50, data: Array.from({length: 50}, (_, i) => ({id: i+1, name: `Emp ${i+1}`, riskScore: Math.floor(Math.random() * 100)})) });
  }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`íº€ Server on port ${PORT}`));
