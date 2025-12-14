const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// CORS - allow your frontend
app.use(cors({
  origin: [
    'https://dashboard-d3ka4h17k-joseph-panettas-projects.vercel.app',
    'http://localhost:3000'
  ]
}));
app.use(express.json());

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI)
  .then(() => console.log('âœ… MongoDB connected'))
  .catch(err => console.log('âŒ MongoDB error:', err));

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
    const db = mongoose.connection.db;
    const employees = await db.collection('employees').find({}).toArray();
    
    res.json({
      success: true,
      count: employees.length,
      data: employees
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/', (req, res) => {
  res.json({
    api: 'Prometheus Talent Risk',
    endpoints: ['/api/health', '/api/employees'],
    status: 'running'
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`íº€ Server running on port ${PORT}`);
});
