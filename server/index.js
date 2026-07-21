require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// Middleware — processes every incoming request
app.use(cors({ origin: 'http://localhost:3000' }));  // Allow front end
app.use(express.json());                              // Parse JSON bodies

// Import route files (you will create these next)
const authRoutes   = require('./routes/auth');
const videoRoutes  = require('./routes/videos');
const ratingRoutes = require('./routes/ratings');
const staffRoutes  = require('./routes/staff');

// Register routes with URL prefixes
app.use('/api/auth',    authRoutes);
app.use('/api/videos',  videoRoutes);
app.use('/api/ratings', ratingRoutes);
app.use('/api/staff',   staffRoutes);

// Health check — visit /api/health to confirm server is running
app.get('/api/health', (req, res) => {
  res.json({ status: 'Apprentneur API is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

